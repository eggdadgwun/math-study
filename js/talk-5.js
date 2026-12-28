/* 고2 핵심 정리 음성 설명 대본 */
(function (G) {
  const W = G.MS.talkText = G.MS.talkText || {};
  W.h2u1 = `
# 거듭제곱근과 지수의 확장
: 2의 세제곱은 2를 세 번 곱한 것이죠. 그럼 2의 0제곱은 2를 0번 곱한 것? 2의 2분의 1제곱은 반 번 곱한 것? 말이 안 되는 것 같지만, 규칙을 따라가면 답이 저절로 나와요. // Two cubed is three twos multiplied. Then is two to the zero no twos at all, and two to the half, half a time? It sounds silly, but the pattern gives the answer by itself.
$ 2^3 = 8,   2^2 = 4,   2^1 = 2 :: 지수가 하나 줄 때마다 2로 나누어지고 있죠? // Each time the exponent drops by one, we divide by two.
$ 2^0 = 1,   2^(−1) = {1|2},   2^(−2) = {1|4} :: 그대로 계속 나누면 2의 0제곱은 1, 빼기 1제곱은 2분의 1, 빼기 2제곱은 4분의 1이에요. // Keep dividing: two to the zero is one, to the negative one is a half, to the negative two is a quarter.
: 그래서 지수의 빼기는 값이 음수라는 뜻이 아니라 뒤집으라는 뜻입니다. // So a negative exponent does not make the value negative. It says flip.
? 그럼 2분의 1제곱은 무엇일까요? // Then what is a power of one half?
$ a^(1/2) × a^(1/2) = a^1 = a :: 지수끼리 더하는 법칙을 지키려면, 두 번 곱해서 a가 되어야 해요. 그런 수는 루트 a죠. // To keep the rule of adding exponents, two of them must multiply to a. That number is root a.
$ a^(1/3) = ∛(a) :: 같은 까닭으로 3분의 1제곱은 세제곱근입니다. 분모가 몇 제곱근인지 알려 줘요. // For the same reason, a power of one third is the cube root. The denominator names the root.
$ 8^(2/3) = (∛(8))^2 = 2^2 = 4 :: 8의 3분의 2제곱은 세제곱근을 먼저 구해 2, 그다음 제곱해서 4. 근을 먼저 구하면 수가 작아 편해요. // For eight to the two thirds, take the cube root first, two, then square: four. Roots first keeps numbers small.
$ 8 × {2|3} ✗ :: 8에 3분의 2를 곱하는 것이 아니에요. 자주 나오는 실수입니다. // It is not eight times two thirds, a common mistake.
$ ((−8)^2)^(1/6)  ≠  (−8)^(1/3) :: 밑이 음수면 규칙이 어긋나는 일이 생겨서, 분수 지수에서는 밑을 양수로만 생각해요. // With negative bases the rules can clash, so for fractional exponents we keep the base positive.
: 0제곱은 1, 음수는 뒤집기, 분수는 거듭제곱근. // Zero gives one, a negative flips, a fraction takes a root.
# 로그의 뜻
: 종이를 몇 번 접으면 32겹이 될까요? 이렇게 "몇 번 곱해야 하지?"를 묻는 기호가 로그예요. 로그는 질문이라고 생각하세요. // How many folds make thirty-two layers? A logarithm is the symbol for that question: how many times must I multiply? Think of it as a question.
$ log_2 32 = ? :: 로그 2의 32. 2를 몇 제곱해야 32가 되니? // Log base two of thirty-two: two to what power gives thirty-two?
$ 2^5 = 32   →   log_2 32 = 5 :: 2, 4, 8, 16, 32. 다섯 번이니 답은 5예요. // Two, four, eight, sixteen, thirty-two. Five times, so five.
$ a^x = N   ↔   x = log_a N :: 두 식은 같은 말을 다르게 쓴 거예요. 밑은 밑으로, 답은 지수입니다. // These two say the same thing. The base stays the base, and the answer is the exponent.
? 로그 2의 8분의 1은 얼마일까요? // What is log base two of one eighth?
$ 2^(−3) = {1|8}   →   log_2 {1|8} = −3 :: 뒤집으려면 음수 제곱이 필요하죠. 빼기 3이에요. 로그의 값은 음수여도 괜찮습니다. // Flipping needs a negative power: negative three. The value of a log may be negative.
$ N > 0 :: 하지만 로그 안에 들어가는 진수는 반드시 양수예요. 양수를 몇 제곱해도 0이나 음수가 되지 않으니까요. // But the number inside must be positive, since no power of a positive number is zero or negative.
$ a > 0,   a ≠ 1 :: 밑은 1이 아닌 양수. 1은 몇 번을 곱해도 1이라 다른 수를 만들 수 없거든요. // The base must be positive and not one. One, however often multiplied, is still one.
$ log_(x−2) (5 − x)   →   x > 2,  x ≠ 3,  x < 5 :: 밑과 진수에 문자가 있으면 세 조건을 모두 확인해요. 밑은 양수이고 1이 아니고, 진수는 양수. // With letters, check all three: base positive, base not one, inside positive.
: 로그는 지수를 묻는 질문. 답이 지수라는 것만 잊지 마세요. // A log asks for an exponent. Just remember that the answer is an exponent.
# 로그의 성질
: 계산기가 없던 시절, 천문학자들은 큰 수의 곱셈 때문에 머리가 아팠어요. 로그는 곱셈을 덧셈으로 바꿔 주어 그들의 시간을 벌어 준 발명품입니다. // Before calculators, astronomers suffered from huge multiplications. Logarithms turned multiplying into adding and saved them years.
$ 8 × 4 = 2^3 × 2^2 = 2^5 :: 곱할 때 지수는 더해지죠. 로그는 지수니까 로그도 더해져요. // When you multiply, exponents add. Logs are exponents, so logs add.
$ log_2 (8 × 4) = 3 + 2 = log_2 8 + log_2 4 :: 곱의 로그는 로그의 합. 이것이 첫 번째 성질입니다. // The log of a product is the sum of the logs.
$ log_a {M|N} = log_a M − log_a N :: 나누면 지수를 빼니까 로그도 빼요. // Dividing subtracts exponents, so logs subtract.
$ log_a M^k = k log_a M :: M을 k번 곱하면 로그를 k번 더하는 것. 그래서 지수가 앞으로 나옵니다. // Multiplying M k times adds its log k times, so the exponent comes to the front.
$ log_6 4 + log_6 9 = log_6 36 = 2 :: 각각은 깔끔하게 안 나오지만, 합치면 로그 6의 36, 2가 돼요. // Neither is neat alone, but together they make log base six of thirty-six, two.
? 로그 2의 4 더하기 4는, 로그를 각각 더한 것과 같을까요? // Is log of four plus four equal to the sum of the separate logs?
$ log_2 (4 + 4) = 3,    log_2 4 + log_2 4 = 4 ✗ :: 3과 4, 다르죠! 로그 안의 덧셈은 나눌 수 없어요. 곱셈만 나눌 수 있습니다. // Three against four. Not the same! You cannot split addition inside a log, only multiplication.
$ (log_2 8)^2 = 9,    log_2 8^2 = 6 :: 이것도 조심하세요. 로그 전체의 제곱은 앞으로 나오지 않아요. 진수의 지수만 나옵니다. // Watch this as well. The square of the whole log does not come forward; only an exponent on the inside does.
$ log_a 1 = 0,   log_a a = 1 :: 0번 곱하면 1, 한 번 곱하면 자기 자신. 기본값 두 개도 함께 기억해요. // Zero times gives one, once gives the base itself. Keep these two in mind.
: 곱은 더하기, 나눗셈은 빼기, 거듭제곱은 앞으로. // Product, add. Quotient, subtract. Power, to the front.
# 밑의 변환
: 달러와 유로와 원을 바로 비교할 수는 없죠. 하나의 돈으로 바꿔야 해요. 로그도 밑이 다르면 같은 밑으로 바꾼 다음 계산합니다. // You cannot compare dollars, euros and won directly; convert them first. Logs with different bases need converting too.
$ log_4 8 = x   →   4^x = 8 :: 4를 몇 제곱하면 8일까요? 딱 떨어지지 않지만, 둘 다 2의 거듭제곱이죠. // Four to what power is eight? Not a whole number, but both are powers of two.
$ x log_2 4 = log_2 8   →   x = {log_2 8|log_2 4} = {3|2} :: 양쪽에 밑이 2인 로그를 씌우면 x가 앞으로 나와요. 나누면 2분의 3입니다. // Take log base two of both sides, and x comes to the front. Divide: three halves.
$ log_a b = {log_c b|log_c a} :: 이것을 일반적으로 쓴 것이 밑의 변환 공식이에요. 진수는 위로, 밑은 아래로. 원래 높이 그대로입니다. // In general, that is the change of base formula. The number goes on top and the base goes below, just as they are written.
? 위아래를 뒤집으면 무엇이 될까요? // What if we flip the fraction?
$ log_a b = {1|log_b a} :: 밑과 진수가 바뀐 로그가 돼요. 그래서 서로 역수입니다. // Base and number trade places. So they are reciprocals.
$ log_2 3 × log_3 8 = {log 3|log 2} × {log 8|log 3} = {log 8|log 2} = 3 :: 곱해진 로그는 바꾸어 쓰면 가운데가 지워져요. 끝말잇기처럼 3이 이어지면 약분되고, 로그 2의 8, 3만 남습니다. // In a product, converting makes the middle cancel. The threes link up and vanish, leaving log base two of eight, three.
$ log_(a^m) b^n = {n|m} log_a b :: 밑과 진수에 지수가 있으면 진수의 지수는 위로, 밑의 지수는 아래로 나와요. // Exponents come out too: the number's on top, the base's below.
$ {log 8|log 2} ≠ log {8|2} :: 로그의 나눗셈과 진수의 나눗셈은 달라요. 앞은 3이고 뒤는 로그 4입니다. // A quotient of logs is not the log of a quotient. The first is three; the second is log four.
: 진수는 위, 밑은 아래, 뒤집으면 역수. // Number on top, base below, flip for the reciprocal.
# 그래프
: 소문이 퍼지는 모습을 떠올려 봐요. 처음에는 천천히, 나중에는 걷잡을 수 없이. 이것이 지수함수의 모습이에요. // Think of a rumour: slow at first, then out of control. That is an exponential function.
$ y = 2^x:   {1|4}, {1|2}, 1, 2, 4, 8 :: 빼기 2부터 넣으면 4분의 1, 2분의 1, 1, 2, 4, 8. 왼쪽으로 가면 0에 가까워지지만 절대 0은 되지 않아요. // From negative two on: a quarter, a half, one, two, four, eight. To the left it nears zero but never gets there.
$ a^0 = 1   →   (0, 1) :: 어떤 밑이든 0제곱은 1이니 모든 지수함수가 0 콤마 1을 지나고, x축이 점근선이에요. // Any base to the zero is one, so all of them pass through zero comma one. The x-axis is the asymptote.
$ y = log_2 x:   (1, 0), (2, 1), (4, 2), (8, 3) :: 로그는 질문과 답이 바뀐 것이니, x와 y를 바꾼 점을 지나요. 1 콤마 0을 지나고 y축이 점근선입니다. // Logs swap question and answer, so swap x and y. They pass through one comma zero, with the y-axis as asymptote.
: 그래서 두 그래프는 직선 y는 x를 거울로 서로 비춘 모습이에요. // So the two graphs are reflections in the line y equals x.
? 밑이 2분의 1이면 그래프는 어떻게 될까요? // What if the base is one half?
$ ({1|2})^x = 2^(−x) :: 곱할수록 작아지니 내려가는 그래프예요. 밑이 1보다 크면 오르고, 0과 1 사이면 내립니다. // Each step makes it smaller, so it falls. Above one, rising; between zero and one, falling.
$ y = 2^(x − 1) + 3   →   y = 3 :: 오른쪽 1, 위로 3 옮기면 점근선도 위로 3 올라가 y는 3이에요. // Right one and up three moves the asymptote up to y equals three.
$ 2^x = 8 (x = 3),    log_2 x = 8 (x = 256) :: 지수는 폭발하듯 커지고 로그는 아주 느리게 커져요. 높이 8까지 가는 데 하나는 3, 하나는 256이 필요하죠. // Exponentials explode while logs crawl. To reach height eight, one needs three and the other needs 256.
: 지수는 0 콤마 1, 로그는 1 콤마 0, 거울은 y는 x. // Exponential: zero comma one. Log: one comma zero. Mirror: y equals x.
# 방정식과 부등식
: 지수가 다른 두 수를 비교하려면 밑부터 맞춰야 해요. 같은 계단을 쓰면 몇 칸 올라갔는지만 비교하면 되니까요. // To compare powers, match the bases first. On the same staircase, you only compare the number of steps.
$ 3^(2x − 1) = 27 = 3^3 :: 27을 3의 세제곱으로 바꿉니다. // Rewrite twenty-seven as three cubed.
$ 2x − 1 = 3   →   x = 2 :: 밑이 같고 값이 같으면 지수도 같아요. x는 2. // Same base and same value mean the same exponent. X is two.
$ 4^x − 3 × 2^x − 4 = 0   →   t = 2^x   →   t^2 − 3t − 4 = 0 :: 4의 x제곱은 2의 x제곱을 제곱한 것. 2의 x제곱을 t로 놓으면 이차방정식이에요. // Four to the x is the square of two to the x. Call that t and it is a quadratic.
$ t = 4, −1   →   2^x = 4   →   x = 2 :: t는 4 또는 빼기 1인데, 2의 x제곱은 항상 양수라 빼기 1은 버립니다. x는 2예요. // T is four or negative one, but a power of two is always positive, so drop the negative. X is two.
? 2분의 1의 x제곱이 8분의 1보다 작다면, x는 3보다 작을까요? // If one half to the x is less than one eighth, is x less than three?
$ ({1|2})^x < ({1|2})^3   →   x > 3 :: 반대예요. 밑이 1보다 작으면 지수가 커질수록 값이 작아지니 부등호가 뒤집힙니다. // The opposite. With a base below one, bigger exponents give smaller values, so the inequality flips.
$ log_2 (x − 1) + log_2 (x + 1) = 3 :: 로그방정식은 합쳐서 풀어요. // Combine the logs to solve a log equation.
$ x^2 − 1 = 8   →   x = 3, −3 :: 로그 2의 x 제곱 빼기 1이 3이니 x 제곱은 9, x는 플러스 마이너스 3. // X squared minus one is eight, so x is plus or minus three.
$ x − 1 > 0   →   x = 3 :: 하지만 진수는 양수여야 하니 x는 1보다 커야 해요. 빼기 3은 버리고 답은 3. 이 확인을 빠뜨리면 틀립니다. // But the insides must be positive, so x is more than one. Only three survives. Never skip this check.
: 밑을 맞추고, 1보다 작으면 뒤집고, 로그는 진수가 양수인지 확인. // Match bases, flip if the base is below one, and check that logs have positive insides.`;
  W.h2u2 = `
# 일반각과 호도법
: 한 바퀴가 왜 360도일까요? 사실 옛날 바빌로니아 사람들이 정한 약속일 뿐이에요. 원이 스스로 정해 주는 더 자연스러운 단위가 있는데, 그것이 라디안입니다. // Why is a full turn 360? It is only a custom from ancient Babylon. The circle itself offers a more natural unit: the radian.
: 반지름만큼의 실을 잘라 원의 둘레에 붙여 보세요. 그 실이 만드는 각이 1라디안이에요. // Cut a string as long as the radius and lay it along the circle. The angle it makes is one radian.
$ θ = {l|r} :: 그러니까 라디안은 호의 길이가 반지름의 몇 배인지를 나타내는 비율입니다. // So a radian measure says how many radii long the arc is.
$ {2πr|r} = 2π   →   360° = 2π,   180° = π :: 원의 둘레에는 반지름이 2파이 개 들어가요. 그래서 한 바퀴는 2파이 라디안, 반 바퀴는 파이 라디안입니다. // The circumference holds two pi radii, so a full turn is two pi radians, and a half turn is pi radians.
: 파이는 언제나 3.14라는 수예요. 180도가 파이가 되는 것은 각을 라디안으로 쟀을 때라는 것을 기억하세요. // Pi is always the number 3.14. It matches 180 degrees only as an angle measured in radians.
$ 60° = 60 × {π|180} = {π|3} :: 도를 라디안으로 바꿀 때는 180분의 파이를 곱해요. 60도는 3분의 파이. // To change degrees to radians, multiply by pi over 180. Sixty degrees is pi over three.
? 4분의 3파이는 몇 도일까요? // How many degrees is three pi over four?
$ {3 × 180°|4} = 135° :: 파이 자리에 180도를 넣으면 돼요. 135도입니다. // Just put 180 degrees for pi: 135.
$ 60°,  420°,  −300° :: 이제 각은 얼마든지 돌 수 있어요. 60도에서 한 바퀴 더 돌면 420도, 거꾸로 돌면 빼기 300도. 멈춘 자리는 모두 같습니다. // Angles may turn as much as they like. One more turn from sixty gives 420; going backwards gives negative 300. They all end in the same place.
$ θ + 360° × n   =   θ + 2nπ :: 그래서 같은 자리의 각을 모두 이렇게 써요. n은 정수, 몇 바퀴 돌았는지입니다. // So we write all of them like this, where n is an integer counting turns.
: 180도는 파이 라디안. 이것 하나로 모두 바꿀 수 있어요. // One hundred eighty degrees is pi radians. That single fact converts everything.
# 부채꼴
: 중학교 때 부채꼴은 360분의 x를 곱했죠. 라디안을 쓰면 그 긴 공식이 놀랄 만큼 짧아져요. // In middle school, sectors needed x over 360. With radians, that long formula becomes surprisingly short.
$ θ = {l|r}   →   l = rθ :: 라디안의 뜻이 호 나누기 반지름이었으니, 반지름을 곱하면 바로 호의 길이입니다. 따로 외울 것이 없어요. // A radian is arc over radius, so multiply by the radius to get the arc. Nothing to memorize.
$ S = πr^2 × {θ|2π} = {1|2}r^2 θ :: 넓이는 원 전체에서 2파이분의 세타만큼. 파이가 약분되어 2분의 1 r 제곱 세타가 남아요. // The area is theta over two pi of the circle. The pi's cancel, leaving half r squared theta.
$ S = {1|2} × r × rθ = {1|2}rl :: 여기서 r 세타가 호의 길이니까, 2분의 1 r l. 삼각형 넓이와 닮은 그 공식이 다시 나왔네요. // R theta is the arc, so half r l, the triangle-like formula again.
$ r = 6,  θ = {π|3}:   l = 2π,   S = {1|2} × 6 × 2π = 6π :: 반지름 6, 중심각 3분의 파이면 호는 2파이, 넓이는 6파이예요. // With radius six and angle pi over three, the arc is two pi and the area is six pi.
? 중심각이 60도라고 주어지면 l은 6 곱하기 60일까요? // If the angle is given as sixty degrees, is the arc six times sixty?
$ 6 × 60 = 360 ✗ :: 말도 안 되게 길죠. 이 공식은 라디안일 때만 맞아요. 도로 주어지면 먼저 바꾸세요. // Absurdly long! The formula works only in radians. Convert first.
$ 2r + l = 12   →   S = {1|2}r(12 − 2r) = −(r − 3)^2 + 9 :: 둘레가 12인 부채꼴 중 가장 넓은 것은? 둘레는 반지름 두 개와 호. 넓이를 r로 쓰면 이차함수라, 반지름 3일 때 최대 9입니다. // Which sector with perimeter twelve has the largest area? The perimeter is two radii plus the arc. The area is a quadratic in r, at most nine when r is three.
: 둘레에 반지름 두 개를 더하는 것을 잊는 실수가 많으니 조심하세요. // Do not forget the two radii in the perimeter.
: l은 r 세타, S는 2분의 1 r l, 각은 꼭 라디안. // Arc is r theta, area is half r l, and always in radians.
# 삼각함수의 정의
: 대관람차를 타고 있다고 상상해 봐요. 바퀴가 도는 각도에 따라 내 높이가 변하죠. 직각삼각형은 90도를 넘을 수 없지만, 대관람차는 몇 도든 돌 수 있어요. // Imagine riding a Ferris wheel. Your height depends on the angle. A right triangle cannot go past 90, but the wheel can turn as far as it likes.
$ P(x, y),   r = √(x^2 + y^2) :: 그래서 새롭게 정해요. 각 세타만큼 돌아간 곳의 점 P, 원점에서의 거리 r. // So we define it afresh: a point P at angle theta, at distance r from the origin.
$ sin θ = {y|r},   cos θ = {x|r},   tan θ = {y|x} :: 사인은 높이, 코사인은 가로 위치를 r로 나눈 것, 탄젠트는 기울기입니다. // Sine is height over r, cosine is horizontal position over r, and tangent is the slope.
: 제1사분면에서는 예전의 직각삼각형과 똑같아요. 그러니 새 이름이 아니라 더 넓힌 거죠. // In the first quadrant it matches the old triangle. We have only widened the idea.
$ (3, −4):   r = 5,   sin θ = −{4|5},   cos θ = {3|5} :: 점 3 콤마 빼기 4면 거리는 5. 높이가 음수니 사인도 음수예요. r은 거리라 언제나 양수입니다. // For three comma negative four, the distance is five. The height is negative, so sine is too. R, a distance, is always positive.
$ {x^2 + y^2|r^2} = 1   →   sin^2 θ + cos^2 θ = 1 :: 피타고라스 정리를 r 제곱으로 나누면 가장 유명한 관계가 나와요. // Divide the Pythagorean theorem by r squared and the most famous identity appears.
$ tan θ = {sin θ|cos θ} :: 탄젠트는 사인 나누기 코사인. // And tangent is sine over cosine.
? 사인과 코사인의 합이 2분의 1이면, 곱을 알 수 있을까요? // If sine plus cosine is one half, can we find their product?
$ (sin θ + cos θ)^2 = 1 + 2 sin θ cos θ = {1|4}   →   sin θ cos θ = −{3|8} :: 제곱하면 돼요. 제곱의 합이 1이니, 1 더하기 곱의 두 배가 4분의 1. 곱은 빼기 8분의 3입니다. // Square it. The squares add to one, so one plus twice the product is a quarter. The product is negative three eighths.
: 사인은 높이, 코사인은 가로, 제곱해서 더하면 1. // Sine is height, cosine is horizontal, and their squares add to one.
# 사분면별 부호
: 부호를 외우려고 애쓰지 마세요. 대관람차에서 내가 가운데보다 위인지 아래인지, 오른쪽인지 왼쪽인지만 보면 됩니다. // Do not struggle to memorize signs. On the wheel, just see whether you are above or below, right or left of the centre.
$ sin > 0: 위,    cos > 0: 오른쪽 || sin > 0: up,    cos > 0: right :: 사인은 높이니 위쪽에서 양수, 코사인은 가로니 오른쪽에서 양수예요. // Sine is height, positive above. Cosine is horizontal, positive on the right.
: 탄젠트는 사인 나누기 코사인이니 둘의 부호가 같으면 양수입니다. // Tangent is sine over cosine, positive when their signs agree.
$ I: 모두,  II: sin,  III: tan,  IV: cos || I: all,  II: sin,  III: tan,  IV: cos :: 그래서 양수인 것은 제1사분면 모두, 제2는 사인, 제3은 탄젠트, 제4는 코사인이에요. // So the positive ones are: all in the first, sine in the second, tangent in the third, cosine in the fourth.
? 사인은 음수, 코사인은 양수면 몇 사분면일까요? // Sine negative and cosine positive: which quadrant?
: 아래쪽이면서 오른쪽, 제4사분면입니다. // Below and to the right: the fourth.
$ cos 150°:   180° − 150° = 30° :: 큰 각의 값은 두 단계로 구해요. 먼저 가로축까지의 예각을 봐요. 150도는 180도에서 30도 모자라죠. // For large angles, take two steps. First, the acute angle to the horizontal axis: 150 is thirty short of 180.
$ cos 150° = −cos 30° = −{√(3)|2} :: 크기는 코사인 30도와 같고, 왼쪽이니 부호는 음수. 이게 전부예요. // The size is that of cosine 30, and since it is on the left, the sign is negative. That is all.
$ sin(π − θ) = sin θ,   cos(π − θ) = −cos θ :: 좌우로 뒤집으면 높이는 같고 가로만 반대가 되는 거죠. 공식도 그림에서 나옵니다. // Mirror left to right: the height stays and the horizontal flips. The formulas come from the picture.
$ sin({π|2} − θ) = cos θ :: 90도에서 뺀 각은 가로와 세로가 바뀌어서 사인이 코사인이 돼요. // Subtract from 90 degrees and horizontal and vertical swap, so sine becomes cosine.
: 재는 기준은 가로축이에요. 세로축까지의 각을 쓰면 틀립니다. // Always measure to the horizontal axis, not the vertical.
: 부호는 사분면이, 크기는 가로축까지의 예각이 정한다. // The quadrant gives the sign, and the acute angle to the horizontal axis gives the size.
# 그래프의 주기와 최댓값
: 대관람차에서 내 높이를 시간에 따라 그려 보면 물결 모양이 돼요. 이것이 사인 그래프입니다. 한 바퀴 돌 때마다 똑같이 되풀이되죠. // Plot your height on the wheel against time and you get a wave: the sine graph, repeating with every turn.
$ y = sin x:   0, 1, 0, −1, 0 :: 가운데에서 출발해 꼭대기 1, 다시 가운데, 바닥 빼기 1, 다시 가운데. 여기까지가 한 주기 2파이예요. // Start in the middle, up to one, middle, down to negative one, middle. That is one period, two pi.
: 코사인은 똑같은 물결인데 꼭대기에서 출발하는 것만 달라요. // Cosine is the same wave, only starting at the top.
$ y = 3 sin x   →   −3 ≤ y ≤ 3 :: 앞에 3을 곱하면 바퀴가 세 배 커진 거예요. 최댓값 3, 최솟값 빼기 3. // A three in front makes the wheel three times bigger: maximum three, minimum negative three.
? 안에 2를 곱해 사인 2x가 되면 주기는 길어질까요, 짧아질까요? // With sine two x, does the period get longer or shorter?
$ {2π|2} = π :: 짧아져요. 바퀴가 두 배 빨리 도니 한 바퀴에 걸리는 시간은 절반이죠. 그래서 2파이를 b로 나눕니다. // Shorter. The wheel spins twice as fast, so each turn takes half the time. That is why we divide two pi by b.
$ y = 3 sin 2x + 1   →   4,  −2,  π :: 뒤에 1을 더하면 바퀴 전체가 1 올라가요. 최댓값 4, 최솟값 빼기 2, 주기 파이입니다. // Adding one lifts the whole wheel: maximum four, minimum negative two, period pi.
: 더한 1은 주기에 아무 영향이 없고, 앞의 3도 주기와 상관없어요. // Neither the one nor the three affects the period.
$ y = tan x:   π :: 탄젠트는 기울기라서 반 바퀴만 돌면 같은 직선이 돼요. 그래서 주기가 파이이고, 똑바로 서는 2분의 파이에서는 값이 없습니다. // Tangent is a slope, and half a turn gives the same line. So its period is pi, and it has no value when upright, at pi over two.
$ sin x = {1|2},  0 ≤ x < 2π   →   {π|6},  {5π|6} :: 방정식을 풀 때는 물결과 가로선이 만나는 곳을 모두 찾아요. 한 바퀴 동안 같은 높이를 두 번 지나니 답은 두 개입니다. // To solve equations, find every place where the wave meets a horizontal line. You pass each height twice in a turn, so two answers.
: a는 높이, b는 빠르기, c는 위치. // A is height, b is speed, c is position.
# 사인법칙과 코사인법칙
: 직각이 없는 삼각형에서도 변과 각을 구할 수 있을까요? 바다에서 배의 위치를 찾을 때 늘 하는 일이에요. 도구가 두 개 있습니다. // Can we find sides and angles without a right angle? Sailors do it all the time to locate ships. There are two tools.
$ h = b sin A = a sin B :: 꼭짓점에서 높이를 내려 봐요. 같은 높이를 왼쪽 삼각형으로도, 오른쪽 삼각형으로도 쓸 수 있죠. // Drop a height. The same height can be written from the left triangle and from the right one.
$ {a|sin A} = {b|sin B} = {c|sin C} = 2R :: 정리하면 사인법칙이에요. 변을 마주 보는 각의 사인으로 나누면 모두 같고, 그 값은 외접원의 지름입니다. // Rearranged, that is the sine rule. Each side over the sine of its opposite angle is the same, and equals the diameter of the circumscribed circle.
$ {5|sin 30°} = 10 = 2R   →   R = 5 :: a가 5, 각 A가 30도면 5 나누기 2분의 1은 10. 이것이 지름이니 반지름은 5예요. // With side five opposite 30 degrees, five over a half is ten. That is the diameter, so the radius is five.
: 마주 보는 변과 각이 짝으로 하나라도 보이면 사인법칙을 쓰세요. // If you can see one matching pair of side and opposite angle, use the sine rule.
? 두 변과 그 사이의 각만 알면 짝이 없는데, 어떻게 할까요? // What if you have two sides and the angle between, with no pair?
$ a^2 = b^2 + c^2 − 2bc cos A :: 코사인법칙이에요. 피타고라스 정리에 직각이 아닌 만큼을 고쳐 준 것입니다. 각이 90도면 코사인이 0이라 피타고라스 정리와 똑같아져요. // The cosine rule: Pythagoras with a correction for not being a right angle. At 90, the cosine is zero and it is exactly Pythagoras.
$ a^2 = 25 + 64 − 2 × 5 × 8 × {1|2} = 49   →   a = 7 :: 두 변이 5와 8, 끼인각이 60도면 89에서 40을 빼 49, a는 7이에요. // Sides five and eight with 60 between: eighty-nine minus forty is forty-nine, so seven.
$ cos A = {b^2 + c^2 − a^2|2bc} :: 세 변을 모두 알면 거꾸로 각을 구할 수 있어요. 코사인이 음수로 나오면 둔각입니다. // With all three sides, turn it around to find the angle. A negative cosine means an obtuse angle.
: 사인법칙으로 각을 구할 때는 예각과 둔각, 두 가지가 나올 수 있으니 둘 다 살펴보세요. // When the sine rule gives an angle, both an acute and an obtuse one may be possible, so check each.
: 짝이 보이면 사인, 끼인각이나 세 변이면 코사인. // A matching pair, sine rule. Included angle or three sides, cosine rule.`;
  W.h2u3 = `
# 등차수열
: 계단을 오르는데 한 칸의 높이가 늘 똑같아요. 이렇게 똑같은 수를 계속 더해 가는 수열이 등차수열입니다. // Climb a staircase whose steps are all the same height. A sequence that keeps adding the same number is arithmetic.
$ 3,  7,  11,  15,  … :: 4씩 커지고 있죠. 이 4를 공차라고 하고 d로 씁니다. // It grows by four each time. That is the common difference, d.
? 20번째 항까지 가려면 4를 몇 번 더해야 할까요? 20번일까요? // How many fours do we add to reach the twentieth term? Twenty?
$ a₂₀ = 3 + 19 × 4 = 79 :: 19번이에요. 첫 번째 항은 이미 서 있는 자리니까요. 나무 스무 그루 사이의 간격이 19개인 것과 같습니다. // Nineteen. We already stand on the first one, just as twenty trees have nineteen gaps.
$ aₙ = a + (n − 1)d :: 그래서 공식에 n 빼기 1이 들어가요. // That is why the formula has n minus one.
$ aₙ = 3 + 4(n − 1) = 4n − 1 :: 풀어 쓰면 n의 계수가 바로 공차예요. n에 1을 넣어 3이 나오는지 확인하세요. // Expanded, the coefficient of n is the common difference. Check that n equal to one gives three.
$ a₃ = 10,  a₇ = 26   →   4d = 16   →   d = 4 :: 셋째 항이 10, 일곱째 항이 26이면 네 칸 사이에 16이 늘었으니 공차는 4입니다. // If the third is ten and the seventh is twenty-six, it rose sixteen in four steps: four each.
$ 2b = a + c :: 연속한 세 항에서 가운데는 양쪽의 평균이에요. 앞에는 한 칸 모자라고 뒤에는 한 칸 남으니까요. // Of three in a row, the middle is the average of its neighbours, one step above one and one below the other.
$ 100, 97, 94, …:   103 − 3n < 0   →   n = 35 :: 처음으로 음수가 되는 항도 찾을 수 있어요. n이 34.3보다 커야 하니 35번째입니다. // You can find when it first turns negative: n must exceed 34.3, so the thirty-fifth.
: 첫째항에서 공차를 n 빼기 1번 더한다. // Start at the first term and add the difference n minus one times.
# 등차수열의 합
: 어린 가우스에게 선생님이 1부터 100까지 더하라고 했어요. 친구들이 끙끙대는 동안 가우스는 금방 답을 냈죠. 어떻게 했을까요? // A teacher told young Gauss to add the numbers from one to a hundred. While others struggled, he had it in a moment. How?
$ 1 + 100 = 101,   2 + 99 = 101,   3 + 98 = 101 :: 처음과 끝을 짝지으면 언제나 101이에요. // Pair the first with the last and it is always a hundred and one.
$ 101 × 50 = 5050 :: 짝이 50쌍이니 5050입니다. // Fifty pairs make 5050.
$ S = 3 + 7 + 11 + 15,    S = 15 + 11 + 7 + 3 :: 개수가 홀수여도 되는 방법은 거꾸로 한 번 더 쓰는 거예요. 위아래를 더하면 모두 18. // A way that works for any count: write it again backwards. Each column adds to eighteen.
$ 2S = 18 × 4   →   S = 36 :: 네 개니까 72, 두 번 더했으니 반으로 나눠 36이에요. // Four columns make seventy-two. That is double, so halve it: thirty-six.
$ Sₙ = {n(a + l)|2} :: 그래서 처음 더하기 끝, 곱하기 개수, 나누기 2. 계단 모양 두 개를 붙여 직사각형을 만든 것과 같아요. // So first plus last, times the count, over two, like fitting two staircases into a rectangle.
? 끝항을 모르고 공차만 알면 어떻게 할까요? // What if we know the difference but not the last term?
$ l = a + (n − 1)d   →   Sₙ = {n[2a + (n − 1)d]|2} :: 끝항을 공차로 바꾸면 돼요. 새 공식이 아니라 같은 공식입니다. // Replace the last term using the difference. It is the same formula.
$ 11 + 14 + … + 98:   n = {98 − 11|3} + 1 = 30   →   {30 × 109|2} = 1635 :: 가장 많이 틀리는 곳은 개수예요. 차를 공차로 나눈 다음 꼭 1을 더하세요. 30개, 합은 1635입니다. // Most mistakes are in the count. Divide the gap by the difference, then add one: thirty terms, total 1635.
: 처음 더하기 끝, 곱하기 개수, 나누기 2. // First plus last, times how many, over two.
# 등비수열
: 하루에 두 배씩 늘어나는 세균이 있어요. 더하는 것이 아니라 곱하면서 커지는 수열이 등비수열입니다. 처음에는 얌전하다가 순식간에 커져요. // Bacteria double every day. A sequence that grows by multiplying is geometric: quiet at first, then suddenly huge.
$ 2,  6,  18,  54,  … :: 3씩 곱해지고 있죠. 이 3이 공비 r이에요. 뒤의 항을 앞의 항으로 나누면 구할 수 있습니다. // Each is three times the last. That is the common ratio, r. Divide a term by the one before to find it.
$ a₆ = 2 × 3^5 = 486 :: 여섯째 항은 3을 다섯 번 곱해요. 이번에도 n 빼기 1번입니다. // The sixth needs five threes. Again, n minus one.
$ aₙ = ar^(n−1) :: 거듭제곱을 먼저 하고 a를 곱해요. 2 곱하기 3을 먼저 해서 6의 거듭제곱으로 만들면 틀립니다. // Do the power first, then multiply by a. Turning it into powers of six is wrong.
$ b^2 = ac :: 연속한 세 항에서 가운데의 제곱은 양쪽의 곱이에요. 2, 6, 18이면 36은 36. 가운데는 음수일 수도 있어서 두 개를 생각해야 합니다. // Of three in a row, the middle squared equals the product of the outer two. The middle could also be negative, so consider both.
? 합은 어떻게 구할까요? 짝을 지어도 같아지지 않는데요. // How do we add them? Pairing does not work here.
$ S = 2 + 6 + 18 + 54,    3S = 6 + 18 + 54 + 162 :: 전체에 공비 3을 곱하면 한 칸씩 밀려서 거의 다 겹쳐요. // Multiply everything by three and it shifts one place, so nearly everything overlaps.
$ 3S − S = 162 − 2   →   S = 80 :: 빼면 가운데가 모두 지워지고 양 끝만 남습니다. 160의 반, 80이에요. // Subtract, and only the two ends survive: half of 160 is eighty.
$ Sₙ = {a(r^n − 1)|r − 1} :: 문자로 쓰면 이 공식입니다. 여기는 r의 n제곱이에요. n 빼기 1제곱이 아닙니다. // In letters, this is the formula. Here the power is n, not n minus one.
$ r = 1   →   Sₙ = na :: 공비가 1이면 분모가 0이 되니 쓸 수 없고, 같은 수를 n번 더하면 됩니다. // If the ratio is one, the denominator is zero, so just add the same number n times.
: 공비를 n 빼기 1번 곱하고, 합은 공비를 곱해서 뺀다. // Multiply by the ratio n minus one times; for sums, multiply by the ratio and subtract.
# 합과 일반항의 관계
: 저금통에 5일째까지 모은 돈이 25천 원, 4일째까지가 16천 원이에요. 5일째에는 얼마를 넣었을까요? 빼면 바로 알 수 있죠. // By day five your piggy bank holds twenty-five, and by day four it held sixteen. How much went in on day five? Just subtract.
$ aₙ = Sₙ − Sₙ₋₁ :: 이것이 공식의 전부예요. n번째까지의 합에서 그 앞까지의 합을 빼면 n번째 항만 남습니다. // That is the whole formula. The total up to n minus the total before leaves the n-th term.
$ Sₙ = n^2:   a₅ = 25 − 16 = 9 :: 합이 n 제곱이면 다섯째 항은 25 빼기 16, 9예요. 25라고 답하면 다섯 항을 모두 더한 것입니다. // If the sum is n squared, the fifth term is nine. Twenty-five would be all five together.
$ aₙ = n^2 − (n − 1)^2 = 2n − 1 :: 일반항은 문자 그대로 빼요. 괄호를 꼭 쓰고 풀면 2n 빼기 1입니다. // For a general term, subtract with letters. Use brackets: two n minus one.
? 첫째 날은 전날이 없는데 어떻게 할까요? // There is no day before day one. What then?
$ a₁ = S₁ = 1 :: 첫째항은 첫째까지의 합 그 자체예요. 1이고, 2n 빼기 1에 1을 넣어도 1이니 하나의 식으로 쓸 수 있습니다. // The first term is just the first sum: one. The formula also gives one, so a single rule covers all.
$ Sₙ = n^2 + 1:   a₁ = 2,   aₙ = 2n − 1 (n ≥ 2) :: 그런데 1을 더한 합이라면 첫째항은 2인데 식은 1을 줘요. 맞지 않으니 첫째항을 따로 써야 합니다. // With one added, the first term is two, but the formula says one. They disagree, so list the first term separately.
: 저금통에 처음부터 천 원이 들어 있던 셈이에요. 그 돈이 첫날에 섞여 들어간 거죠. // It is as if the bank already held some money, which got mixed into day one.
$ Sₙ = 2^n − 1:   aₙ = 2^n − 2^(n−1) = 2^(n−1) :: 거듭제곱이 나오면 이렇게 정리해요. 2의 n제곱은 2의 n 빼기 1제곱이 두 개니, 하나를 빼면 하나가 남습니다. // With powers: two to the n is two copies of the previous power, so taking one away leaves one.
: 합의 차가 그 항, 첫째항은 따로 확인. // The difference of sums is the term; check the first one separately.
# 시그마
: 1부터 100까지 제곱을 모두 더하라. 이걸 다 쓰면 손이 아프죠. 시그마는 "규칙대로 넣어서 모두 더해라"라는 짧은 명령이에요. // Add all the squares from one to a hundred. Writing them out is painful. Sigma is a short command: put in each number and add everything.
$ Σ (k=1 → 5) (2k + 1) = 3 + 5 + 7 + 9 + 11 = 35 :: 아래의 1에서 시작해 위의 5까지, k에 차례로 넣어 더해요. 35입니다. // Start from the bottom number, one, and go up to five, putting each in for k. The total is thirty-five.
$ Σ(3k + 2) = 3Σk + 2n :: 더하기는 순서를 바꿔 모을 수 있으니 둘로 나누고, 곱한 3은 밖으로 꺼내요. // Since we can add in any order, split it in two and pull the three outside.
? 뒤에 있는 2는 왜 2n이 될까요? // Why does the two become two n?
: 2를 n번 더하기 때문이에요. 시그마 2를 그냥 2라고 쓰는 실수가 아주 많습니다. // Because two is added n times. Writing just two is a very common mistake.
$ Σk = {n(n + 1)|2} :: 1부터 n까지의 합은 가우스의 방법 그대로예요. // The sum from one to n is Gauss's trick.
$ Σk^2 = {n(n + 1)(2n + 1)|6},    Σk^3 = ({n(n + 1)|2})^2 :: 제곱의 합과 세제곱의 합도 공식이 있어요. 세제곱의 합은 놀랍게도 첫 번째 것의 제곱입니다. // There are formulas for squares and cubes. Amazingly, the sum of cubes is the square of the first one.
$ Σ (k=1 → 2) k × k = 5,    (Σk)(Σk) = 9 :: 하지만 곱은 나눌 수 없어요. 1 더하기 4는 5인데, 3 곱하기 3은 9. 다르죠. // But products do not split. One plus four is five, while three times three is nine.
$ {1|k(k + 1)} = {1|k} − {1|k + 1} :: 분수의 합은 이렇게 두 분수의 차로 바꿔 보세요. 펼치면 가운데가 줄줄이 지워집니다. // For fractions, write each as a difference. Spread out, the middle cancels in a chain.
$ Σ (k=1 → n) {1|k(k + 1)} = 1 − {1|n + 1} = {n|n + 1} :: 양 끝만 남아서 n 더하기 1분의 n이에요. // Only the ends remain: n over n plus one.
: 넣어서 모두 더하라. 더하기는 나누고 곱은 나누지 못한다. // Put in and add all. Sums split, products do not.
# 수학적 귀납법
: 도미노를 끝없이 길게 세워 놓았어요. 모두 쓰러진다는 것을 보이려면 하나하나 확인해야 할까요? 두 가지만 확인하면 됩니다. // An endless row of dominoes. To show they all fall, must you check every one? Just two things.
: 첫째, 첫 번째 도미노가 쓰러진다. 둘째, 어떤 하나가 쓰러지면 반드시 다음 것도 쓰러진다. // First, the first one falls. Second, whenever one falls, the next one falls.
$ 1 + 3 + 5 + … + (2n − 1) = n^2 :: 홀수를 차례로 더하면 n 제곱이 된다는 것을 증명해 볼게요. // Let's prove that adding the odd numbers in order gives n squared.
$ n = 1:   1 = 1^2 ✓ :: 첫 도미노. n이 1이면 왼쪽도 1, 오른쪽도 1. 쓰러졌어요. // The first domino: with n equal to one, both sides are one. It falls.
$ 1 + 3 + … + (2k − 1) = k^2 :: 이제 k번째가 쓰러졌다고 해 봅시다. // Now suppose the k-th has fallen.
? 그러면 다음 도미노, k 더하기 1번째에서는 왼쪽에 무엇이 더해질까요? // Then for the next domino, what gets added on the left?
$ k^2 + (2k + 1) = (k + 1)^2 :: 다음 홀수 2k 더하기 1이 더해져요. 양쪽에 똑같이 더하면 오른쪽이 k 더하기 1의 제곱. 다음 도미노도 쓰러졌습니다! // The next odd number, two k plus one. Add it to both sides, and the right becomes k plus one, squared. The next one falls!
: 그래서 1이 2를, 2가 3을, 끝없이 이어져 모든 자연수에서 성립해요. // So one knocks over two, two knocks over three, and on forever. It is true for all natural numbers.
: k일 때 성립한다고 하는 것이 답을 미리 쓰는 반칙은 아니에요. "만약 쓰러지면 다음도 쓰러진다"를 보이는 거니까요. // Assuming it for k is not cheating. We only show that if one falls, the next does.
: 첫 단계를 빼먹으면 안 돼요. 아무도 첫 도미노를 밀지 않으면 하나도 쓰러지지 않습니다. // Never skip the first step. If nobody pushes the first domino, nothing falls.
: 첫 도미노를 밀고, 하나가 다음을 쓰러뜨림을 보인다. // Push the first, then show that each knocks over the next.`;
  W.h2u4 = `
# 극한의 뜻
: 문을 향해 걸어가는데 남은 거리의 절반씩만 가요. 문에 점점 가까워지죠. 극한은 도착했는지가 아니라 어디로 다가가고 있는지를 묻는 말입니다. // Walk toward a door, always covering half the distance left. You get ever closer. A limit asks where you are heading, not whether you arrive.
$ f(x) = 2x + 1:   f(2.9) = 6.8,   f(2.99) = 6.98,   f(3.01) = 7.02 :: x를 3에 가깝게 해 봐요. 6.8, 6.98, 그리고 반대쪽에서 7.02. 모두 7로 모여듭니다. // Bring x near three: 6.8, 6.98, and from the other side 7.02. All gather toward seven.
$ lim (x→3) (2x + 1) = 7 :: 그래서 x가 3으로 갈 때 극한은 7이라고 써요. // So the limit as x approaches three is seven.
: 이렇게 끊어진 곳 없는 함수는 그냥 3을 넣은 값과 같아서 쉬워요. 그럼 왜 극한이라는 말이 필요할까요? // For an unbroken function you can simply put in three. So why do we need limits?
$ f(x) = {x^2 − 1|x − 1} :: 이 함수는 1을 넣으면 0분의 0, 값이 없습니다. // This one has no value at one: zero over zero.
? 하지만 1 가까이에서는 어떨까요? // But what happens near one?
$ f(0.9) = 1.9,   f(0.99) = 1.99,   f(1.01) = 2.01 :: 1.9, 1.99, 2.01. 분명히 2로 가고 있어요. 값은 없어도 극한은 2입니다. // 1.9, 1.99, 2.01: clearly heading for two. No value there, yet the limit is two.
$ f(1) = 5,   lim (x→1) f(x) = 2 :: 심지어 1에서의 값을 5라고 따로 정해도 극한은 여전히 2예요. 그 점 자체는 보지 않으니까요. // Even if we declare the value at one to be five, the limit is still two. We never look at the point itself.
: 그래프로 보면 구멍이 뚫린 자리의 높이를 읽는 것과 같습니다. 구멍이 있어도 길이 어디로 이어지는지는 보이잖아요. // On a graph, it is like reading the height of a hole. You can still see where the road was going.
: 극한은 도착한 값이 아니라 다가가는 값. // A limit is where it heads, not where it is.
# 좌극한과 우극한
: 두 사람이 다리의 양쪽에서 가운데로 걸어와요. 가운데서 만나면 다리가 이어진 것이고, 높이가 달라 못 만나면 끊어진 거죠. // Two people walk toward the middle of a bridge from both sides. If they meet, fine. If they arrive at different heights, the bridge is broken.
$ x → a− :: 왼쪽, 그러니까 a보다 작은 쪽에서 다가가는 것이 좌극한이에요. // Coming from the left, through values smaller than a, gives the left-hand limit.
$ x → a+ :: 오른쪽, a보다 큰 쪽에서 다가가면 우극한입니다. 빼기는 음수라는 뜻이 아니라 왼쪽에서 온다는 표시예요. // From the right, through larger values, is the right-hand limit. The minus sign means "from the left", not a negative number.
$ f(x) = x + 1 (x < 1),    f(x) = 4 − x (x ≥ 1) :: 1을 경계로 식이 바뀌는 함수예요. // Here the rule changes at one.
$ lim (x→1−) f(x) = 2,    lim (x→1+) f(x) = 3 :: 왼쪽에서 오면 첫 번째 식으로 2, 오른쪽에서 오면 두 번째 식으로 3입니다. // From the left, the first rule gives two; from the right, the second gives three.
? 그럼 극한은 2일까요, 3일까요? // So is the limit two or three?
: 둘 다 아니에요. 서로 만나지 못했으니 극한이 없습니다. 평균을 내서 2.5라고 하지도 않아요. // Neither. They do not meet, so there is no limit. And we do not average them.
$ lim (x→0−) {∣x∣|x} :: 절댓값이 있을 때도 나눠서 봐요. 0보다 작으면 절댓값 x는 빼기 x니까 나누면 빼기 1. // With absolute values, split as well. Below zero, the absolute value is negative x, so the ratio is negative one.
$ −1,   1 :: 0보다 크면 1. 왼쪽 빼기 1, 오른쪽 1이니 극한이 없어요. // Above zero it is one. Left and right differ, so no limit.
: 식이 바뀌는 곳, 절댓값 안이 0이 되는 곳, 그래프가 끊어진 곳. 이 세 군데에서는 꼭 양쪽을 따로 확인하세요. // Check both sides where the rule changes, where an absolute value hits zero, and where the graph breaks.
: 왼쪽과 오른쪽이 만나야 극한이 있다. // Left and right must meet for a limit to exist.
# 0/0 꼴
: 0분의 0은 답이 아니라 "아직 모르겠다"는 신호예요. 숨어 있는 무언가를 지우면 진짜 값이 보입니다. // Zero over zero is not an answer. It is a signal: not known yet. Remove what is hiding and the true value appears.
$ lim (x→3) {x^2 − x − 6|x − 3} :: 3을 넣으면 위도 0, 아래도 0. 위에 3을 넣어 0이 되었다는 것은, 인수정리에 따라 x 빼기 3이 숨어 있다는 뜻이에요. // At three both top and bottom are zero. By the factor theorem, x minus three is hiding in the top.
$ = lim (x→3) {(x − 3)(x + 2)|x − 3} :: 인수분해하면 정말 나타나죠. // Factor, and there it is.
? 0인데 약분해도 괜찮을까요? // Is it all right to cancel something that is zero?
: 괜찮아요. x는 3에 다가갈 뿐 3이 아니니, x 빼기 3은 아주 작지만 0은 아니거든요. // Yes. X approaches three but is not three, so x minus three is tiny but not zero.
$ = lim (x→3) (x + 2) = 5 :: 지우고 나서 3을 넣으면 5입니다. // Cancel, put in three: five.
$ lim (x→0) {√(x + 4) − 2|x} :: 루트가 있으면 인수분해가 안 되니 유리화를 해요. 부호만 바꾼 짝을 위아래에 곱합니다. // With a root, factoring fails, so rationalize. Multiply top and bottom by the partner.
$ = lim (x→0) {(x + 4) − 4|x(√(x + 4) + 2)} = lim (x→0) {1|√(x + 4) + 2} :: 위가 합과 차의 곱이라 x만 남고, 아래의 x와 지워져요. // The top becomes x, which cancels the x below.
$ = {1|2 + 2} = {1|4} :: 이제 0을 넣으면 4분의 1이에요. // Now put in zero: one quarter.
: 분모는 펼치지 말고 그대로 두세요. 그래야 지울 것이 보입니다. 그리고 넣기 전까지는 lim을 계속 써야 해요. // Do not expand the bottom, so you can see what cancels. And keep writing the limit sign until you substitute.
: 0분의 0이면 숨은 인수를 찾아 지우고 다시 넣는다. // For zero over zero, find the hidden factor, cancel it, and substitute again.
# ∞/∞ 꼴
: 부자 두 명의 재산을 비교하는데 주머니 속 동전까지 셀 필요는 없겠죠. x가 끝없이 커지면 가장 큰 항만 중요하고 나머지는 동전이 됩니다. // Comparing two billionaires, you do not count the coins in their pockets. As x grows without end, only the largest term matters.
$ lim (x→∞) {5x + 1|2x − 3} :: 위도 아래도 끝없이 커져요. 하지만 무한대 나누기 무한대가 1이라고 하면 안 됩니다. // Both top and bottom grow forever. But infinity over infinity is not simply one.
$ = lim (x→∞) {5 + 1/x|2 − 3/x} :: 분모에서 가장 높은 차수인 x로 모든 항을 나눠요. // Divide every term by the highest power in the denominator, x.
$ 1/x → 0,   3/x → 0 :: x가 커지면 x분의 1과 x분의 3은 0으로 사라집니다. 동전이 된 거죠. // As x grows, one over x and three over x vanish. Those are the coins.
$ = {5|2} :: 남은 것은 2분의 5, 가장 높은 항의 계수의 비예요. // What remains is five halves, the ratio of the leading coefficients.
? 차수가 서로 다르면 어떻게 될까요? // What if the degrees differ?
$ {x|x^2} → 0,    {x^2|x} → ∞ :: 분모의 차수가 높으면 분모가 훨씬 빨리 커져서 0. 분자가 높으면 끝없이 커져 극한이 없습니다. // If the bottom has the higher degree, the result is zero. If the top does, it grows without limit.
$ lim (x→∞) (√(x^2 + 4x) − x) = lim (x→∞) {4x|√(x^2 + 4x) + x} :: 무한대 빼기 무한대도 0이 아니에요. 분모를 1로 보고 유리화합니다. // Infinity minus infinity is not zero either. Treat it as a fraction over one and rationalize.
$ = {4|1 + 1} = 2 :: x로 나누면 2분의 4, 2가 나와요. // Divide by x: four over two, two.
$ x → −∞:   √(x^2) = −x :: x가 음의 무한대로 가면 조심하세요. 루트 x 제곱은 x가 아니라 빼기 x예요. 빼기 x를 t로 바꾸면 안전합니다. // Going to negative infinity, be careful: the root of x squared is negative x. Substituting t for negative x is safest.
: 차수가 같으면 계수의 비, 분모가 높으면 0, 분자가 높으면 무한대. // Same degree, ratio of coefficients. Bottom higher, zero. Top higher, infinite.
# 미정계수
: 범인이 남긴 단서 하나로 모르는 수를 찾는 문제예요. 단서는 "극한값이 있다"는 말입니다. // This is detective work: find the unknown from one clue. The clue is that the limit exists.
$ lim (x→2) {x^2 + a|x − 2} = 4 :: x가 2로 가면 분모는 0으로 가요. 그런데 극한이 4라는 평범한 수죠. // As x goes to two, the bottom goes to zero. Yet the limit is an ordinary number, four.
? 만약 분자가 0이 아닌 5로 간다면 어떻게 될까요? // What if the top went to five instead of zero?
: 5를 점점 작은 수로 나누면 끝없이 커지니 극한이 있을 수 없어요. 그러니 분자도 반드시 0으로 가야 합니다. // Five divided by ever smaller numbers blows up, so no limit. The top must go to zero as well.
$ 4 + a = 0   →   a = −4 :: 분자에 2를 넣어 0이라고 놓으면 a는 빼기 4예요. // Put two in the top and set it to zero: a is negative four.
$ {(x − 2)(x + 2)|x − 2} → 4 ✓ :: 확인해 보면 약분해서 x 더하기 2, 정말 4가 됩니다. // Check: it cancels to x plus two, which is four.
$ lim (x→1) {x^2 + ax + b|x − 1} = 3:   1 + a + b = 0   →   b = −a − 1 :: 모르는 것이 두 개면 먼저 분자 0으로 식 하나를 얻고, b를 a로 바꿔요. // With two unknowns, zero on top gives one equation. Write b in terms of a.
$ {(x − 1)(x + a + 1)|x − 1} → a + 2 = 3   →   a = 1,  b = −2 :: 다시 넣어 인수분해하고 약분하면 a 더하기 2가 3. a는 1, b는 빼기 2입니다. 여기까지 가야 끝이에요. // Substitute, factor and cancel: a plus two is three. So a is one and b is negative two. Go all the way.
: 거꾸로 분자가 0으로 가고 극한값이 0이 아니면 분모도 0으로 가요. 단, 극한값이 0이면 그런 말을 할 수 없습니다. // The other way: if the top goes to zero and the limit is not zero, the bottom goes to zero too. If the limit is zero, you cannot say so.
: 분모가 0으로 가고 극한이 있으면 분자도 0으로. // Bottom to zero with a limit means top to zero.
# 연속과 사잇값 정리
: 연필을 종이에서 떼지 않고 그릴 수 있는 그래프, 그것이 연속이에요. 수학은 이 느낌을 세 가지 조건으로 정확히 말합니다. // A graph you can draw without lifting your pencil is continuous. Maths makes that feeling exact with three conditions.
$ f(a),    lim (x→a) f(x),    lim (x→a) f(x) = f(a) :: 거기에 점이 있고, 양쪽 길이 만나고, 만나는 곳에 바로 그 점이 있다. 셋 다 맞아야 해요. // There is a point; the two sides meet; and they meet exactly at that point. All three must hold.
$ f(x) = {x^2 − 9|x − 3} (x ≠ 3),    f(3) = k :: 3에 구멍이 있는데, k라는 점으로 메우려고 합니다. // There is a hole at three, and we want to plug it with a point k.
$ lim (x→3) (x + 3) = 6   →   k = 6 :: 약분하면 구멍의 높이는 6. 점을 바로 거기에 놓아야 이어지니 k는 6이에요. // Cancel: the hole is at height six. The point must go right there, so k is six.
? 아침 기온이 영하 3도, 낮 기온이 영상 5도였다면, 0도인 순간이 있었을까요? // It was three below zero in the morning and five above at noon. Was there a moment at exactly zero?
: 반드시 있었어요. 기온은 갑자기 뛰지 않고 이어져 변하니까요. 이것이 사잇값 정리입니다. // Certainly. Temperature does not jump. That is the intermediate value theorem.
$ f(x) = x^3 + x − 1:    f(0) = −1 < 0,    f(1) = 1 > 0 :: 풀기 어려운 방정식도, 0에서 음수이고 1에서 양수면 그 사이 어딘가에서 0을 지나요. 근이 적어도 하나 있습니다. // Even for a hard equation, negative at zero and positive at one means it crosses zero in between. At least one root.
: 어디인지, 정확히 몇 개인지는 알려 주지 않아요. 그리고 연속이 아니면 쓸 수 없습니다. 답을 쓸 때 연속이라는 말을 꼭 적으세요. // It does not say where, or exactly how many. And it fails without continuity, so always state that the function is continuous.
$ [a, b] :: 닫힌구간에서 연속이면 최댓값과 최솟값도 반드시 있어요. 끝점까지 이어진 산길에는 가장 높은 곳과 가장 낮은 곳이 꼭 있으니까요. // On a closed interval, a continuous function also has a maximum and a minimum, just as a trail with both ends included has a highest and a lowest spot.
: 연속은 극한값과 함숫값이 같은 것, 부호가 바뀌면 사이에 근이 있다. // Continuous means limit equals value, and a change of sign means a root in between.`;
  W.h2u5 = `
# 평균변화율과 미분계수
: 두 시간 동안 120킬로미터를 달렸다면 평균 시속 60이에요. 그런데 속도계는 지금 이 순간의 빠르기를 보여 주죠. 순간의 빠르기는 어떻게 구할까요? // Drive 120 kilometres in two hours and your average is sixty. But the speedometer shows this very moment. How can we find that?
$ {f(4) − f(1)|4 − 1} = {16 − 1|3} = 5 :: x 제곱이 1에서 4까지 변할 때, 늘어난 양 15를 3으로 나누면 5. 두 점을 이은 직선의 기울기가 평균변화율입니다. // For x squared from one to four, the rise of fifteen over three is five. The average rate is the slope of the line through two points.
: 이제 한 점을 다른 점으로 점점 가까이 옮겨 봐요. 두 점을 지나던 직선이 마지막에는 곡선에 살짝 닿는 접선이 됩니다. // Now slide one point toward the other. The line through both turns into the tangent, just touching the curve.
$ f′(a) = lim (h→0) {f(a + h) − f(a)|h} :: 간격 h를 0으로 보낸 극한. 이것이 미분계수, 그 순간의 변화율이에요. // Let the gap h go to zero. That limit is the derivative, the rate at that instant.
$ f(x) = x^2,  a = 3:   {(3 + h)^2 − 9|h} = {6h + h^2|h} = 6 + h :: 3에서 구해 볼까요. 펼치면 9가 지워지고, h로 나누면 6 더하기 h. // At three: expand, the nines cancel, divide by h, and we have six plus h.
$ f′(3) = 6 :: h가 0으로 가면 6이에요. 처음부터 h에 0을 넣으면 0분의 0이 되니, 꼭 약분한 다음에 보냅니다. // As h goes to zero, six. Putting in zero too early gives zero over zero, so cancel first.
? h 자리에 2h가 있으면 답은 어떻게 될까요? // What if there is two h in place of h?
$ lim (h→0) {f(a + 2h) − f(a)|h} = 2 × lim (h→0) {f(a + 2h) − f(a)|2h} = 2f′(a) :: 분모도 2h로 맞춰야 하니 2를 곱하고 나눠요. 그래서 두 배입니다. 위아래의 h가 똑같은 모양인지 항상 보세요. // The bottom must match, so multiply and divide by two. The answer doubles. Always see that both h parts match.
: 두 점의 기울기에서 두 점을 하나로 모으면 순간의 기울기. // Take the slope of two points and let them merge: that is the slope at an instant.
# 미분 공식
: 매번 극한을 계산하면 해가 지겠죠. 다행히 규칙을 한 번만 찾아 두면 암산으로도 할 수 있어요. // Doing the limit every time would take all day. Luckily, find the pattern once and you can do it in your head.
$ {(x + h)^2 − x^2|h} = 2x + h   →   2x :: x 제곱을 미분하면 2x. // The derivative of x squared is two x.
$ {(x + h)^3 − x^3|h} = 3x^2 + 3xh + h^2   →   3x^2 :: x 세제곱은 3x 제곱. h가 붙은 것은 모두 사라져요. // X cubed gives three x squared. Everything with an h vanishes.
$ (x^n)′ = nx^(n−1) :: 규칙이 보이죠? 지수를 앞으로 내리고, 지수는 하나 줄입니다. // See the pattern? Bring the exponent down in front and lower it by one.
$ (2x^3 − 5x + 7)′ = 6x^2 − 5 :: 항마다 따로 하면 돼요. 2 곱하기 3은 6, 빼기 5x는 빼기 5. 그럼 7은? // Go term by term: two times three is six; negative five x gives negative five. And the seven?
? 왜 상수 7은 미분하면 0이 될까요? // Why does the constant seven become zero?
: 7은 변하지 않는 수니까요. 변화율은 0입니다. 그래프로는 평평한 직선이죠. // Because seven never changes. Its rate of change is zero; the graph is flat.
$ (x^2 × x^3)′ = 5x^4,    2x × 3x^2 = 6x^3 ✗ :: 곱은 각각 미분해서 곱하면 안 돼요. 이 예에서 5x의 네제곱과 6x의 세제곱, 전혀 다르죠. // Do not differentiate the parts and multiply. Here five x to the fourth is nothing like six x cubed.
$ (fg)′ = f′g + fg′ :: 하나씩 번갈아 미분해서 더합니다. 직사각형의 가로가 늘어난 만큼과 세로가 늘어난 만큼을 더하는 거예요. // Differentiate one at a time and add, like a rectangle growing in width and then in height.
$ 2x × x^3 + x^2 × 3x^2 = 5x^4 ✓ :: 해 보면 2x의 네제곱 더하기 3x의 네제곱, 5x의 네제곱. 맞아요. // Try it: two plus three gives five x to the fourth. Correct.
$ ([ax + b]^n)′ = n(ax + b)^(n−1) × a :: 괄호의 거듭제곱은 밖을 미분하고 안의 기울기 a를 곱해 줘요. 이 a를 자주 잊습니다. // For a bracket to a power, differentiate the outside, then multiply by the inner slope a. That a is often forgotten.
: 지수를 앞으로, 하나 줄이기, 상수는 0, 곱은 번갈아. // Exponent to the front, one less, constants vanish, products take turns.
# 미분가능과 연속
: 자동차로 달릴 수 있는 길을 생각해 봐요. 끊어진 길은 당연히 안 되고, 이어져 있어도 뾰족하게 꺾이면 부드럽게 돌 수 없죠. // Think of a road for a car. A broken road is no good, and a joined road with a sharp corner cannot be taken smoothly.
: 미분가능은 그 점에서 접선의 기울기가 딱 하나로 정해진다는 뜻이에요. 이어져 있고 또 매끈해야 합니다. // Differentiable means there is exactly one tangent slope. The graph must be joined and smooth.
$ f(x) = |x|:   x < 0 → −1,    x > 0 → 1 :: 절댓값 x는 0에서 이어져 있지만, 왼쪽 기울기는 빼기 1, 오른쪽은 1이에요. // The absolute value of x is joined at zero, but the slope is negative one on the left and one on the right.
? 그럼 0에서의 기울기는 가운데인 0일까요? // So is the slope at zero the middle value, zero?
: 아니에요. 두 기울기가 만나지 않으니 정할 수 없습니다. 연속이지만 미분가능하지 않은 대표적인 예예요. // No. The two do not agree, so it is undefined. This is the classic case of continuous but not differentiable.
: 거꾸로 미분가능하면 반드시 연속이에요. 끊어진 곳에서는 접선을 그을 수가 없으니까요. // But differentiable always means continuous. You cannot draw a tangent where the graph is broken.
$ f(x) = x^2 (x ≤ 1),    f(x) = ax + b (x > 1) :: 두 길을 1에서 매끈하게 잇는 문제입니다. 조건은 두 가지예요. // Join these two smoothly at one. There are two conditions.
$ 1 = a + b :: 첫째, 높이가 같아야 이어져요. // First, equal heights, so they join.
$ 2 = a   →   a = 2,  b = −1 :: 둘째, 기울기가 같아야 매끈해요. x 제곱을 미분한 2x에 1을 넣으면 2, 그러니 a는 2, b는 빼기 1입니다. // Second, equal slopes, so it is smooth. Two x at one is two, so a is two and b is negative one.
: 기울기만 맞추고 높이를 잊으면 길이 두 동강 난 채예요. 두 가지를 모두 맞추세요. // Match only the slopes and the road is still in two pieces. Match both.
: 이어지고 매끈하면 미분가능, 값과 기울기를 둘 다 확인. // Joined and smooth is differentiable. Check both value and slope.
# 접선의 방정식
: 돌리던 줄을 놓으면 돌멩이는 원을 벗어나 곧게 날아가요. 그 순간의 방향이 접선입니다. // Swing a stone on a string and let go: it flies off straight. That direction is the tangent.
: 직선은 한 점과 기울기만 있으면 되죠. 점은 접점이고, 기울기는 미분이 알려 줘요. // A line needs a point and a slope. The point is where it touches, and the derivative gives the slope.
$ y = x^2,  (2, 4):   f′(x) = 2x,   f′(2) = 4 :: x 제곱 위의 점 2 콤마 4에서 기울기는 4예요. // On x squared at two comma four, the slope is four.
$ y − 4 = 4(x − 2)   →   y = 4x − 4 :: 공식에 넣으면 접선은 y는 4x 빼기 4입니다. // Substitute: y equals four x minus four.
: 흔한 실수는 기울기에 2x를 그대로 쓰는 거예요. 반드시 접점의 x를 넣어 수로 만들어야 직선이 됩니다. // A common slip is to leave the slope as two x. Put in the x of the point so that it is a number.
$ f′(x) = 6   →   2x = 6   →   (3, 9) :: 기울기를 먼저 알려 주면 거꾸로 접점을 찾아요. 기울기가 6이면 x는 3이죠. // If the slope is given, work backwards to the point. Slope six means x is three.
? 곡선 밖의 점 1 콤마 빼기 3에서 그은 접선은 어떻게 구할까요? // What about tangents drawn from a point off the curve, one comma negative three?
$ (t, t^2):   y − t^2 = 2t(x − t) :: 접점을 모르니 t 콤마 t 제곱이라고 이름을 붙이고 접선을 써요. // We do not know where it touches, so call it t comma t squared, and write the tangent.
$ −3 − t^2 = 2t(1 − t)   →   t^2 − 2t − 3 = 0   →   t = 3, −1 :: 이 직선이 1 콤마 빼기 3을 지나니 넣어서 풀면 t는 3과 빼기 1. 접선이 두 개예요. // It must pass through the given point. Substituting gives t equal to three or negative one: two tangents.
: 밖에 있는 점을 접점처럼 미분에 넣으면 틀려요. 먼저 그 점이 곡선 위에 있는지 확인하세요. // Do not use an outside point as the touching point. First check whether it lies on the curve.
: 접점과 기울기. 접점을 모르면 t로 놓는다. // Touching point and slope; if the point is unknown, call it t.
# 증가, 감소와 극값
: 등산을 하면서 발밑의 기울기만 느낄 수 있다고 해 봐요. 오르막이면 양수, 내리막이면 음수. 그것만으로 산의 모양을 그릴 수 있습니다. // Suppose on a hike you can feel only the slope under your feet: positive uphill, negative downhill. That is enough to draw the mountain.
$ f′(x) > 0: ↗     f′(x) < 0: ↘ :: 도함수가 양수면 함수는 증가, 음수면 감소예요. // Where the derivative is positive the function rises; where negative it falls.
$ f(x) = x^3 − 3x   →   f′(x) = 3x^2 − 3 = 3(x − 1)(x + 1) :: 먼저 미분해서 0이 되는 곳을 찾아요. 1과 빼기 1, 평평한 곳입니다. // First find where the derivative is zero: one and negative one. Flat spots.
$ x < −1: +     −1 < x < 1: −     x > 1: + :: 그 앞뒤의 부호를 표로 정리합니다. 0을 넣으면 빼기 3이라 가운데는 음수예요. // Make a sign table. Zero gives negative three, so the middle is negative.
$ f(−1) = 2,    f(1) = −2 :: 오르다가 내려가는 빼기 1에서 극댓값 2, 내리다가 오르는 1에서 극솟값 빼기 2입니다. // At negative one it goes from up to down: a local maximum of two. At one, from down to up: a local minimum of negative two.
? 도함수가 0이면 언제나 극값일까요? // Is every zero of the derivative an extremum?
$ f(x) = x^3:   f′(0) = 0 :: 아니에요. x 세제곱은 0에서 잠깐 평평하지만 앞도 오르막, 뒤도 오르막이죠. 부호가 바뀌어야 극값입니다. // No. X cubed is flat for an instant at zero but climbs before and after. The sign must change.
: 극댓값은 근처에서 가장 높은 곳일 뿐, 전체에서 가장 높다는 뜻은 아니에요. // A local maximum is only the highest nearby, not of everything.
$ [0, 3]:   f(0) = 0,  f(1) = −2,  f(3) = 18 :: 구간에서 최댓값과 최솟값을 구할 때는 극값과 양 끝을 모두 비교하세요. 여기서는 끝점 3에서 최대 18입니다. // For the greatest and least on an interval, compare extrema and both ends. Here the maximum, eighteen, is at the end.
$ x^3 − 3x = k,   −2 < k < 2   →   3 :: 그래프를 그리면 방정식의 근의 개수도 보여요. 가로선 k가 두 극값 사이면 세 번 만납니다. // The graph also shows the number of roots: a horizontal line between the two extrema crosses three times.
: 도함수가 0인 곳을 찾고, 부호가 바뀌는지 본다. // Find where the derivative is zero, then check for a change of sign.
# 속도와 가속도
: 자동차의 위치가 변하는 빠르기가 속도, 속도가 변하는 빠르기가 가속도예요. 미분을 한 번, 또 한 번 하는 거죠. // Velocity is how fast position changes, and acceleration is how fast velocity changes. Differentiate once, then again.
$ x = t^3 − 6t^2 + 9t :: 수직선 위를 움직이는 점의 위치입니다. t는 시간이에요. // Here is the position of a point on a line at time t.
$ v = 3t^2 − 12t + 9,    a = 6t − 12 :: 한 번 미분하면 속도, 한 번 더 하면 가속도예요. // Once for velocity, twice for acceleration.
$ t = 2:   v = 12 − 24 + 9 = −3 :: 2초일 때 속도는 빼기 3. 음수는 느리다는 뜻이 아니라 반대 방향으로 간다는 뜻입니다. // At two seconds the velocity is negative three. Negative does not mean slow; it means going the other way.
: 빠르기만 말할 때는 절댓값을 써서 속력 3이라고 해요. // For speed alone, take the absolute value: three.
? 점이 방향을 바꾸는 순간은 언제일까요? // When does the point turn around?
$ v = 3(t − 1)(t − 3) = 0   →   t = 1, 3 :: 속도가 0이 되고 부호가 바뀔 때예요. 1초와 3초에 방향을 바꿉니다. 공을 위로 던지면 꼭대기에서 잠깐 멈추는 것과 같죠. // When velocity is zero and changes sign: at one and three seconds, like a ball pausing at its highest point.
$ x = 30t − 5t^2:   v = 30 − 10t = 0   →   t = 3,   x = 45 :: 위로 던진 공의 최고 높이는 속도가 0인 3초일 때 45미터예요. // A ball thrown up reaches its top when velocity is zero, at three seconds: forty-five metres.
$ v < 0,  a < 0 :: 속도와 가속도의 부호가 같으면 점점 빨라지고, 다르면 느려집니다. 가속도가 음수라고 무조건 느려지는 것은 아니에요. // If velocity and acceleration have the same sign, it speeds up; if different, it slows down. A negative acceleration does not always mean slowing.
$ t = 0:   v = 9 :: "처음 속도"는 t가 0일 때, "땅에 떨어질 때"는 위치가 0일 때. 말을 식으로 번역하는 연습을 하세요. // "Initial" means t is zero; "hits the ground" means position is zero. Practise translating words into equations.
: 위치를 미분하면 속도, 한 번 더 하면 가속도, 방향이 바뀔 때는 속도가 0. // Differentiate position for velocity, again for acceleration; turning means velocity zero.`;
  W.h2u6 = `
# 부정적분
: 발자국을 보고 어떤 동물이 지나갔는지 알아내는 것처럼, 미분한 결과를 보고 원래의 함수를 찾는 것이 부정적분이에요. // Just as you identify an animal from its footprints, indefinite integration finds the original function from its derivative.
$ (x^3)′ = 3x^2   →   ∫ 3x^2 dx = x^3 + C :: 미분해서 3x 제곱이 되는 것은 무엇일까요? x 세제곱이죠. // What has derivative three x squared? X cubed.
? 그런데 왜 뒤에 C를 붙일까요? // But why the plus C?
$ (x^3 + 5)′ = 3x^2,    (x^3 − 100)′ = 3x^2 :: 5를 더해도, 100을 빼도 미분하면 똑같아요. 상수는 발자국을 남기지 않으니, 모르는 상수가 있었을 거라고 C를 써 두는 겁니다. // Add five or subtract a hundred, and the derivative is the same. Constants leave no footprints, so we write C for the one we cannot know.
$ ∫ x^n dx = {x^(n+1)|n + 1} + C :: 미분이 지수를 앞으로 내리고 하나 줄였으니, 거꾸로 지수를 하나 올리고 그 수로 나눠요. // Differentiation brought the exponent down and lowered it. So reverse: raise it by one and divide by the new one.
$ ∫ (4x^3 + 2) dx = x^4 + 2x + C :: 4x 세제곱은 네제곱을 4로 나누니 x의 네제곱, 2는 2x가 됩니다. // Four x cubed gives x to the fourth, and two gives two x.
: 상수 2를 그냥 2로 두거나 없애면 안 돼요. 미분해서 2가 되는 것은 2x니까요. // Do not leave the two alone or drop it. What differentiates to two is two x.
$ ∫ x(x + 1) dx = ∫ (x^2 + x) dx = {x^3|3} + {x^2|2} + C :: 곱은 각각 적분해서 곱하면 틀려요. 먼저 전개한 다음 항마다 합니다. // Do not integrate factors separately. Expand first, then go term by term.
$ f′(x) = 2x + 3,  f(1) = 6   →   f(x) = x^2 + 3x + 2 :: 조건이 하나 있으면 C를 정할 수 있어요. 1을 넣어 4 더하기 C가 6이니 C는 2입니다. // One condition fixes C: at one, four plus C is six, so C is two.
: 가장 좋은 점은 언제나 검산할 수 있다는 거예요. 답을 미분해서 처음 식이 나오면 맞습니다. // Best of all, you can always check: differentiate your answer.
: 지수를 1 올리고 그 수로 나눈다. 더하기 C! // Raise by one, divide by the new number, plus C!
# 정적분
: 울퉁불퉁한 땅의 넓이를 어떻게 잴까요? 아주 가는 직사각형으로 채워서 모두 더하면 됩니다. 적분 기호는 합을 뜻하는 S를 길게 늘인 모양이에요. // How do you measure an area with a curved edge? Fill it with very thin rectangles and add. The integral sign is a stretched letter S, for sum.
$ ∫[a, b] f(x) dx :: a에서 b까지, 높이가 f(x)이고 폭이 아주 작은 dx인 직사각형을 모두 더하라는 뜻이죠. // From a to b, add all the rectangles of height f of x and tiny width d x.
: 그런데 놀랍게도 하나하나 더할 필요가 없어요. x까지의 넓이를 F라고 하면, 폭을 조금 늘릴 때 넓이는 높이만큼 늘어납니다. // Amazingly, there is no need to add them one by one. Let F be the area up to x. Widen it a little and the area grows by the height.
$ F′(x) = f(x) :: 그러니까 넓이를 미분하면 원래의 높이. 넓이는 거꾸로 미분한 것과 같아요. 미적분의 기본정리입니다. // So the derivative of area is the height. Area comes from undoing the derivative. That is the fundamental theorem.
$ ∫[a, b] f(x) dx = F(b) − F(a) :: b까지의 넓이에서 a까지의 넓이를 빼면 그 사이의 넓이가 남죠. // The area up to b minus the area up to a leaves the part in between.
$ ∫[0, 2] (3x^2 + 1) dx = [x^3 + x]⟨0, 2⟩ = 10 − 0 = 10 :: 거꾸로 미분하면 x 세제곱 더하기 x. 2를 넣은 10에서 0을 넣은 0을 빼서 10이에요. // Undo the derivative: x cubed plus x. At two it is ten, at zero it is zero. The answer is ten.
? 정적분에는 왜 C를 쓰지 않을까요? // Why is there no C here?
$ (F(b) + C) − (F(a) + C) = F(b) − F(a) :: 빼는 순간 서로 지워지니까요. 있어도 없어도 같습니다. // Because it cancels when we subtract. With or without, it is the same.
$ ∫[1, 3] 2x dx = 9 − 1 = 8 :: 아래끝이 0이 아니면 꼭 빼 주세요. 0을 넣어도 값이 0이 아닌 함수도 있으니 아래끝은 언제나 확인합니다. // If the lower limit is not zero, be sure to subtract. Even at zero the value may not be zero, so always check.
: 정적분의 답은 함수가 아니라 하나의 수라는 점도 기억하세요. // Remember too that a definite integral is a number, not a function.
: 거꾸로 미분하고, 위끝 빼기 아래끝. // Undo the derivative, then upper minus lower.
# 정적분의 성질
: 서울에서 대전, 대전에서 부산까지의 거리를 더하면 서울에서 부산까지예요. 적분도 이어 붙일 수 있습니다. // Toronto to Kingston, then Kingston to Montreal, makes Toronto to Montreal. Integrals can be joined the same way.
$ ∫[0, 1] x^2 dx + ∫[1, 3] x^2 dx = ∫[0, 3] x^2 dx = 9 :: 함수가 같고 1에서 이어지니 0부터 3까지 한 번에. 27의 3분의 1, 9예요. // Same function, meeting at one, so go straight from zero to three: a third of twenty-seven, nine.
$ ∫[a, a] f(x) dx = 0 :: 제자리에 서 있으면 폭이 0이니 넓이도 0입니다. // Standing still, the width is zero, so the area is zero.
$ ∫[b, a] f(x) dx = −∫[a, b] f(x) dx :: 거꾸로 가면 부호가 바뀌어요. 빼는 순서가 바뀌니까요. // Going backwards changes the sign, since the subtraction is reversed.
$ ∫[1, 5] f(x) dx − ∫[3, 5] f(x) dx = ∫[1, 3] f(x) dx :: 그래서 빼기도 할 수 있어요. 1에서 5까지 갔다가 5에서 3으로 돌아오면 1에서 3까지죠. // So you can subtract: go from one to five, come back to three, and you have one to three.
? 절댓값이 있는 함수는 어떻게 적분할까요? // How do we integrate an absolute value?
$ ∫[0, 3] |x − 1| dx = ∫[0, 1] (1 − x) dx + ∫[1, 3] (x − 1) dx = {1|2} + 2 = {5|2} :: 부호가 바뀌는 1에서 둘로 나눠요. 2분의 1과 2를 더해 2분의 5입니다. // Split at one, where the sign changes. A half plus two is five halves.
$ {d|dx} ∫[a, x] f(t) dt = f(x) :: 위끝이 x인 적분을 미분하면 원래의 함수로 돌아와요. 넓이가 늘어나는 빠르기가 높이니까요. // Differentiate an integral whose upper limit is x and you get the function back, since area grows at the rate of the height.
$ ∫[1, x] f(t) dt = x^2 + ax   →   0 = 1 + a   →   a = −1,   f(x) = 2x − 1 :: 이런 문제는 두 가지를 해요. x에 1을 넣어 왼쪽을 0으로 만들어 a를 구하고, 양쪽을 미분해 f를 구합니다. // For these, do two things. Put in one, making the left zero, to find a. Then differentiate both sides to find f.
: 이어지면 합치고, 뒤집으면 부호가 바뀌고, 미분하면 돌아온다. // Join when they meet, change sign when reversed, and differentiating brings it back.
# 우함수와 기함수
: 나비의 왼쪽 날개와 오른쪽 날개는 똑같죠. 그래프에도 이런 대칭이 있으면 계산이 반으로 줄어요. // A butterfly's wings match. When a graph has such symmetry, half the work disappears.
$ f(−x) = f(x):   x^2,  x^4,  5 :: 왼쪽과 오른쪽이 거울처럼 같은 것이 우함수. 짝수 차수와 상수예요. // If left mirrors right, the function is even: even powers and constants.
$ ∫[−a, a] f(x) dx = 2∫[0, a] f(x) dx :: 양쪽 넓이가 같으니 오른쪽만 구해서 두 배 하면 됩니다. // Both sides have equal areas, so find the right and double it.
$ f(−x) = −f(x):   x,  x^3,  x^5 :: 왼쪽이 오른쪽을 뒤집은 모양이면 기함수. 홀수 차수예요. // If the left is the right turned upside down, it is odd: odd powers.
? 기함수를 빼기 a부터 a까지 적분하면 얼마일까요? // What is the integral of an odd function from negative a to a?
$ ∫[−a, a] f(x) dx = 0 :: 위로 생긴 넓이와 아래로 생긴 넓이가 정확히 지워져서 0입니다. // The part above and the part below cancel exactly: zero.
$ ∫[−2, 2] (x^3 + 3x^2 − x) dx = 2∫[0, 2] 3x^2 dx = 2 × 8 = 16 :: 섞여 있으면 항마다 나눠요. 홀수 차수 두 개는 사라지고 3x 제곱만 두 배, 16이에요. // For a mixture, sort the terms. The two odd ones vanish, and three x squared is doubled: sixteen.
: 상수항은 짝수 차수예요. 0차니까요. 홀수처럼 생겼다고 5나 7을 지우면 안 됩니다. // A constant counts as even, being degree zero. Do not drop a five or a seven because it is an odd number.
$ ∫[−1, 2] x^3 dx ≠ 0 :: 구간이 빼기 a부터 a까지일 때만 쓸 수 있어요. 빼기 1부터 2까지면 대칭이 깨집니다. // It works only from negative a to a. From negative one to two, the symmetry is broken.
$ x × x^2 = x^3:   기 × 우 = 기 || x × x^2 = x^3:   odd × even = odd :: 두 함수를 곱할 때는 지수를 더해 보면 알 수 있어요. 홀수 더하기 짝수는 홀수, 그래서 기함수입니다. // For products, think of adding exponents. Odd plus even is odd, so the product is odd.
: 빼기 a부터 a까지면 짝수 차수는 두 배, 홀수 차수는 0. // From negative a to a: double the even powers, and drop the odd ones.
# 넓이
: 적분은 높이를 더하는 것이라, x축 아래로 내려간 부분은 음수로 더해져요. 하지만 땅의 넓이가 음수일 수는 없죠. 그래서 조심해야 합니다. // An integral adds heights, so parts below the x-axis count as negative. But land never has negative area, so take care.
$ y = 4 − x^2   →   x = −2, 2 :: 먼저 x축과 만나는 곳을 찾아요. 빼기 2와 2, 여기가 경계입니다. // First find where it meets the x-axis: negative two and two. Those are the boundaries.
$ ∫[−2, 2] (4 − x^2) dx = 2[4x − {x^3|3}]⟨0, 2⟩ = 2(8 − {8|3}) = {32|3} :: 그 사이에서 그래프가 위에 있으니 그대로 적분해요. 좌우가 같으니 두 배, 3분의 32입니다. // It is above the axis in between, so integrate directly. By symmetry, double: thirty-two thirds.
? 위와 아래에 모두 걸쳐 있으면 한 번에 적분해도 될까요? // If the graph is partly above and partly below, can we integrate all at once?
$ ∫[−1, 1] x dx = 0 :: 안 돼요. 서로 지워져서 0이 되어 버리죠. 부호가 바뀌는 곳에서 나누고, 아래쪽은 부호를 바꿔 더합니다. // No. They cancel to zero. Split where the sign changes, and flip the parts below.
$ S = ∫[a, b] (위 − 아래) dx || S = ∫[a, b] (top − bottom) dx :: 두 그래프 사이의 넓이는 위에서 아래를 빼요. 둘 다 x축 아래에 있어도 상관없습니다. 사이의 높이만 재니까요. // Between two graphs, use top minus bottom. It works even if both lie below the axis, since we only measure the gap.
$ x^2 = x + 2   →   x = −1, 2 :: x 제곱과 직선 x 더하기 2 사이를 구해 볼까요? 만나는 곳은 빼기 1과 2. // Find the area between x squared and the line x plus two. They meet at negative one and two.
$ ∫[−1, 2] (x + 2 − x^2) dx = {9|2} :: 0을 넣으면 직선이 2, 포물선이 0이니 직선이 위예요. 적분하면 2분의 9입니다. // At zero the line is two and the parabola zero, so the line is on top. The result is nine halves.
: 어느 것이 위인지 헷갈리면 사이의 수 하나를 넣어 비교하세요. 답이 음수로 나왔다면 순서를 바꿔 뺀 거예요. // To see which is on top, test a number in between. A negative answer means you subtracted the wrong way.
: 만나는 곳을 찾고, 위 빼기 아래를 적분. // Find where they meet, then integrate top minus bottom.
# 속도와 거리
: 속도계의 기록만 남아 있으면 어디까지 갔는지 알 수 있을까요? 속도를 시간에 따라 모두 더하면 됩니다. 미분의 반대로 돌아가는 거죠. // If all you have is the speedometer record, can you tell where you went? Add up the velocity over time. It undoes the derivative.
$ v = 2t + 1:   ∫[0, 3] (2t + 1) dt = 9 + 3 = 12 :: 0초부터 3초까지 적분하면 12. 그동안 위치가 12만큼 변했어요. // From zero to three seconds the integral is twelve. The position changed by twelve.
$ x(3) = x(0) + 12 :: 위치 자체를 물으면 출발한 곳을 더해야 해요. 5에서 출발했다면 17입니다. // For the position itself, add the starting place. From five, you end at seventeen.
? 동쪽으로 5미터 갔다가 서쪽으로 3미터 돌아오면, 위치는 얼마나 변하고 거리는 얼마일까요? // Walk five metres east, then three back west. How much did the position change, and how far did you walk?
$ 5 − 3 = 2,    5 + 3 = 8 :: 위치는 2미터 변했지만, 걸은 거리는 8미터예요. 이 둘은 다릅니다. // The position changed by two, but you walked eight. They are different things.
$ 거리 = ∫[a, b] |v| dt || distance = ∫[a, b] |v| dt :: 거리는 방향에 상관없이 모두 더하니 속도의 절댓값을 적분합니다. // Distance adds everything regardless of direction, so integrate the absolute value.
$ v = 4 − 2t,  0 ≤ t ≤ 3:   v = 0   →   t = 2 :: 방향이 바뀌는 순간을 먼저 찾아요. 2초에 멈추고 돌아섭니다. // First find when it turns around: at two seconds.
$ ∫[0, 2] (4 − 2t) dt = 4,    ∫[2, 3] (4 − 2t) dt = −1 :: 2초까지 앞으로 4, 그다음 1초 동안 뒤로 1이에요. // Forward four in two seconds, then back one in the next.
$ 4 − 1 = 3,    4 + 1 = 5 :: 그래서 위치의 변화는 3, 움직인 거리는 5입니다. // So the position changes by three, and the distance is five.
: 그래프로 보면 위치의 변화는 위 넓이 빼기 아래 넓이, 거리는 모두 더한 넓이예요. // On the graph, change of position is area above minus area below; distance is all the area added.
: 위치는 속도의 적분, 거리는 절댓값의 적분. // Position from the integral of velocity; distance from its absolute value.`;
})(typeof window !== 'undefined' ? window : globalThis);
