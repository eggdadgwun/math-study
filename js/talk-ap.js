/* AP Calculus 핵심 정리 음성 설명 대본 */
(function (G) {
  const W = G.MS.talkText = G.MS.talkText || {};
  W.ap1 = `
# 음함수
: 지금까지는 y는 무엇무엇, 이렇게 y가 혼자 있는 식만 만났어요. 그런데 원의 식은 x와 y가 손을 잡고 있죠. 이런 식이 음함수입니다. // So far, y has always stood alone on one side. But in a circle's equation x and y hold hands. That is an implicit equation.
$ x^2 + y^2 = 25 :: 이 식은 명령이 아니라 약속이에요. x와 y가 이 약속을 지키면 원 위에 있는 겁니다. // It is not a command but a promise. Any x and y that keep it lie on the circle.
$ (3, 4):   9 + 16 = 25 ✓ :: 3 콤마 4는 약속을 지키니 원 위의 점이에요. // Three comma four keeps the promise, so it is on the circle.
? y에 대해 풀면 식이 몇 개 나올까요? // Solve for y. How many formulas do you get?
$ y = √(25 − x^2),    y = −√(25 − x^2) :: 두 개예요. 위쪽 반원과 아래쪽 반원. x 하나에 y가 둘이니 원 전체는 함수가 아닙니다. // Two: the upper half and the lower half. One x gives two y's, so the whole circle is not a function.
$ x^3 + y^3 = 6xy :: 어떤 식은 y에 대해 풀기가 아주 어려워요. 그래도 접선의 기울기는 구할 수 있습니다. 풀지 않고 그대로 미분하면 되거든요. // Some equations are terribly hard to solve for y. Still, we can find slopes by differentiating without solving.
: 어떻게 함수도 아닌데 미분할 수 있을까요? 한 점 근처만 확대해 보면 곡선의 작은 토막은 보통의 함수처럼 생겼기 때문이에요. // How can we differentiate if it is not a function? Zoom in near one point, and that small piece looks like an ordinary function.
$ (5, 0) :: 원의 맨 오른쪽 점에서는 접선이 똑바로 서 있어요. 그 근처에서는 x 하나에 y가 둘이라, y를 x의 함수로 볼 수 없습니다. // At the far right, the tangent is vertical. Near it, each x has two y's, so y is not a function of x there.
: 기울기를 물으면 x만이 아니라 점 전체를 알아야 한다는 것도 기억하세요. x가 3인 점은 위와 아래에 두 개 있으니까요. // Remember that to ask for a slope you need the whole point, not just x. There are two points with x equal to three.
: 음함수는 x와 y의 약속, y가 여럿일 수 있다. // An implicit equation is a promise between x and y, and y may have several values.
# y를 미분하면 y′ 이 붙는다
: 음함수 미분에서 외울 것은 딱 한 문장이에요. y를 미분할 때마다 y 프라임을 붙인다. 왜 그런지 알면 절대 잊지 않습니다. // There is one sentence to remember: every time you differentiate a y, attach y prime. Know why, and you will never forget.
: y는 그냥 글자가 아니라 x를 따라 움직이는 함수예요. 숨어 있지만 안에 x가 들어 있죠. // Y is not just a letter; it is a function that moves with x. There is an x hidden inside.
$ ([x^2 + 1]^3)′ = 3(x^2 + 1)^2 × (x^2 + 1)′ :: 괄호의 세제곱을 미분할 때 속의 미분을 곱했던 것, 기억하죠? // Remember multiplying by the inside's derivative for a bracket cubed?
$ (y^3)′ = 3y^2 × y′ :: y가 바로 그 괄호예요. 속의 미분이 y 프라임입니다. // Y is that bracket, and the inside's derivative is y prime.
? 그럼 x 세제곱에는 왜 x 프라임을 붙이지 않을까요? // Then why no x prime for x cubed?
$ x′ = 1 :: 사실은 붙어 있어요. x를 x로 미분하면 1이라 보이지 않을 뿐입니다. // Actually it is there. But the derivative of x is one, so you cannot see it.
$ x^2 + y^2 = 25   →   2x + 2y y′ = 0 :: 원의 식 양쪽을 미분해 봐요. 25는 상수니 0. 이 0을 25로 그대로 두는 실수가 많습니다. // Differentiate the circle. Twenty-five is constant, so zero. Many people leave it as twenty-five.
$ y′ = −{x|y} :: y 프라임을 혼자 남기면 빼기 y분의 x. // Isolate y prime: negative x over y.
$ (3, 4):  −{3|4},    (3, −4):  {3|4} :: 같은 x라도 위쪽 점에서는 내려가고 아래쪽 점에서는 올라가요. 답에 y가 들어 있는 까닭이죠. // At the same x, the upper point falls and the lower one rises. That is why the answer contains y.
$ (sin y)′ = cos y × y′,    (e^y)′ = e^y y′ :: 사인이나 지수 안에 있어도 똑같이 붙입니다. // Inside a sine or an exponential, attach it just the same.
: y를 미분할 때마다 y 프라임. // Every y brings a y prime.
# x와 y가 곱해진 항
: 가로가 x, 세로가 y인 직사각형이 있어요. 둘 다 조금씩 늘어나면 넓이는 어떻게 늘어날까요? 오른쪽에 띠 하나, 위쪽에 띠 하나가 붙습니다. // Take a rectangle x wide and y tall. If both grow a little, the area gains one strip on the right and one on top.
$ (xy)′ = 1 × y + x × y′ = y + xy′ :: 그래서 띠 두 개. x를 미분한 것과 y를 미분한 것을 하나씩 더해요. // So two strips: differentiate x, then y, and add.
$ (xy)′ = y′ ✗ :: x를 1로 바꾸고 끝내면 띠 하나를 잃어버린 거예요. 가장 흔한 실수입니다. // Turning x into one and stopping loses a strip. That is the most common mistake.
$ xy = 12,  (3, 4):   y + xy′ = 0   →   y′ = −{y|x} = −{4|3} :: 해 볼까요. x y는 12를 미분하고 3 콤마 4를 넣으면 빼기 3분의 4예요. // Try x y equals twelve at three comma four: negative four thirds.
$ y = {12|x}   →   y′ = −{12|x^2} = −{12|9} = −{4|3} ✓ :: 이 식은 풀 수도 있으니 확인해 보면 똑같습니다. // This one can be solved for y, and it gives the same.
? x 제곱 y를 미분하면 어떻게 될까요? // What about x squared y?
$ (x^2 y)′ = 2xy + x^2 y′ :: 한 번은 x 제곱을, 한 번은 y를 미분해요. // Once for x squared and once for y.
$ x^2 + xy + y^2 = 7:   2x + y + xy′ + 2yy′ = 0 :: 길어 보여도 항마다 차례대로 하면 됩니다. // It looks long, but just go term by term.
$ (x + 2y)y′ = −(2x + y)   →   y′ = −{2x + y|x + 2y} :: y 프라임이 있는 것을 왼쪽에 모아 묶고, 나누면 끝이에요. // Gather the y primes on the left, factor, and divide.
$ (1, 2):   y′ = −{4|5} :: 1 콤마 2에서는 빼기 5분의 4. 점을 먼저 넣고 풀면 계산이 더 짧습니다. // At one comma two, negative four fifths. Putting in the point early makes it shorter.
$ −xy   →   −(y + xy′) = −y − xy′ :: 앞에 빼기가 있으면 괄호를 쓰세요. 뒤의 항까지 부호가 바뀌어야 하니까요. // If there is a minus in front, use brackets, so both parts change sign.
: 띠 두 개, y 더하기 x y 프라임. // Two strips: y plus x y prime.
# 역함수의 미분
: 섭씨를 화씨로 바꿀 때 1도마다 1.8도씩 늘어요. 거꾸로 화씨를 섭씨로 바꾸면 1도마다 1.8분의 1도씩 늘겠죠. 되돌리면 빠르기도 뒤집힙니다. // Each degree Celsius is 1.8 Fahrenheit. Going back, each degree Fahrenheit is one over 1.8 Celsius. Undoing flips the rate.
$ {Δy|Δx}   →   {Δx|Δy} :: 역함수는 x와 y의 자리를 바꾸니, 기울기의 위아래도 바뀌어요. // An inverse swaps x and y, so the slope turns upside down.
$ (f⁻¹)′(b) = {1|f′(a)},    f(a) = b :: 여기서 가장 중요한 것은 어디의 기울기인가예요. b에서 물었지만 짝이 되는 a의 기울기를 씁니다. // The key is where. You are asked at b, but you use the slope at its partner, a.
$ f(3) = 7,  f′(3) = 5   →   (f⁻¹)′(7) = {1|5} :: 3이 7로 갔으니 역함수의 7은 3과 짝이에요. 3에서의 기울기 5를 뒤집어 5분의 1. // Three goes to seven, so seven's partner is three. Flip five: one fifth.
? 짝 a를 알려 주지 않으면 어떻게 찾을까요? // What if the partner is not given?
$ f(x) = x^3 + x,   f(a) = 10   →   a = 2 :: 식이 10이 되는 x를 찾아요. 작은 정수를 넣어 보면 8 더하기 2, a는 2입니다. // Find the x that makes it ten. Try small integers: eight plus two, so two.
$ f′(2) = 13   →   (f⁻¹)′(10) = {1|13} :: 도함수 3x 제곱 더하기 1에 2를 넣으면 13. 답은 13분의 1이에요. 10을 넣으면 틀립니다. // The derivative there is thirteen, so one thirteenth. Putting in ten would be wrong.
$ f(f⁻¹(x)) = x   →   f′(f⁻¹(x)) × (f⁻¹)′(x) = 1 :: 공식의 까닭도 간단해요. 되돌리면 자기 자신인데, 양쪽을 미분하면 두 기울기의 곱이 1이 되죠. // The proof is short. Undoing gives x back; differentiate both sides, and the two slopes multiply to one.
$ f′(a) = 0   →   ✗ :: 원래 함수가 평평한 곳에서는 역함수가 똑바로 서요. 0으로 나눌 수 없으니 미분할 수 없습니다. // Where the original is flat, the inverse is vertical. We cannot divide by zero, so no derivative.
: 짝이 되는 a를 먼저 찾고, 그곳의 기울기를 뒤집는다. // Find the partner first, then flip its slope.
# 역삼각함수의 미분
: 사인은 각을 넣으면 비가 나오고, 아크사인은 비를 넣으면 각이 나와요. 놀랍게도 미분하면 삼각함수가 완전히 사라집니다. // Sine takes an angle and gives a ratio; arcsine takes a ratio and gives an angle. Amazingly, its derivative has no trigonometry at all.
$ y = arcsin x   →   sin y = x :: 모르는 것을 아는 것으로 바꿔요. 아크사인 x가 y라면 사인 y가 x죠. // Turn it into something we know: if y is arcsine x, then sine y is x.
$ cos y × y′ = 1   →   y′ = {1|cos y} :: 양쪽을 미분하면 y 프라임은 코사인 y분의 1이에요. // Differentiate both sides: y prime is one over cosine y.
$ cos y = √(1 − x^2) :: 빗변이 1, 높이가 x인 직각삼각형을 그리면 밑변이 루트 1 빼기 x 제곱. 이것이 코사인입니다. // Draw a right triangle with hypotenuse one and height x. Its base, the root of one minus x squared, is the cosine.
$ (arcsin x)′ = {1|√(1 − x^2)} :: 그래서 이 공식이 나와요. // And there is the formula.
? 아크탄젠트도 같은 방법으로 될까요? // Does the same work for arctangent?
$ tan y = x   →   (arctan x)′ = {1|1 + x^2} :: 네. 이번에는 밑변 1, 높이 x인 삼각형이라 빗변의 제곱이 1 더하기 x 제곱이에요. 여기에는 루트가 없다는 점을 기억하세요. // Yes. Now base one and height x, so the hypotenuse squared is one plus x squared. Note: no root here.
$ (arctan 3x)′ = {1|1 + (3x)^2} × 3 = {3|1 + 9x^2} :: 속이 3x면 3x를 통째로 제곱하고, 속의 미분 3을 곱해요. 9가 3이 되거나 3을 빠뜨리는 실수가 많습니다. // With three x inside, square all of it, and multiply by three. Watch for a missing nine or a missing three.
$ (arccos x)′ = −{1|√(1 − x^2)} :: 아크코사인은 부호만 반대예요. 두 각을 더하면 언제나 90도라 하나가 늘면 하나가 줄거든요. // Arccosine just has the opposite sign, because the two angles always add to 90: one grows as the other shrinks.
$ ∫ {1|1 + x^2} dx = arctan x + C :: 거꾸로 읽으면 적분 공식이 됩니다. 분모에 1 더하기 x 제곱이 보이면 아크탄젠트를 떠올리세요. // Read backwards, it is an integral. See one plus x squared below, think arctangent.
: 아크탄젠트는 루트가 없고, 아크사인은 루트가 있고, 속의 미분을 곱한다. // Arctangent has no root, arcsine has one, and multiply by the inside's derivative.`;
  W.ap2 = `
# 관련 변화율
: 풍선을 불면 반지름도 커지고 겉넓이도 커지고 부피도 커져요. 하나가 변하면 이어진 것들이 모두 함께 변합니다. 이 빠르기들 사이의 관계가 관련 변화율이에요. // Blow up a balloon and its radius, surface and volume all grow. Linked quantities change together, and so do their rates.
$ A = πr^2 :: 물에 돌을 던져 생긴 동그란 물결로 볼게요. 넓이와 반지름은 이 식으로 이어져 있죠. // Take a circular ripple. Area and radius are linked by this formula.
$ {dA|dt} = 2πr × {dr|dt} :: 이번에는 x가 아니라 시간 t로 미분해요. r도 시간에 따라 변하니 r의 변화율이 따라붙습니다. y 프라임을 붙이던 것과 같아요. // Now differentiate by time, not x. The radius changes with time, so its rate tags along, just like y prime.
: 식의 뜻도 보세요. 둘레 2파이 r에 넓어지는 속도를 곱했죠. 가는 띠가 둘레를 따라 붙는 모습이에요. // Look at the meaning: circumference times how fast it spreads. A thin ring is added around the edge.
$ {dr|dt} = 2,  r = 5:   {dA|dt} = 20π :: 반지름이 1초에 2씩 늘 때, 반지름이 5인 순간 넓이는 1초에 20파이씩 늘어요. // If the radius grows two per second, then at radius five the area grows by twenty pi per second.
? 반지름이 10이 되면 넓이는 같은 빠르기로 늘까요? // At radius ten, does the area grow at the same rate?
$ r = 10:   {dA|dt} = 40π :: 두 배로 빨라져요. 둘레가 길어져서 띠도 길어졌으니까요. 반지름이 일정하게 늘어도 넓이는 점점 빨리 늘어납니다. // Twice as fast, because the ring is longer. Even with a steady radius, the area speeds up.
$ A = s^2   →   {dA|dt} = 2s{ds|dt} = 2 × 10 × 3 = 60 :: 한 변이 1초에 3센티미터씩 느는 정사각형은, 한 변이 10인 순간 넓이가 1초에 60제곱센티미터씩 늘어요. // A square whose side grows three per second gains sixty square centimetres per second at side ten.
$ {dx|dt} < 0 :: 줄어드는 것의 변화율은 음수로 써야 해요. "녹는다, 내려온다, 가까워진다"는 말을 보면 빼기를 떠올리세요. // For something shrinking, the rate is negative. "Melts", "falls" and "approaches" should make you think of a minus.
: 식을 시간으로 미분하면 빠르기끼리의 식이 된다. // Differentiate the formula by time and you get a formula between rates.
# 푸는 순서
: 관련 변화율 문제는 길지만 언제나 네 걸음이에요. 그림, 식, 미분, 숫자. 이 순서만 지키면 됩니다. // Related rates problems are long, but always four steps: picture, equation, differentiate, numbers.
: 길이 5미터인 사다리가 벽에 기대어 있어요. 아래쪽이 1초에 1미터씩 벽에서 멀어질 때, 아래쪽이 3미터 떨어진 순간 위쪽은 얼마나 빨리 내려올까요? // A five-metre ladder leans on a wall. Its foot slides away at one metre per second. When the foot is three metres out, how fast is the top falling?
$ x^2 + y^2 = 25 :: 그림을 그리면 직각삼각형. 움직이는 바닥 거리를 x, 높이를 y라고 하면 이런 식이에요. // Draw it: a right triangle. Call the moving floor distance x and the height y.
$ 2x{dx|dt} + 2y{dy|dt} = 0 :: 시간으로 미분해요. 사다리의 길이는 변하지 않으니 오른쪽은 0. // Differentiate by time. The ladder's length is constant, so the right is zero.
? 왜 3을 먼저 넣고 미분하면 안 될까요? // Why not put in three first?
$ 9 + y^2 = 25   →   2y{dy|dt} = 0 ✗ :: 3을 먼저 넣으면 x가 멈춘 것이 되어 변화율이 0으로 사라져요. 변하는 것은 끝까지 문자로 두세요. // Then x would be frozen and its rate would vanish. Keep changing things as letters until the end.
$ x = 3   →   y = 4 :: 이제 숫자를 넣어요. 그 순간의 높이는 피타고라스로 4. // Now the numbers. At that moment the height is four.
$ 2 × 3 × 1 + 2 × 4 × {dy|dt} = 0   →   {dy|dt} = −{3|4} :: 풀면 빼기 4분의 3. 1초에 0.75미터씩 내려온다는 뜻이에요. // Solve: negative three fourths. It falls at 0.75 metres per second.
$ z^2 = x^2 + y^2:   x = 60, y = 25, z = 65   →   {dz|dt} = {60 × 60 + 25 × 25|65} = 65 :: 동쪽으로 시속 60, 북쪽으로 시속 25로 멀어지는 두 사람은 1시간 뒤 시속 65로 멀어집니다. 역시 같은 네 걸음이에요. // Two travellers going east at sixty and north at twenty-five separate at sixty-five after an hour. The same four steps.
$ {r|h} = {1|2}   →   V = {1|3}π({h|2})^2 h = {πh^3|12} :: 원뿔 모양 그릇에 물이 차는 문제는 문자가 셋이라, 닮음으로 r을 h로 바꾼 다음 미분하는 것이 요령이에요. // For a cone filling with water there are three letters. Use similarity to replace r by h before differentiating.
: 그림, 식, 미분, 그다음에 숫자. 단위도 잊지 마세요. // Picture, equation, differentiate, then numbers. And do not forget the units.
# 로피탈 정리
: 0분의 0을 만나면 인수분해를 했죠. 그런데 x분의 사인 x는 인수분해가 안 돼요. 이때 쓰는 멋진 도구가 로피탈 정리입니다. // For zero over zero we used to factor. But sine x over x will not factor. L'Hospital's rule is the tool.
$ lim {f(x)|g(x)} = lim {f′(x)|g′(x)} :: 위와 아래를 따로 미분해서 다시 극한을 구해요. // Differentiate top and bottom separately, then take the limit again.
? 왜 미분해도 극한이 같을까요? // Why does that give the same limit?
$ {f(x)|g(x)} ≈ {f′(a)(x − a)|g′(a)(x − a)} = {f′(a)|g′(a)} :: 둘 다 0에서 출발하니, 아주 가까이에서는 누가 더 빨리 커지는지만 중요해요. 달리기의 출발선이 같으면 속력의 비가 거리의 비인 것과 같습니다. // Both start at zero, so close by only their speeds matter. From the same starting line, the ratio of speeds is the ratio of distances.
$ lim (x→0) {sin 5x|x} = lim (x→0) {5 cos 5x|1} = 5 :: 확인부터 해요. 0을 넣으면 0분의 0. 미분하면 5 코사인 5x, 0을 넣어 5입니다. // Check first: zero over zero. Differentiate: five cosine five x, which is five.
$ lim (x→0) {x + 1|x + 2} = {1|2},    {1|1} = 1 ✗ :: 0분의 0이나 무한대분의 무한대가 아닐 때 쓰면 틀린 답이 나와요. 이건 그냥 넣어서 2분의 1입니다. 매번 꼭 확인하세요. // Use it when the form is wrong and you get nonsense. This one is simply one half by substitution. Check every time.
$ {f′g − fg′|g^2} ✗ :: 몫의 미분을 하는 것이 아니에요. 위 따로, 아래 따로. // This is not the quotient rule. Top alone, bottom alone.
$ lim (x→0) {1 − cos x|x^2} = lim {sin x|2x} = lim {cos x|2} = {1|2} :: 한 번 해도 0분의 0이면 또 하면 돼요. 두 번 만에 2분의 1. // Still zero over zero? Do it again. Twice here: one half.
$ lim (x→∞) {x^2|e^x} = lim {2x|e^x} = lim {2|e^x} = 0 :: 무한대분의 무한대에도 쓸 수 있어요. 지수함수가 어떤 다항식보다도 빨리 커진다는 것을 보여 주죠. // It works for infinity over infinity too, and shows that exponentials outrun every polynomial.
: AP 시험에서는 위의 극한이 0, 아래의 극한이 0이라고 각각 써야 점수를 받아요. 0분의 0이라고 등식으로 쓰지 마세요. // On the AP exam, state separately that the top and bottom limits are zero. Do not write "equals zero over zero".
: 0분의 0과 무한대분의 무한대일 때만, 위아래를 따로 미분. // Only for those two forms, and top and bottom separately.
# 0 × ∞ 꼴
: 0은 모든 것을 0으로 만들려 하고, 무한대는 모든 것을 크게 만들려 해요. 둘이 곱해지면 누가 이길까요? 싸움을 붙여 봐야 압니다. // Zero tries to make everything zero, and infinity tries to make everything huge. Multiply them, and who wins? We must make them compete.
$ x × {1|x} = 1,    x × {1|x^2} → ∞,    x^2 × {1|x} → 0 :: 0으로 가는 것과 무한대로 가는 것을 곱해도, 1일 수도, 무한대일 수도, 0일 수도 있어요. // Such products may give one, infinity or zero.
: 로피탈은 분수에만 쓸 수 있으니 먼저 분수로 바꿔야 합니다. // The rule needs a fraction, so make one.
$ x ln x = {ln x|1/x} :: x를 곱하는 것은 x분의 1로 나누는 것과 같죠. // Multiplying by x is dividing by one over x.
$ lim (x→0+) {ln x|1/x} = lim {1/x|−1/x^2} = lim (−x) = 0 :: 위는 마이너스 무한대, 아래는 무한대니 로피탈을 써요. 정리하면 빼기 x, 극한은 0입니다. x가 이겼네요. // Top to negative infinity, bottom to infinity, so apply it. It simplifies to negative x, limit zero. The x wins.
? x를 위에 두고 ln x를 아래로 내리면 어떻게 될까요? // What if we put the log below instead?
$ {x|1/ln x} ✗ :: 미분할수록 더 복잡해져요. 로그는 위에 두는 것이 좋습니다. 미분하면 간단해지는 쪽을 위에 두세요. // It gets messier. Keep the log on top: whatever becomes simpler when differentiated.
$ lim (x→0+) x^x:   ln y = x ln x → 0   →   y → e^0 = 1 :: x의 x제곱처럼 지수에 있으면 로그를 씌워요. 로그의 극한이 0이니, 원래 답은 0이 아니라 e의 0제곱인 1입니다. // For x to the x, take logs. The log goes to zero, so the answer is e to the zero, one, not zero.
$ {1|x} − {1|sin x} = {sin x − x|x sin x} :: 무한대 빼기 무한대는 통분해서 분수로 만들면 돼요. // For infinity minus infinity, use a common denominator.
$ 1^(∞),  0^0,  ∞^0 :: 이 세 꼴도 정해지지 않은 꼴이에요. 1을 끝없이 곱한다고 늘 1이 아니라는 것은 e에서 이미 보았죠. // These three are undecided forms too. We saw with e that one to the infinity need not be one.
: 곱은 분수로, 지수는 로그로 바꾼 뒤 로피탈. // Products into fractions, powers into logs, then apply the rule.
# 접선으로 어림하기
: 지구는 둥글지만 운동장에 서 있으면 평평해 보이죠. 곡선도 아주 가까이에서 보면 접선과 거의 같아요. // The Earth is round, but a playground looks flat. A curve, up close, is almost its tangent line.
$ f(x) ≈ f(a) + f′(a)(x − a) :: 출발한 높이에, 기울기 곱하기 간 거리를 더해요. 접선의 식을 그대로 쓴 것입니다. // Starting height plus slope times distance. It is just the tangent line.
$ √(4.1):   a = 4,   f(4) = 2 :: 루트 4.1을 계산기 없이 구해 볼까요? 가까이에 있는 쉬운 수 4를 고릅니다. // Root 4.1 without a calculator: choose the easy neighbour, four.
$ f′(x) = {1|2√(x)}   →   f′(4) = {1|4} :: 루트를 미분하고 4를 넣으면 기울기는 4분의 1. // The slope at four is one quarter.
$ 2 + {1|4} × 0.1 = 2.025 :: 0.1만큼 갔으니 2.025예요. 진짜 값은 2.0248. 놀랍도록 가깝죠. // We go 0.1 farther, so 2.025. The true value is 2.0248. Amazingly close.
? 어림값이 진짜보다 큰지 작은지는 어떻게 알까요? // How can you tell whether the estimate is too big or too small?
$ f″(x) < 0   →   접선이 위 || f″(x) < 0   →   tangent above :: 굽은 방향을 보면 돼요. 루트처럼 위로 볼록하면 접선이 곡선 위에 있으니 크게 나옵니다. 아래로 볼록하면 작게 나오고요. // Look at the bend. If it curves down, like a root, the tangent lies above, so the estimate is too big. If it curves up, too small.
$ √(9) ≈ 2 + {1|4} × 5 = 3.25 ✗ :: 멀리 가면 틀려요. 4에서 9까지 가면 3.25, 진짜는 3이죠. 운동장에서 평평하다고 지구가 평평한 것은 아닙니다. // Go far and it fails: nine gives 3.25 instead of three. A flat playground does not mean a flat Earth.
$ dy = f′(x) dx :: 작은 변화의 어림도 같은 이야기예요. 반지름을 0.1 잘못 쟀을 때 넓이가 얼마나 틀리는지도 이렇게 구합니다. // Estimating small changes is the same idea, such as how a small error in a radius affects an area.
: 가까이에서는 곡선이 접선, 출발 높이 더하기 기울기 곱하기 거리. // Up close the curve is its tangent: height plus slope times distance.`;
  W.ap3 = `
# 미분방정식
: 보통 방정식은 "x는 얼마?"를 묻고 답은 수예요. 미분방정식은 "이렇게 변하는 것은 무엇?"을 묻고, 답은 함수입니다. // An ordinary equation asks for a number. A differential equation asks what changes in this way, and the answer is a function.
$ y′ = 2x :: 기울기가 언제나 2x인 함수는 무엇일까요? // Which function always has slope two x?
$ y = x^2 + C :: x 제곱이죠. 그런데 위아래로 옮겨도 기울기는 그대로라 C가 붙어요. 답이 하나가 아니라 가족입니다. // X squared. But moving it up or down keeps the slopes, so there is a C. Not one answer but a family.
$ y(0) = 3   →   C = 3 :: 한 점을 지난다는 조건, 초기조건이 있으면 가족 중 하나로 정해져요. // An initial condition, one point on the curve, picks out one member.
? e의 3x제곱은 y 프라임은 3y의 해일까요? // Is e to the three x a solution of y prime equals three y?
$ y′ = 3e^(3x) = 3y ✓ :: 풀 줄 몰라도 확인은 할 수 있어요. 미분해서 넣어 보면 양쪽이 같으니 해입니다. // Even if you cannot solve it, you can check. Differentiate and substitute: both sides match.
$ y = e^(3x) + 1:   y′ = 3e^(3x),    3y = 3e^(3x) + 3 ✗ :: 1을 더하면 어떨까요? 왼쪽과 오른쪽이 3만큼 달라요. 그래서 여기서는 상수를 그냥 더하면 해가 아닙니다. // What if we add one? The sides differ by three. So here you cannot simply add a constant.
$ y = 5e^(3x) ✓ :: 곱하는 것은 괜찮아요. C가 어디에 붙는지는 방정식마다 다릅니다. // Multiplying is fine. Where the constant goes depends on the equation.
$ y″ = −y   →   y = sin x,  cos x :: 두 번 미분해서 부호만 바뀌는 것, 사인과 코사인이에요. 용수철과 그네의 움직임이 바로 이 방정식입니다. // What changes only its sign after two derivatives? Sine and cosine. Springs and swings obey this equation.
: 인구, 약의 농도, 온도. 세상일은 대개 값이 아니라 변하는 규칙으로 알려져 있어서 미분방정식이 필요해요. // Populations, medicines, temperatures: nature usually tells us how things change, not what they are. That is why we need these equations.
: 답은 함수, 미분해서 넣어 보면 맞는지 안다. // The answer is a function, and you can check it by substituting.
# 기울기장
: 바람 지도를 본 적 있나요? 곳곳에 작은 화살표가 있어서 나뭇잎이 어디로 날아갈지 알 수 있죠. 기울기장이 바로 미분방정식의 바람 지도예요. // Have you seen a wind map? Little arrows show where a leaf would drift. A slope field is the wind map of a differential equation.
$ y′ = x − y,  (3, 1):   3 − 1 = 2 :: 점 3 콤마 1에서 식에 넣으면 2. 그 자리에 기울기가 2인 짧은 선을 그려요. // At three comma one, the equation gives two. Draw a short line there with slope two.
: 이렇게 모든 점에 짧은 선을 그리면 흐름이 나타납니다. 방정식을 풀지 않아도요. // Do this at every point and a flow appears, without solving anything.
$ (1, 0):  1,    (0, 0):  0,    (0, 1):  −1 :: 다른 점도 해 볼까요. 1, 0, 빼기 1. 점 두 수를 모두 넣어야 한다는 것을 잊지 마세요. // Other points give one, zero and negative one. Use both coordinates.
? 해의 그래프는 어떻게 그릴까요? // How do you draw a solution?
: 주어진 점에서 출발해 짧은 선과 나란히 흘러가면 돼요. 선을 가로질러 가면 안 됩니다. 나뭇잎이 바람을 거스르지 않듯이요. // Start at the given point and flow along with the lines. Do not cut across them, just as a leaf does not fight the wind.
$ y′ = x :   ↕ 같은 기울기 || y′ = x :   ↕ same slopes :: 객관식 문제의 비결이에요. 식에 x만 있으면 세로로 늘어선 선들이 모두 나란해요. // A multiple-choice trick: if the equation has only x, the lines in each column are parallel.
$ y′ = y :   ↔ 같은 기울기 || y′ = y :   ↔ same slopes :: y만 있으면 가로로 늘어선 선들이 나란하고요. // If it has only y, each row is parallel.
$ x − y = 0   →   y = x :: 평평한 곳이 어디인지 보는 것도 좋아요. 이 식은 y는 x 위에서 모두 0입니다. // Also look for where it is flat. Here it is zero all along y equals x.
: 답으로 해를 그릴 때는 점을 지나는지, 양쪽 끝까지 이어지는지 확인하세요. // When you sketch a solution, pass through the point and continue both ways.
: 점마다 기울기를 그린 지도, 해는 그 흐름을 따라간다. // A map of slopes, and solutions follow the flow.
# 변수분리
: 빨래를 할 때 흰옷과 색깔 옷을 나누듯이, y는 y끼리, x는 x끼리 나누면 양쪽을 따로 적분할 수 있어요. // As you sort whites from colours, put the y's on one side and the x's on the other. Then integrate each.
$ {dy|dx} = {x|y}   →   y dy = x dx :: dy와 dx도 갈라서 각자의 편으로 보냅니다. // Send d y and d x to their own sides as well.
$ {y^2|2} = {x^2|2} + C :: 양쪽을 적분해요. C는 한쪽에만 있으면 됩니다. // Integrate both. One C is enough.
? C는 언제 붙여야 할까요? 마지막에 붙여도 될까요? // When do you add C? Can it wait until the end?
: 안 돼요. 적분한 바로 그 순간에 붙여야 합니다. 나중에 붙이면 식을 정리하면서 C의 모양이 바뀐 것을 놓쳐요. AP 시험에서 가장 많이 점수를 잃는 곳입니다. // No. Add it the moment you integrate. Later, you miss how rearranging changes it. This is where AP students lose the most points.
$ {dy|dx} = 2xy,  y(0) = 3   →   {1|y} dy = 2x dx :: 하나 더 풀어 봐요. y로 나누어 왼쪽으로 보냅니다. // Another. Divide by y to bring it left.
$ ln|y| = x^2 + C :: 적분하면 로그가 나와요. // Integrating gives a log.
$ x = 0,  y = 3   →   C = ln 3 :: 여기서 바로 초기조건을 넣으면 쉬워요. C는 ln 3. // Use the initial condition right away: C is the log of three.
$ y = e^(x^2 + ln 3) = 3e^(x^2) :: 로그를 풀면 3 곱하기 e의 x 제곱제곱. 더하던 C가 곱하는 3으로 바뀌었죠? 마지막에 더하기 C를 붙였다면 틀렸을 거예요. // Undo the log: three times e to the x squared. The added C became a multiplier of three. Adding C at the end would have been wrong.
$ {dy|dx} = x + y ✗ :: 더하기로 묶인 것은 나눌 수 없어요. 곱이나 나눗셈으로 되어 있을 때만 쓸 수 있습니다. // Sums cannot be separated. It works only for products and quotients.
: 모아서 적분하고, C는 바로 붙인다. // Sort, integrate, and add C at once.
# 지수적 증가와 감소
: 눈덩이는 클수록 눈이 더 많이 붙어 더 빨리 커져요. 지금 가진 양에 비례해서 변하는 것은 모두 같은 모양으로 자랍니다. // The bigger a snowball, the faster it grows. Everything that changes in proportion to its size grows in the same shape.
$ {dy|dt} = ky :: 변하는 빠르기가 양에 비례한다. 이 한 문장을 식으로 쓴 거예요. // The rate is proportional to the amount: that sentence, in symbols.
$ {1|y} dy = k dt   →   ln y = kt + C   →   y = Ae^(kt) :: 변수분리를 하면 지수함수가 나와요. A는 t가 0일 때의 양입니다. // Separate the variables and an exponential appears. A is the starting amount.
$ k > 0: ↗     k < 0: ↘ :: k가 양수면 늘고 음수면 줄어요. // Positive k grows, negative k decays.
$ 80 → 40 → 20 → 10 :: 반감기가 5년인 물질 80그램은 15년 뒤에? 15년이면 반감기가 세 번이니 40, 20, 10그램이에요. 공식 없이도 풀립니다. // Eighty grams with a five-year half-life, after fifteen years? Three halvings: ten grams. No formula needed.
? 반으로 두 번 줄면 다 없어지는 것이 아닐까요? // After two halvings, isn't it all gone?
: 아니에요. 처음의 반이 아니라 남은 것의 반이 없어지니까요. 같은 시간마다 같은 양이 아니라 같은 비율로 줄어듭니다. // No. Half of what remains disappears, not half of the original. Equal times bring equal ratios, not equal amounts.
$ {1|2} = e^(5k)   →   k = −{ln 2|5} ≈ −0.139 :: k가 필요하면 반감기를 넣고 로그를 씌워요. // If you need k, use the half-life and take logs.
$ 100 → 150 (3시간)   →   y = 100 × 1.5^(t/3) || 100 → 150 (3 h)   →   y = 100 × 1.5^(t/3) :: 세균이 3시간에 1.5배가 된다면 이렇게 써도 됩니다. 9시간 뒤면 1.5를 세 번 곱해요. // Bacteria growing 1.5 times in three hours can be written like this. After nine hours, multiply by 1.5 three times.
$ {dT|dt} = −k(T − 20) :: 뜨거운 코코아가 식는 것도 같은 식이에요. 비례하는 것이 온도가 아니라 방 온도와의 차이라는 것만 다릅니다. // Cooling cocoa follows the same law, except that what counts is the difference from room temperature.
: 빠르기가 양에 비례하면 A e의 k t제곱, 같은 시간마다 같은 배수. // Rate proportional to amount: A e to the k t, equal factors in equal times.
# 오일러 방법
: 안개 낀 산에서 발밑의 기울기만 느낄 수 있어요. 한 걸음 걷고, 다시 기울기를 느끼고, 또 한 걸음. 오일러 방법이 바로 이거예요. // In fog on a mountain you feel only the slope underfoot. Take a step, feel again, step again. That is Euler's method.
$ 새 y = 지금 y + 기울기 × h || new y = old y + slope × h :: h는 한 걸음의 폭이에요. 접선으로 어림하기를 되풀이하는 것입니다. // H is the step size. It repeats the tangent line estimate.
$ y′ = 2x,  y(1) = 4,  h = 0.1 :: 1에서 높이 4. 기울기는 2 곱하기 1로 2예요. // At one the height is four. The slope is two.
$ y(1.1) ≈ 4 + 2 × 0.1 = 4.2 :: 한 걸음 가면 4.2. // One step: 4.2.
? 두 번째 걸음에서도 기울기 2를 그대로 쓸까요? // On the second step, do we keep slope two?
$ 2 × 1.1 = 2.2   →   y(1.2) ≈ 4.2 + 0.22 = 4.42 :: 아니에요. 새 자리에서 기울기를 다시 재야 합니다. 2.2로 바뀌었죠. // No. Measure again at the new place: 2.2.
$ y = x^2 + 3   →   y(1.2) = 4.44 :: 진짜 답은 4.44예요. 조금 작게 나왔네요. // The true value is 4.44. We came out a little low.
: 왜 작을까요? 이 곡선은 점점 가팔라지는데, 우리는 걸음마다 시작할 때의 기울기로만 걸었기 때문이에요. 아래로 볼록하면 늘 작게 나옵니다. // Why low? The curve keeps getting steeper, but we used the slope from the start of each step. For a curve that bends up, the estimate is low.
: 걸음을 작게 할수록 정확해지지만 걸음 수가 늘어나죠. 컴퓨터가 잘하는 일이에요. 우주선의 길도 이런 식으로 계산합니다. // Smaller steps are more accurate but take more of them, which computers do well. Spacecraft paths are computed this way.
$ x | y | y′ | y′ × h :: 시험에서는 표를 만드세요. x, y, 기울기, 더할 양을 한 줄씩 쓰면 실수가 없습니다. // On an exam, make a table with x, y, slope and change on each row.
: 기울기를 재고, 한 걸음, 다시 재고, 또 한 걸음. // Measure, step, measure again, step.
# 로지스틱 모형 (BC)
: 연못에 물고기를 풀면 처음에는 쑥쑥 늘어요. 하지만 먹이가 정해져 있으니 끝없이 늘 수는 없죠. 언젠가 멈추는 성장이 로지스틱입니다. // Put fish in a pond and they multiply quickly. But food is limited, so it cannot go on forever. Growth that levels off is logistic.
$ {dy|dt} = ky(1 − {y|M}) :: 지수 성장에 브레이크를 하나 단 식이에요. M은 연못이 먹여 살릴 수 있는 최대 수입니다. // Exponential growth with a brake. M is the most the pond can support.
$ y ≈ 0:   1 − {y|M} ≈ 1 :: y가 작으면 괄호가 거의 1이라 브레이크가 풀린 셈, 지수처럼 자라요. // When y is small the bracket is nearly one: no brake, exponential growth.
$ y → M:   1 − {y|M} → 0 :: M에 가까워지면 괄호가 0이 되어 멈춥니다. // Near M the bracket goes to zero, and growth stops.
$ y′ = 0.3y(1 − {y|500})   →   y → 500 :: 그래서 시간이 끝없이 흐르면 y는 500으로 가요. 풀지 않아도 식에서 바로 읽을 수 있죠. // So as time goes on, y approaches five hundred. You can read it straight from the equation.
? 가장 빨리 늘어나는 때는 언제일까요? // When is it growing fastest?
$ y = {M|2} = 250 :: 정확히 절반일 때예요. y와 1 빼기 M분의 y의 곱은 y에 대한 이차함수인데, 0과 M 사이의 한가운데가 꼭짓점이거든요. // Exactly at half. The right side is a quadratic in y with zeros at zero and M, so its peak is midway.
: 그래프는 S자 모양이에요. 절반까지는 점점 빨라지고, 그다음부터는 점점 느려집니다. 절반이 변곡점이죠. // The graph is an S: speeding up until half, then slowing down. Half is the inflection point.
$ y′ = 0.3y − 0.0006y^2 = 0.3y(1 − {y|500}) :: 이렇게 풀어져 있으면 0.3y로 묶어 M을 찾으세요. 괄호 안이 1에서 시작해야 합니다. // If it is expanded, factor out 0.3 y to find M. The bracket must begin with one.
$ y(0) = 800   →   y ↘ 500 :: 처음부터 500보다 많으면 어떨까요? 괄호가 음수라 줄어들어서 역시 500으로 갑니다. // Start above five hundred? The bracket is negative, so it falls to five hundred anyway.
: 소문, 유행, 전염병도 이 모양이에요. 처음엔 지수처럼, 절반에서 가장 빠르고, 한계 M에서 멈춘다. // Rumours, trends and epidemics look like this: exponential at first, fastest at half, and level at M.`;
  W.ap4 = `
# 함수의 평균값
: 하루의 평균 기온은 어떻게 구할까요? 온도계는 쉬지 않고 변하니 더할 수가 끝없이 많아요. 그래서 적분이 필요합니다. // How do you average a day's temperature? It never stops changing, so there are endlessly many values. We need an integral.
: 모래를 울퉁불퉁하게 쌓은 상자를 떠올려 봐요. 흔들어서 평평하게 만들면 모래의 양은 그대로고 높이만 고르게 됩니다. 그 높이가 평균값이에요. // Picture a box with bumpy sand. Shake it flat: the amount is the same, and the height is even. That height is the average value.
$ 평균값 = {1|b − a} ∫[a, b] f(x) dx || average = {1|b − a} ∫[a, b] f(x) dx :: 모래의 양은 넓이, 상자의 너비는 b 빼기 a. 넓이를 너비로 나누면 평균 높이죠. // The sand is the area, and the box is b minus a wide. Area over width gives the average height.
$ f(x) = 3x^2,  [0, 2]:   ∫[0, 2] 3x^2 dx = 8 :: 3x 제곱을 0부터 2까지 적분하면 8. // Three x squared from zero to two gives eight.
$ {8|2} = 4 :: 너비 2로 나누면 평균값은 4예요. // Divide by the width, two: four.
? 양 끝의 값 0과 12를 평균 내면 6인데, 왜 다를까요? // The ends are zero and twelve, averaging six. Why the difference?
: 곡선이 오래 낮게 있다가 끝에서 갑자기 올라가기 때문이에요. 양 끝만 보면 중간을 모두 무시하게 됩니다. // Because the curve stays low for long and jumps only at the end. Using only the ends ignores everything between.
$ {f(b) − f(a)|b − a} :: 평균변화율과도 헷갈리지 마세요. 이것은 기울기의 평균이고, 우리가 구한 것은 높이의 평균입니다. // Do not mix it up with the average rate of change. That averages slopes; ours averages heights.
$ v 의 평균값 = {1|b − a} ∫[a, b] v(t) dt = {위치의 변화|시간} || average of v = {1|b − a} ∫[a, b] v(t) dt = {change in position|time} :: 속도에 쓰면 우리가 아는 평균 속도가 돼요. 간 거리를 시간으로 나눈 것이죠. // For velocity it becomes the familiar average velocity: change in position over time.
: 넓이 나누기 너비, 고르게 편 높이. // Area over width: the levelled height.
# 적분의 평균값 정리
: 아침 10도에서 낮 20도로 올랐고 평균이 15도였다면, 정확히 15도인 순간이 꼭 있었겠죠? 기온은 뛰어넘지 않으니까요. // Rising from ten to twenty degrees with an average of fifteen, there must have been a moment at exactly fifteen. Temperature does not jump.
$ f(c) = {1|b − a} ∫[a, b] f(x) dx :: 연속인 함수는 평균값과 똑같은 높이를 가지는 곳 c가 구간 안에 적어도 하나 있어요. // A continuous function reaches its average height at some c in the interval.
: 까닭은 이래요. 평균은 가장 낮은 값과 가장 높은 값 사이에 있죠. 이어진 그래프가 낮은 곳에서 높은 곳으로 가려면 그 사이의 모든 높이를 지나야 합니다. // The average lies between the lowest and highest values, and an unbroken graph passes through every height between them.
$ f(x) = 2x,  [1, 5]:   {1|4}(25 − 1) = 6 :: 2x의 1부터 5까지 평균값은 24 나누기 4, 6이에요. // For two x from one to five, the average is twenty-four over four, six.
$ 2c = 6   →   c = 3 :: 높이가 6인 곳은 x가 3일 때. 구간 안에 있으니 맞습니다. // The height is six at three, inside the interval.
? 답으로 6을 쓰면 왜 틀릴까요? // Why is answering six wrong?
: 6은 높이고, c는 자리예요. 어디에서 그 높이가 되는지를 물은 겁니다. // Six is the height; c is the place. The question asks where.
$ f(x) = x^2,  [−1, 2]:   {1|3} × 3 = 1   →   c = ±1 :: c가 두 개일 수도 있어요. x 제곱은 1과 빼기 1에서 모두 1이고, 둘 다 구간 안입니다. 끝점이어도 괜찮아요. // There can be two. X squared equals one at one and at negative one, and both are in the interval.
: 끊어진 함수라면 이 정리를 쓸 수 없어요. 답에는 "f가 연속이므로"라고 꼭 적으세요. // For a broken function it fails. Always write "since f is continuous".
$ f(c) × (b − a) = ∫[a, b] f(x) dx :: 곱의 모양으로 보면, 높이가 f(c)인 직사각형의 넓이가 곡선 아래 넓이와 같다는 뜻이에요. // As a product, a rectangle of height f of c has the same area as the region under the curve.
: 연속이면 평균 높이를 꼭 한 번은 지난다. // Continuous means it reaches its average at least once.
# 원판 방법
: 도자기 물레 위에서 돌아가는 꽃병을 얇게 썰면 한 장 한 장이 모두 동그란 원이에요. 그 원들을 모으면 부피가 됩니다. // Slice a vase spun on a potter's wheel and every piece is a circle. Gather the circles and you have the volume.
$ A = πr^2 :: 썬 한 장의 넓이는 파이 r 제곱. 두께는 아주 얇은 dx예요. // Each slice has area pi r squared and thickness d x.
$ V = π ∫[a, b] r^2 dx :: 모두 더하면 이 공식이 됩니다. // Add them all and there is the formula.
? 곡선을 x축 둘레로 돌리면 r은 무엇일까요? // Spinning about the x-axis, what is r?
$ r = f(x) :: 축에서 곡선까지의 거리, 바로 함수의 높이예요. // The distance from the axis to the curve: the height of the function.
$ y = x,  0 ≤ x ≤ 3:   π ∫[0, 3] x^2 dx = π × 9 = 9π :: y는 x를 0부터 3까지 돌리면 원뿔이 되고 부피는 9파이예요. // Spin y equals x from zero to three: a cone with volume nine pi.
$ {1|3}π × 3^2 × 3 = 9π ✓ :: 원뿔의 공식으로도 9파이. 그 3분의 1이 어디서 왔는지 이제 보이죠? x 제곱을 적분한 거예요. // The cone formula agrees. Now you see where its one third comes from: integrating x squared.
$ π (∫ f dx)^2 ✗ :: 적분한 다음 제곱하면 안 돼요. 한 장의 넓이를 만들려면 먼저 제곱하고 적분합니다. // Do not integrate and then square. Square first to make the area of each slice.
$ y = √(x),  0 ≤ x ≤ 4:   π ∫[0, 4] x dx = 8π :: 루트 x를 돌리면 제곱해서 루트가 사라지니 계산이 쉬워요. 8파이입니다. // With root x, squaring removes the root: eight pi.
$ y = x^2,  y축:   V = π ∫[0, 4] y dy = 8π || y = x^2,  y-axis:   V = π ∫[0, 4] y dy = 8π :: y축 둘레로 돌리면 옆으로 썰어야 하니 y로 적분해요. 반지름 x의 제곱을 y로 바꿔 씁니다. // About the y-axis, slice the other way and integrate by y, writing the radius x in terms of y.
: 돌리면 단면이 원, 파이 r 제곱을 모은다. // Spinning makes circles; gather pi r squared.
# 구멍 난 원판
: 두루마리 휴지를 썰면 가운데가 뚫린 고리가 나와요. 큰 원의 넓이에서 작은 원의 넓이를 빼면 고리의 넓이죠. // Slice a toilet roll and you get rings. Take the small circle from the big one.
$ πR^2 − πr^2 = π(R^2 − r^2) :: 바깥 반지름 큰 R의 제곱에서 안쪽 반지름 작은 r의 제곱을 뺍니다. // Outer radius squared minus inner radius squared.
? R 빼기 r을 한 다음 제곱하면 안 될까요? // Can we subtract first and then square?
$ 2^2 − 1^2 = 3,    (2 − 1)^2 = 1 ✗ :: 3과 1, 완전히 달라요. 각각 제곱한 다음 빼야 합니다. AP에서 가장 많이 나오는 실수예요. // Three against one. Square each, then subtract. This is the classic AP mistake.
$ y = 2,  y = 1,  0 ≤ x ≤ 3:   π ∫[0, 3] (4 − 1) dx = 9π :: 높이 1과 2 사이의 띠를 x축 둘레로 돌리면, 3 곱하기 3으로 9파이. // A strip between heights one and two, spun about the x-axis: nine pi.
$ y = x,  y = x^2:   π ∫[0, 1] (x^2 − x^4) dx = π({1|3} − {1|5}) = {2π|15} :: x와 x 제곱 사이라면 0과 1에서 만나고, 축에서 먼 쪽이 x예요. 제곱하면 x 제곱과 x의 네제곱, 답은 15분의 2파이입니다. // Between x and x squared, they meet at zero and one, and x is farther from the axis. The result is two pi over fifteen.
: 언제나 회전축에서 재세요. 먼 곡선까지가 큰 R, 가까운 곡선까지가 작은 r입니다. // Always measure from the axis of rotation: to the farther curve is big R, to the nearer is small r.
$ y = −1 둘레:   R = x + 1,   r = x^2 + 1 || about y = −1:   R = x + 1,   r = x^2 + 1 :: 축이 y는 빼기 1로 내려가면 거리가 1씩 늘어나요. // If the axis drops to y equals negative one, each distance grows by one.
$ y = 2 둘레:   R = 2 − x^2,   r = 2 − x || about y = 2:   R = 2 − x^2,   r = 2 − x :: 축이 위에 있으면 축에서 곡선을 빼요. 이때는 아래에 있는 x 제곱이 더 멀어서 큰 R이 됩니다. // If the axis is above, subtract the curve from it. Now the lower curve is farther, so it gives big R.
: 먼 반지름의 제곱 빼기 가까운 반지름의 제곱. // Far radius squared minus near radius squared.
# 단면을 아는 입체
: 돌리지 않고 만든 입체도 있어요. 바닥 모양이 정해져 있고, 그 위에 정사각형이나 삼각형 카드를 촘촘히 세운 모습을 상상해 보세요. // Some solids are not spun. Imagine a flat base with square or triangular cards standing close together on it.
$ V = ∫[a, b] A(x) dx :: 카드 한 장의 넓이를 구해서 모두 더하면 부피예요. 원판 방법도 사실 카드가 원인 경우였죠. // Find each card's area and add them all. The disc method was just the case of round cards.
$ y = √(x),  0 ≤ x ≤ 4 :: 바닥이 루트 x와 x축 사이라고 해 봐요. x에서 자르면 바닥의 폭은 루트 x입니다. // Let the base lie between root x and the x-axis. At x, its width is root x.
$ A = (√(x))^2 = x   →   V = ∫[0, 4] x dx = 8 :: 카드가 정사각형이면 한 변이 루트 x니 넓이는 x. 적분하면 8이에요. // Square cards have side root x and area x. The volume is eight.
? 여기에 파이를 곱해야 할까요? // Do we need a pi?
: 아니에요. 돌리지 않았으니 원이 없습니다. 파이는 카드가 원이나 반원일 때만 나와요. // No. Nothing was spun, so no circles. Pi appears only when the cards are round.
$ A = {1|2}π({s|2})^2 = {π|8}s^2 :: 반원 카드라면 폭 s가 지름이에요. 반지름은 그 절반이라 8분의 파이가 나옵니다. 폭을 반지름으로 쓰는 실수를 조심하세요. // For half circles, the width s is the diameter. Halve it for the radius, giving pi over eight. Do not use the width as the radius.
$ A = {√(3)|4}s^2 :: 정삼각형이면 4분의 루트 3을 곱해요. // For equilateral triangles, root three over four.
$ s = 위 − 아래 || s = top − bottom :: 바닥이 두 곡선 사이라면 한 변은 위 빼기 아래입니다. 이것을 먼저 식으로 쓰고, 그다음 넓이로 바꾸세요. // If the base lies between two curves, the side is top minus bottom. Write that first, then turn it into an area.
$ y축에 수직   →   dy || ⊥ y-axis   →   dy :: "y축에 수직인 단면"이라고 하면 옆으로 자른 거예요. 폭을 y로 나타내고 y로 적분합니다. // "Perpendicular to the y-axis" means slicing the other way. Write the width in terms of y and integrate by y.
: 단면의 한 변을 바닥에서 읽고, 넓이로 바꾸어 적분한다. // Read the side from the base, turn it into an area, integrate.`;
  W.ap5 = `
# 부분분수
: 분수를 더할 때 통분해서 하나로 만들었죠. 부분분수는 그 영화를 거꾸로 돌리는 거예요. 하나로 뭉친 분수를 다시 두 개로 나눕니다. // To add fractions you combine them. Partial fractions play that film backwards: one fraction becomes two again.
$ {1|x − 1} + {2|x + 3} = {(x + 3) + 2(x − 1)|(x − 1)(x + 3)} = {3x + 1|(x − 1)(x + 3)} :: 먼저 앞으로 돌려 봐요. 둘을 합치면 이렇게 뭉쳐집니다. // First, forwards: the two combine into this.
? 왜 굳이 다시 나눌까요? // Why split it again?
: 뭉친 것은 적분할 수 없지만, 나뉜 것은 하나하나 로그로 바로 적분되거든요. // The combined one is hard to integrate, but each piece is just a log.
$ {1|x(x + 1)} = {A|x} + {B|x + 1} :: 거꾸로 할 때는 분모의 인수마다 분수를 하나씩 만들고, 모르는 수 A와 B를 올려요. // Backwards: one fraction for each factor, with unknown A and B on top.
$ 1 = A(x + 1) + Bx :: 분모를 모두 곱해 없애면 이런 항등식이 됩니다. // Multiply out the denominators and you have an identity.
$ x = 0:  A = 1,     x = −1:  B = −1 :: 모든 x에서 참이니 편한 수를 넣어요. 0을 넣으면 A는 1, 빼기 1을 넣으면 B는 빼기 1. // It holds for all x, so pick handy values: zero gives A, one; negative one gives B, negative one.
$ {1|x(x + 1)} = {1|x} − {1|x + 1} :: 수열의 합에서 가운데가 지워지던 그 식이죠. // The same split that made sums collapse.
$ {1|2} − {1|3} = {1|6} ✓ :: x에 2를 넣어 확인하면 6분의 1. 맞습니다. // Check with two: one sixth. It works.
$ {x^2 + 1|x^2 − 1} = 1 + {2|(x − 1)(x + 1)} :: 분자의 차수가 분모와 같거나 크면 먼저 나눗셈을 해야 해요. 가분수를 대분수로 바꾸는 것과 같습니다. // If the top's degree is not smaller, divide first, like turning an improper fraction into a mixed number.
$ x^2 + 5x + 6 = (x + 2)(x + 3) :: 분모가 풀어져 있으면 인수분해부터. AP에서는 겹치지 않는 일차식 인수만 나와요. // If the bottom is expanded, factor first. AP uses only different linear factors.
: 통분을 거꾸로, 인수마다 분수 하나씩. // Undo the common denominator: one fraction per factor.
# 가리기 방법
: 연립방정식을 풀지 않고 A와 B를 몇 초 만에 찾는 비법이에요. 손가락 하나만 있으면 됩니다. // Here is a trick for finding A and B in seconds. All you need is a finger.
$ {7x − 1|(x − 1)(x + 1)} = {A|x − 1} + {B|x + 1} :: 이 식에서 A를 구해 볼게요. // Let's find A here.
$ x = 1:   {7 − 1|1 + 1} = {6|2} = 3 = A :: A 밑에 있는 x 빼기 1을 손가락으로 가려요. 그리고 그것을 0으로 만드는 1을 나머지에 넣으면 3. 끝이에요. // Cover the x minus one beneath A. Then put the number that makes it zero, one, into the rest: three. Done.
$ x = −1:   {−7 − 1|−1 − 1} = {−8|−2} = 4 = B :: B도 똑같이. x 더하기 1을 가리고 빼기 1을 넣으면 4입니다. // Same for B: cover x plus one, put in negative one: four.
? 왜 가리기만 했는데 답이 나올까요? // Why does covering work?
$ {7x − 1|x + 1} = A + {B(x − 1)|x + 1} :: 양쪽에 x 빼기 1을 곱한 거예요. 그러면 A는 혼자 남고 B에는 x 빼기 1이 붙죠. // We really multiplied both sides by x minus one. That frees A and attaches x minus one to B.
$ x = 1   →   A + 0 :: 여기에 1을 넣으면 B가 0이 되어 사라지고 A만 남습니다. // Put in one and B vanishes, leaving A.
: 부호를 조심하세요. x 더하기 1을 0으로 만드는 수는 1이 아니라 빼기 1이에요. // Watch the sign: x plus one is zero at negative one, not at one.
$ 7x − 1 = 3(x + 1) + 4(x − 1) ✓ :: 확인은 다시 합쳐 보면 돼요. 3x 더하기 4x는 7x, 3 빼기 4는 빼기 1. 맞습니다. // Check by combining: seven x minus one. Correct.
$ {5|(2x − 1)(x + 2)}:   x = {1|2}   →   A = {5|5/2} = 2 :: 2x 빼기 1이면 2분의 1을 넣어요. 방법은 같습니다. // For two x minus one, put in one half. The same method.
: 가린 인수를 0으로 만드는 수를 남은 식에 넣는다. // Cover a factor and put its zero into what is left.
# 부분분수로 적분하기
: 이제 나눈 조각들을 적분해요. 통나무를 쪼개면 불이 잘 붙듯이, 쪼개고 나면 쉽습니다. // Now integrate the pieces. Split logs burn easily, and split fractions integrate easily.
$ ∫ {A|x − a} dx = A ln|x − a| + C :: 조각마다 로그가 하나씩 나와요. 분모의 x 앞이 1이면 그대로입니다. // Each piece gives one log.
$ ∫ {1|x(x + 1)} dx = ∫ ({1|x} − {1|x + 1}) dx :: 아까 나눈 식을 적분해 볼까요. // Take the split from before.
$ = ln|x| − ln|x + 1| + C = ln|{x|x + 1}| + C :: 로그의 뺄셈은 나눗셈으로 합칠 수 있죠. // A difference of logs becomes the log of a quotient.
? ln x 곱하기 x 더하기 1이라고 하면 왜 틀릴까요? // Why isn't it just the log of x times x plus one?
$ (ln[x(x + 1)])′ = {2x + 1|x(x + 1)} ✗ :: 미분해 보면 분자가 1이 아니라 2x 더하기 1이 돼요. 분모가 통째로 있다고 바로 로그를 씌우면 안 됩니다. 분자가 분모의 미분일 때만 가능해요. // Differentiate it and the top is two x plus one, not one. You may take a log of the whole bottom only when the top is its derivative.
$ ∫ {1|2x − 1} dx = {1|2} ln|2x − 1| + C :: x 앞에 2가 있으면 2로 나누는 것을 잊지 마세요. // With two x inside, remember to divide by two.
$ ∫[2, 3] {2|(x − 1)(x + 1)} dx = [ln {x − 1|x + 1}]⟨2, 3⟩ = ln {2|4} − ln {1|3} = ln {3|2} :: 정적분은 로그를 합친 다음 넣으면 편해요. 답은 ln 2분의 3입니다. // For definite integrals, combine logs before substituting: the log of three halves.
$ {dy|dt} = ky(1 − {y|M}) :: 로지스틱 방정식을 풀 때도 바로 이 방법을 써요. y와 1 빼기 M분의 y를 나누어 적분하면 S자 곡선이 나옵니다. // This is also how the logistic equation is solved, giving its S-shaped curve.
: 구간 안에 분모가 0이 되는 곳이 없는지도 확인하세요. 있으면 다음에 배울 이상적분이 됩니다. // Check that the bottom is never zero in the interval. If it is, you have an improper integral, coming next.
: 조각내면 모두 로그, 마지막에 합친다. // Split, get logs, combine.
# 이상적분
: 끝없이 긴 땅의 넓이가 유한할 수 있을까요? 이상하게 들리지만 가능해요. 폭이 아주 빨리 좁아지면 됩니다. // Can an endlessly long strip of land have a finite area? Strange, but yes, if it narrows fast enough.
$ ∫[1, ∞] {1|x^3} dx :: 무한대까지의 적분이에요. 하지만 무한대는 수가 아니라서 넣을 수가 없죠. // An integral up to infinity. But infinity is not a number, so we cannot substitute it.
$ = lim (t→∞) ∫[1, t] {1|x^3} dx :: 그래서 t까지만 적분하고, t를 끝없이 보내요. // So integrate up to t, then let t run away.
$ ∫[1, t] x^(−3) dx = [−{1|2x^2}]⟨1, t⟩ = {1|2} − {1|2t^2} :: 평범한 적분을 하면 2분의 1 빼기 2t 제곱분의 1. // An ordinary integral gives one half minus one over two t squared.
$ t → ∞:   {1|2} :: t가 커지면 뒤가 사라져 2분의 1. 유한한 값이니 수렴한다고 합니다. // As t grows the second part vanishes: one half. Finite, so it converges.
? x분의 1도 0으로 줄어드니 넓이가 유한할까요? // One over x also shrinks to zero. Is its area finite?
$ ∫[1, t] {1|x} dx = ln t   →   ∞ :: 아니에요. ln t는 아주 느리지만 끝없이 커져요. 발산합니다. 0으로 가는 것만으로는 부족하고, 충분히 빨리 가야 해요. // No. The log grows slowly but forever. It diverges. Going to zero is not enough; it must go fast enough.
$ ∫[0, ∞] e^(−x) dx = lim (t→∞) (1 − e^(−t)) = 1 :: 지수함수는 아주 빨리 줄어드니 넓이가 딱 1이에요. // Exponentials shrink so fast that this area is exactly one.
$ ∫[−∞, ∞] f = ∫[−∞, 0] f + ∫[0, ∞] f :: 양쪽 모두 끝이 없으면 가운데에서 나눠 따로 구해요. 하나라도 발산하면 전체가 발산입니다. // If both ends are infinite, split in the middle. If either diverges, the whole does.
: AP 채점에서는 극한 기호를 끝까지 쓰는 것이 중요해요. 무한대를 숫자처럼 넣으면 감점입니다. // On the AP exam, keep writing the limit. Substituting infinity like a number costs points.
: 무한대 대신 t, 마지막에 극한, 유한하면 수렴. // Use t for infinity, take the limit, and finite means it converges.
# p 로 판단하기
: 매번 적분하지 않고 지수만 보고 수렴인지 발산인지 알 수 있다면 편하겠죠? 그 경계선이 바로 1이에요. // Wouldn't it be handy to decide from the exponent alone? The dividing line is one.
$ ∫[1, ∞] {1|x^p} dx :: x의 p제곱분의 1. p가 클수록 빨리 줄어듭니다. // One over x to the p. The larger p, the faster it shrinks.
$ ∫[1, t] x^(−p) dx = {t^(1−p) − 1|1 − p} :: 적분하면 t의 1 빼기 p제곱이 나와요. 이것이 0으로 가는지가 전부입니다. // Integrating gives t to the one minus p. Everything depends on whether that goes to zero.
$ p > 1:   t^(1−p) → 0   →   {1|p − 1} :: p가 1보다 크면 지수가 음수라 0으로 사라지고, 값은 p 빼기 1분의 1. // If p is above one, the exponent is negative and it vanishes, leaving one over p minus one.
$ p ≤ 1   →   ∞ :: 1이거나 작으면 끝없이 커져요. p가 딱 1이면 로그라서 역시 발산합니다. // At one or below, it grows forever. At exactly one it is a log, which also diverges.
? 루트 x분의 1은 어떨까요? // What about one over root x?
$ {1|√(x)} = {1|x^(1/2)},   p = {1|2} < 1   →   발산 || {1|√(x)} = {1|x^(1/2)},   p = {1|2} < 1   →   diverges :: p가 2분의 1이라 1보다 작으니 발산이에요. // P is one half, below one, so it diverges.
$ ∫[1, ∞] {1|x^3} dx = {1|3 − 1} = {1|2} ✓ :: 앞에서 구한 것도 공식으로 바로 2분의 1. // Our earlier example: one half at once.
$ ∫[0, 1] {1|x^p} dx:   p < 1 수렴 || ∫[0, 1] {1|x^p} dx:   p < 1 converges :: 그런데 0 근처에서는 규칙이 반대예요. 0에서 1까지는 p가 1보다 작아야 수렴합니다. // But near zero the rule reverses: from zero to one, p must be below one.
: 멀리 갈 때는 빨리 줄어야 좋고, 0 근처에서는 천천히 치솟아야 좋으니까요. 두 규칙을 섞지 않도록 어디가 문제인지 먼저 보세요. // Far away it should shrink fast; near zero it should blow up slowly. See where the trouble is before choosing a rule.
$ {1|x^2 + 1} < {1|x^2} :: 복잡한 함수는 이런 간단한 것과 비교하면 돼요. 수렴하는 것보다 작으면 역시 수렴합니다. // Compare a complicated function with these. Smaller than a convergent one means it converges too.
: 멀리 갈 때는 p가 1보다 커야, 0 근처에서는 1보다 작아야 수렴. // Far away, p above one; near zero, p below one.
# 끝에서 치솟는 함수
: 이번에는 구간은 짧은데 함수가 끝에서 하늘로 치솟아요. 높이가 끝없는 탑의 넓이가 유한할 수 있을까요? // Now the interval is short but the function shoots up at the end. Can an endlessly tall tower have finite area?
$ ∫[0, 1] {1|√(x)} dx :: 0에서 분모가 0이 되니 값이 없어요. 겉보기에는 평범한 적분이라 놓치기 쉽습니다. // At zero the bottom is zero. It looks like an ordinary integral, so this is easy to miss.
$ = lim (t→0+) ∫[t, 1] x^(−1/2) dx = lim (t→0+) [2√(x)]⟨t, 1⟩ :: 0 대신 t에서 시작하고, t를 오른쪽에서 0으로 보내요. // Start at t instead, then let t go to zero from the right.
$ = lim (t→0+) (2 − 2√(t)) = 2 :: 뒤가 사라져서 2. 끝없이 높은 탑인데 넓이는 2뿐이에요. 아주 빨리 가늘어지기 때문이죠. // The second part vanishes: two. An endless tower with area only two, because it gets thin so quickly.
? 빼기 1부터 1까지 x 제곱분의 1을 적분하면 빼기 2가 나와요. 맞을까요? // Integrating one over x squared from negative one to one seems to give negative two. Is it right?
$ [−{1|x}]⟨−1, 1⟩ = −1 − 1 = −2 ✗ :: 언제나 양수인 함수의 넓이가 음수라니, 이상하죠! 가운데 0에서 치솟는데 그냥 지나친 거예요. // A positive function with negative area? Impossible! It blows up at zero in the middle, and we walked right past it.
$ ∫[−1, 0] {1|x^2} dx + ∫[0, 1] {1|x^2} dx   →   ∞ :: 0에서 둘로 나누어 각각 극한을 구해야 해요. 그러면 발산한다는 것을 알 수 있습니다. // Split at zero and take limits on each side. Then we see that it diverges.
$ ∫[0, 4] {1|√(4 − x)} dx = lim (t→4−) ∫[0, t] … = 4 :: 치솟는 곳이 오른쪽 끝일 수도 있어요. 그때는 왼쪽에서 다가갑니다. // The trouble may be at the right end. Then approach from the left.
: 그래서 적분을 보면 계산하기 전에 분모가 0이 되는 곳이 구간 안에 있는지 먼저 찾으세요. // So before integrating, look for places in the interval where the bottom is zero.
$ ln x   (x → 0) :: 로그도 0에서 아래로 끝없이 떨어지니 같은 방법을 씁니다. // The log also plunges at zero, so treat it the same way.
: 치솟는 곳을 먼저 찾아 나누고, 극한으로 다가간다. // Find where it blows up, split there, and approach with limits.`;
  W.ap6 = `
# 매개변수
: 개미가 종이 위를 기어가요. 지나간 길만 보면 어디를 갔는지는 알지만 언제 있었는지는 모르죠. 시간 t를 함께 적으면 길과 시간을 모두 알 수 있습니다. // An ant crawls on paper. Its trail shows where it went, not when. Add time t and you know both.
$ x = t − 1,   y = t^2 :: x와 y를 각각 시간의 함수로 적어요. t는 답에 보이지 않지만 뒤에서 둘을 움직이는 손입니다. // X and y are each functions of time. T is the hidden hand moving both.
$ t = 3:   (2, 9) :: t가 3이면 x는 2, y는 9. 그 순간의 자리예요. // At time three the position is two comma nine.
$ t = 0: (−1, 0),   t = 1: (0, 1),   t = 2: (1, 4) :: 차례로 찍어 이으면 길이 나타나요. t가 커지는 쪽으로 화살표도 그려 줍니다. // Plot them in order to see the path, with arrows showing increasing t.
? 이 길은 어떤 곡선일까요? // What curve is this path?
$ t = x + 1   →   y = (x + 1)^2 :: t를 없애 보면 알 수 있어요. 포물선이네요. // Remove t to find out: a parabola.
$ x = cos t,   y = sin t   →   x^2 + y^2 = 1 :: 코사인과 사인이면 원을 그려요. t는 돌아간 각이 됩니다. // Cosine and sine draw a circle, with t as the angle.
$ x = cos 2t,   y = sin 2t :: 2t로 바꾸면 길은 똑같은 원인데 두 배 빨리 돌아요. 길이 같아도 움직임은 다를 수 있습니다. // With two t, the same circle at double speed. Same path, different motion.
$ x = t^2,   y = t^4   →   y = x^2,  x ≥ 0 :: t를 없앨 때는 범위를 조심하세요. x가 t 제곱이라 음수가 될 수 없으니 포물선의 오른쪽 절반만 지나갑니다. // Mind the range when removing t. Here x is never negative, so only the right half is traced.
: 이렇게 하면 원처럼 함수가 아닌 곡선도 마음대로 나타낼 수 있어요. // This way we can describe curves, like circles, that are not functions.
: x와 y를 모두 t로, 길과 시간을 함께 적는다. // Both in terms of t: path and time together.
# 곡선의 기울기
: 비행기가 1초에 앞으로 100미터, 위로 20미터 가면 올라가는 기울기는 100분의 20이에요. 위로 가는 빠르기를 앞으로 가는 빠르기로 나눈 것이죠. // A plane goes 100 metres forward and 20 up each second. Its slope is twenty over a hundred: upward speed over forward speed.
$ {dy|dx} = {dy/dt|dx/dt} :: 이것이 공식의 전부예요. y를 미분한 것이 위, x를 미분한 것이 아래입니다. // That is the whole formula: y's rate on top, x's below.
$ x = t^2 + 1,  y = t^3 − t:   {3t^2 − 1|2t} :: 각각 미분해서 나눠요. // Differentiate each and divide.
$ t = 2:   {11|4} :: 2를 넣으면 4분의 11. // At two, eleven fourths.
$ (5, 6):   y − 6 = {11|4}(x − 5) :: 접선을 쓰려면 점도 필요해요. t에 2를 넣어 5 콤마 6. t의 값 2를 x좌표로 쓰면 안 됩니다. // For the tangent line you need the point too: five comma six. Do not use t as the x-coordinate.
? 접선이 수평이거나 수직인 곳은 어떻게 찾을까요? // Where is the tangent horizontal or vertical?
$ {dy|dt} = 0: ─      {dx|dt} = 0: │ :: 위로 가는 빠르기가 0이면 수평, 옆으로 가는 빠르기가 0이면 수직이에요. 둘 다 0이면 따로 살펴봐야 합니다. // No upward speed means horizontal; no sideways speed means vertical. If both are zero, look more carefully.
$ {d^2 y|dx^2} = {(dy/dx)′|dx/dt} :: 두 번째 미분이 함정이에요. 기울기를 t로 미분한 다음, dx dt로 한 번 더 나눠야 합니다. // The second derivative is the trap: differentiate the slope by t, then divide by d x d t once more.
$ x = t^2,  y = t^3:   {dy|dx} = {3t|2}   →   {3/2|2t} = {3|4t} :: 기울기 2분의 3t를 미분하면 2분의 3, 그것을 2t로 나누면 4t분의 3이에요. 2분의 3에서 멈추면 틀립니다. // Three t over two gives three halves; divide by two t for three over four t. Stopping at three halves is wrong.
$ {y″(t)|x″(t)} ✗ :: 두 번 미분한 것끼리 나누는 것도 틀려요. // Dividing the two second derivatives is wrong as well.
: 세로 빠르기 나누기 가로 빠르기, 두 번째는 한 번 더 나눈다. // Vertical rate over horizontal rate; for the second, divide once more.
# 속력과 길이
: 강을 건너는 배가 1초에 앞으로 6미터 가는데, 물살이 옆으로 8미터 밀어요. 배는 실제로 얼마나 빨리 움직일까요? // A boat goes six metres forward each second while the current pushes it eight sideways. How fast is it really moving?
$ √(6^2 + 8^2) = 10 :: 더해서 14가 아니에요. 두 방향이 직각이라 피타고라스, 10입니다. // Not fourteen. The directions are at right angles, so Pythagoras gives ten.
$ 속력 = √((x′)^2 + (y′)^2) || speed = √((x′)^2 + (y′)^2) :: 그래서 속력은 두 빠르기의 제곱을 더해 루트. 속도는 방향이 있는 벡터, 속력은 그 크기예요. // So speed is the root of the sum of squares. Velocity is a vector; speed is its size.
? 속력을 시간으로 적분하면 무엇이 될까요? // Integrate speed over time and you get what?
$ L = ∫[a, b] √((x′)^2 + (y′)^2) dt :: 실제로 움직인 길이예요. 자동차의 주행 거리와 같죠. // The length actually travelled, like a car's odometer.
$ x = 3 cos t,  y = 3 sin t:   √(9 sin^2 t + 9 cos^2 t) = 3 :: 반지름 3인 원을 도는 점은 속력이 늘 3이에요. // A point on a circle of radius three has constant speed three.
$ ∫[0, 2π] 3 dt = 6π :: 한 바퀴 적분하면 6파이. 원의 둘레와 똑같습니다. // Over one turn: six pi, exactly the circumference.
$ ∫[0, 4π] 3 dt = 12π :: 4파이까지 가면 두 바퀴를 돌아서 12파이예요. 곡선의 길이를 물으면 한 번만 지나는 범위를 써야 합니다. // Up to four pi, two laps, twelve pi. For the length of the curve, use a range that traces it once.
$ (x(b) − x(a), y(b) − y(a)) :: 위치의 변화는 길이와 달라요. 한 바퀴 돌면 길이는 6파이지만 위치의 변화는 0이죠. // Displacement is different. After a lap the length is six pi but the change in position is zero.
$ x(3) = x(0) + ∫[0, 3] x′(t) dt :: 나중 위치를 구할 때는 출발한 자리를 더하는 것도 잊지 마세요. // For a later position, remember to add the starting place.
: 속력은 피타고라스, 길이는 속력의 적분. // Speed by Pythagoras; length by integrating speed.
# 극좌표
: 등대에서 배의 자리를 알려 줄 때 "동쪽 3, 북쪽 4"보다 "이 방향으로 5킬로미터"가 편하죠. 거리와 방향으로 자리를 말하는 것이 극좌표예요. // From a lighthouse, "five kilometres in that direction" is easier than "three east, four north". Giving distance and direction is polar coordinates.
$ (r, θ) :: r은 가운데에서의 거리, 세타는 오른쪽에서 시계 반대 방향으로 돌아간 각입니다. // R is the distance from the centre, and theta the angle counterclockwise from the right.
$ x = r cos θ,   y = r sin θ :: 보통 좌표로 바꿀 때는 직각삼각형이에요. 가로는 코사인, 세로는 사인. // To convert, use a right triangle: cosine across, sine up.
$ (6, {π|3}):   x = 6 × {1|2} = 3,   y = 6 × {√(3)|2} = 3√(3) :: 거리 6, 각 60도면 3 콤마 3루트 3입니다. // Distance six at sixty degrees is three comma three root three.
? 거꾸로 빼기 1 콤마 1을 극좌표로 바꾸면? // Backwards: what is negative one comma one?
$ r = √(2),   tan θ = −1 :: 거리는 루트 2. 탄젠트가 빼기 1인 각은 여러 개라 조심해야 해요. // The distance is root two. Several angles have tangent negative one.
$ θ = {3π|4} :: 점이 왼쪽 위에 있으니 135도, 4분의 3파이예요. 계산기의 빼기 45도를 그대로 쓰면 반대쪽 점이 됩니다. // The point is upper left, so 135 degrees. The calculator's negative 45 would be the opposite point.
$ r = 2 :  원,      θ = {π|4} :  직선 || r = 2 :  circle,      θ = {π|4} :  line :: 거리가 늘 2면 원, 방향이 늘 45도면 직선. 복잡하던 원의 식이 아주 짧아졌죠. // Constant distance is a circle; constant direction is a line. The circle's equation is now tiny.
$ {dy|dx} = {r′ sin θ + r cos θ|r′ cos θ − r sin θ} :: 극곡선의 기울기는 x와 y를 세타로 쓴 매개변수로 보고 구해요. 곱의 미분이 들어갑니다. dr 나누기 d세타는 기울기가 아니라 멀어지는 빠르기예요. // For the slope, treat x and y as functions of theta and use the product rule. D r d theta is not the slope; it says how fast you move away.
: 거리와 방향으로 자리를 말한다. // Say where by distance and direction.
# 극좌표의 넓이
: 피자 조각을 아주 가늘게 잘라서 모으는 것을 상상해 봐요. 극좌표에서는 세로 띠가 아니라 가는 부채꼴로 넓이를 구합니다. // Imagine cutting pizza into very thin slices. In polar coordinates we add thin sectors, not vertical strips.
$ {1|2}r^2 θ   →   {1|2}r^2 dθ :: 부채꼴의 넓이는 2분의 1 r 제곱 세타. 각이 아주 작으면 d세타가 돼요. // A sector's area is half r squared theta; for a tiny angle, d theta.
$ S = {1|2} ∫[α, β] r^2 dθ :: 모두 더하면 공식입니다. 2분의 1과 r의 제곱, 이 두 가지를 잊지 마세요. // Add them up. Remember both the half and the square.
$ r = 3,  0 ≤ θ ≤ {π|3}:   {1|2} × 9 × {π|3} = {3π|2} :: 반지름 3, 60도인 부채꼴이면 2분의 3파이. 부채꼴 공식과 똑같죠. // Radius three over sixty degrees gives three pi over two, just like the sector formula.
$ r = 4 cos θ:   {1|2} ∫[−π/2, π/2] 16 cos^2 θ dθ = 4π :: 이 곡선은 반지름 2인 원이에요. 빼기 2분의 파이부터 2분의 파이까지면 4파이, 맞습니다. // This curve is a circle of radius two. From negative to positive pi over two, the area is four pi. Correct.
? 그럼 0부터 2파이까지 적분하면 어떻게 될까요? // What if we integrate from zero to two pi?
$ 8π ✗ :: 두 배가 나와요. 이 원은 파이만큼만 돌아도 한 바퀴가 완성되거든요. 한 번만 지나는 범위를 찾는 것이 가장 중요합니다. // Twice as much! This circle is complete after only pi. Finding the range that traces it once is the most important step.
$ cos^2 θ = {1 + cos 2θ|2} :: 코사인 제곱을 적분할 때는 배각 공식으로 바꾸세요. // To integrate cosine squared, use the double angle formula.
$ r = cos 3θ:   −{π|6} ≤ θ ≤ {π|6} :: 장미의 꽃잎 하나를 구하려면 r이 0이 되는 두 각을 찾아요. 그 사이가 꽃잎 하나입니다. // For one petal, find the two angles where r is zero. One petal lies between them.
$ {1|2} ∫ (R^2 − r^2) dθ :: 두 곡선 사이라면 바깥의 제곱에서 안의 제곱을 빼요. 빼고 나서 제곱하면 안 됩니다. // Between two curves, outer squared minus inner squared. Never subtract first.
: 가는 부채꼴을 딱 한 바퀴만 모은다. // Gather thin sectors, exactly once around.`;
  W.ap7 = `
# 부분합과 일반항 판정
: 매일 어제의 절반만큼 저금하면 끝없이 저금해도 어떤 금액을 넘지 못해요. 끝없이 더하는데 끝이 있다니! 수렴하는지 가려내는 것이 이 단원입니다. // Save half as much each day, and even forever you never pass a certain amount. Endless adding with an end! This unit is about telling when that happens.
$ S_n = a₁ + a₂ + … + a_n :: 여기까지 더한 값이 부분합이에요. // The total so far is the partial sum.
$ {1|2}, {3|4}, {7|8}, {15|16}, …   →   1 :: 부분합이 한 수로 다가가면 급수가 수렴하고, 그 수가 합입니다. // If partial sums approach a number, the series converges to it.
: 헷갈리지 마세요. 항의 줄과 부분합의 줄, 두 줄이 있어요. 급수의 합은 부분합 쪽입니다. // There are two lists, terms and partial sums. The sum concerns the partial sums.
? 항이 0으로 가지 않으면 어떻게 될까요? // What if the terms do not go to zero?
$ {3n|n + 2}   →   3 :: 이 급수의 항은 3으로 가요. 결국 3을 끝없이 더하는 셈이니 합은 끝없이 커집니다. // These terms go to three. We end up adding three forever, so the sum explodes.
$ a_n ↛ 0   →   ∑ a_n 발산 || a_n ↛ 0   →   ∑ a_n diverges :: 그래서 가장 먼저 하는 검사예요. 항이 0으로 안 가면 바로 발산, 끝. // So this is the first test: if terms do not go to zero, it diverges. Finished.
$ {1|n} → 0,   ∑ {1|n} = ∞ :: 하지만 항이 0으로 간다고 수렴이라고 하면 안 돼요. n분의 1이 유명한 반례입니다. // But going to zero does not prove convergence. One over n is the famous counterexample.
: 병원의 1차 검사와 같아요. 여기서 걸리면 확실히 발산이고, 통과하면 아직 모르니 다른 검사가 더 필요합니다. // It is like a first medical test: failing proves divergence, but passing only means more tests are needed.
$ ∑ ar^n = {a|1 − r}   (|r| < 1) :: 이미 아는 등비급수도 잊지 마세요. 합까지 정확히 구할 수 있는 귀한 급수예요. // Do not forget geometric series. They are the rare ones whose exact sum you can find.
: 부분합의 극한이 합, 항이 0으로 안 가면 바로 발산. // The sum is the limit of partial sums; terms not going to zero means divergence.
# p-급수
: n분의 1을 더하면 끝없이 커지는데 n 제곱분의 1을 더하면 멈춰요. 둘 다 0으로 가는데 왜 다를까요? 얼마나 빨리 가는지가 다릅니다. // Adding one over n grows forever, yet one over n squared stops. Both shrink to zero, but at different speeds.
$ ∑ {1|n} = 1 + {1|2} + ({1|3} + {1|4}) + ({1|5} + … + {1|8}) + … :: 먼저 n분의 1. 두 개, 네 개, 여덟 개씩 묶어 봐요. // First, one over n. Group by twos, fours and eights.
$ ≥ 1 + {1|2} + {1|2} + {1|2} + … = ∞ :: 묶음마다 2분의 1보다 크거나 같으니 끝없이 커집니다. 아주 느리지만 멈추지 않아요. // Each group is at least a half, so it grows without end: slowly, but it never stops.
$ ∑ {1|n^2} < 1 + ∫[1, ∞] {1|x^2} dx = 2 :: n 제곱분의 1은 막대로 그려 곡선 아래에 넣을 수 있어요. 넓이가 1로 유한하니 2를 넘지 못합니다. // Draw one over n squared as bars under a curve. The area there is one, so the sum cannot pass two.
$ ∑ {1|n^p}:   p > 1 수렴,   p ≤ 1 발산 || ∑ {1|n^p}:   p > 1 converges,   p ≤ 1 diverges :: 경계는 1이에요. 1보다 커야만 수렴하고, 딱 1이면 이미 발산입니다. // The border is one: strictly above converges; exactly one already diverges.
? 루트 n분의 1은요? // What about one over root n?
$ {1|√(n)} = {1|n^(1/2)}   →   p = {1|2} :: p가 2분의 1이라 발산. 루트는 분수 지수로 바꿔서 보세요. // P is one half: diverges. Write roots as powers.
$ ∑ {1|n^(1.001)} :: 1.001이면 수렴해요. 1보다 조금이라도 크면 됩니다. // Even 1.001 converges. Any amount above one will do.
$ {1|2^n}   ↔   {1|n^2} :: 등비급수와 헷갈리지 마세요. n이 지수에 있으면 등비, 밑에 있으면 p급수입니다. // Do not confuse it with geometric series. N in the exponent is geometric; n in the base is a p-series.
: 수렴한다는 것과 합이 얼마인지는 다른 질문이에요. n 제곱분의 1의 합은 놀랍게도 6분의 파이 제곱인데, 이 값을 찾는 데 백 년 가까이 걸렸답니다. // Converging and knowing the sum are different questions. One over n squared adds to pi squared over six, which took nearly a century to find.
: p가 1보다 크면 수렴, 1이면 이미 발산. // Above one converges; one already diverges.
# 비교 판정
: 키를 재지 않아도 옆에 선 친구보다 작다는 것은 알 수 있죠. 잘 모르는 급수 옆에 아는 급수를 세워 비교하는 방법이에요. // You can see that someone is shorter than the friend beside them without a ruler. Stand an unknown series beside a known one.
$ {1|n^2 + 5} < {1|n^2} :: 분모가 크면 분수는 작아요. 오른쪽은 p가 2라 수렴하는 급수입니다. // A bigger denominator makes a smaller fraction. The one on the right converges, with p of two.
$ 0 < ∑ {1|n^2 + 5} < ∑ {1|n^2}   →   수렴 || 0 < ∑ {1|n^2 + 5} < ∑ {1|n^2}   →   converges :: 천장이 있는 것보다 더 작으니 역시 천장을 넘지 못해요. 수렴입니다. // It stays below something with a ceiling, so it has a ceiling too. It converges.
$ {ln n|n} > {1|n}   (n ≥ 3)   →   발산 || {ln n|n} > {1|n}   (n ≥ 3)   →   diverges :: 거꾸로 끝없이 커지는 것보다 더 크면 발산이에요. // And if it exceeds something that explodes, it diverges.
? 수렴하는 급수보다 크면 발산일까요? // If it is bigger than a convergent series, does it diverge?
: 알 수 없어요! 부자보다 돈이 적다고 가난한 것은 아니듯이요. 작으면 수렴 쪽에, 크면 발산 쪽에 세워야만 말할 수 있습니다. // We cannot tell! Having less than a billionaire does not make you poor. Only "smaller than convergent" or "bigger than divergent" says anything.
$ {1|n^2 − 1} > {1|n^2} :: 이건 부등호가 도움이 안 되는 쪽이에요. 하지만 거의 똑같이 생겼죠. // Here the inequality points the useless way, yet they look almost the same.
$ lim (n→∞) {1/(n^2 − 1)|1/n^2} = 1 :: 이럴 때는 비의 극한을 봐요. 0이 아닌 유한한 수로 가면 둘은 운명을 같이합니다. 극한비교판정이에요. // Then use the limit of the ratio. If it is a finite, nonzero number, both share the same fate. That is limit comparison.
$ {3n + 1|n^3 + 2} ~ {3|n^2} :: 비교할 짝은 가장 센 항만 남기면 찾을 수 있어요. 3 나누기 n 제곱이니 수렴입니다. // To find a partner, keep only the strongest terms: like three over n squared, so it converges.
$ a_n > 0 :: 이 방법은 항이 모두 양수일 때만 쓸 수 있어요. // This needs positive terms.
: 작으면 수렴에, 크면 발산에 세운다. // Smaller, stand by a convergent one; bigger, by a divergent one.
# 비판정법
: 도미노가 점점 작아지는지 알려면 다음 것이 앞의 몇 배인지 보면 되겠죠. 끝에 가서 1배보다 작아진다면 결국 사라집니다. // To see whether dominoes keep shrinking, compare each with the one before. If the ratio settles below one, they fade away.
$ L = lim (n→∞) |a_(n+1) ÷ a_n| :: 다음 항 나누기 이번 항의 극한을 L이라고 해요. // L is the limit of next term over this term.
$ L < 1 수렴,    L > 1 발산,    L = 1 ? || L < 1 converges,    L > 1 diverges,    L = 1 ? :: 1보다 작으면 수렴, 크면 발산. 등비급수의 공비처럼 생각하면 됩니다. // Below one converges, above one diverges. Think of it as a common ratio.
$ ∑ {n|3^n}:   {n + 1|3^(n+1)} × {3^n|n} = {n + 1|3n}   →   {1|3} :: n 나누기 3의 n제곱을 해 볼까요. 나누는 것은 뒤집어 곱하는 것. 3의 거듭제곱이 지워지고 3분의 1이 남아요. 수렴입니다. // Try n over three to the n. Flip and multiply; the powers cancel, leaving one third. It converges.
$ ∑ {2^n|n!}:   {2|n + 1}   →   0 :: 팩토리얼이 있으면 이 방법이 최고예요. n 더하기 1 팩토리얼은 n 팩토리얼 곱하기 n 더하기 1이라 깨끗이 지워집니다. // With factorials this test is the best, because they cancel so neatly.
? L이 정확히 1이면 어떨까요? // And if L is exactly one?
$ ∑ {1|n}: L = 1,     ∑ {1|n^2}: L = 1 :: 아무것도 알 수 없어요. n분의 1은 발산, n 제곱분의 1은 수렴인데 둘 다 1이 나옵니다. 다른 방법으로 바꾸세요. // It tells you nothing. One of these diverges and one converges, and both give one. Use another test.
: 그러니 p급수처럼 거듭제곱만 있는 급수에는 쓰지 마세요. 늘 1이 나와서 헛수고입니다. // So do not use it on p-series. It always gives one.
$ (2n)! → (2n + 2)! = (2n + 2)(2n + 1)(2n)! :: 2n 팩토리얼에서 n을 1 늘리면 두 칸이 늘어요. 하나만 곱하는 실수를 조심하세요. // For two n factorial, raising n by one adds two factors, not one.
: 절댓값을 붙였으니 부호가 섞인 급수에도 쓸 수 있고, 수렴하면 절대수렴까지 알려 줍니다. // With absolute values it works for mixed signs, and it proves absolute convergence.
: 다음 항 나누기 이번 항이 1보다 작으면 수렴. // Next over this, below one: converges.
# 교대급수
: 앞으로 1미터, 뒤로 2분의 1, 앞으로 3분의 1, 뒤로 4분의 1. 왔다 갔다 하지만 걸음이 점점 작아지니 결국 한 곳에 멈추겠죠. // One metre forward, a half back, a third forward, a quarter back. The steps keep shrinking, so you settle somewhere.
$ 1 − {1|2} + {1|3} − {1|4} + … = ln 2 :: n분의 1을 그냥 더하면 발산하지만, 부호를 번갈아 붙이면 수렴해요. 앞뒤로 지워 주니까요. // Plain one over n diverges, but alternating signs make it converge, since the steps cancel.
: 조건은 세 가지예요. 부호가 번갈아 나오고, 크기가 계속 줄고, 크기가 0으로 간다. // Three conditions: signs alternate, sizes keep shrinking, and sizes go to zero.
? 크기가 0으로 가지 않으면 어떨까요? // What if the sizes do not go to zero?
$ 1 − 1 + 1 − 1 + … :: 영원히 0과 1 사이를 왔다 갔다 해서 멈추지 못해요. 발산입니다. // You swing between zero and one forever. It diverges.
$ |S − S_n| ≤ |a_(n+1)| :: 좋은 점이 하나 더 있어요. 중간에 멈추면 얼마나 틀렸는지 알 수 있습니다. 오차는 처음 버린 항보다 작아요. 다음 걸음에서 목적지를 넘어가니까요. // A bonus: stop anywhere and you know the error. It is at most the first term you left out, because the next step would overshoot.
$ 1 − {1|2} + {1|3}:   오차 ≤ {1|4} || 1 − {1|2} + {1|3}:   error ≤ {1|4} :: 세 항까지 더하면 오차는 4분의 1 이하예요. // After three terms, the error is at most a quarter.
$ ∑ |a_n| 수렴: 절대수렴,    ∑ |a_n| 발산: 조건수렴 || ∑ |a_n| converges: absolute,    ∑ |a_n| diverges: conditional :: 부호를 모두 양수로 바꿔도 수렴하면 절대수렴, 부호 덕분에만 수렴하면 조건수렴이라고 합니다. // If it converges even with all signs positive, that is absolute; if only thanks to the signs, conditional.
$ ∑ {(−1)^n|n}: 조건,    ∑ {(−1)^n|n^2}: 절대 || ∑ {(−1)^n|n}: conditional,    ∑ {(−1)^n|n^2}: absolute :: n분의 1은 조건수렴, n 제곱분의 1은 절대수렴이에요. // One over n is conditional; one over n squared is absolute.
: 이 판정은 수렴만 보여 줘요. 크기가 0으로 안 가서 발산이라고 할 때는 일반항 판정을 이유로 쓰세요. // This test only proves convergence. For divergence, cite the nth-term test.
: 번갈고, 줄고, 0으로 가면 수렴, 오차는 처음 버린 항보다 작다. // Alternating, shrinking, to zero: converges, with error below the first omitted term.
# 수렴 반지름
: 라디오 방송은 방송국에서 어느 거리까지만 잘 들려요. 거듭제곱급수도 가운데에서 어느 거리 안에서만 수렴합니다. 그 거리가 수렴 반지름이에요. // A radio station reaches only so far. A power series also converges only within a certain distance of its centre: the radius of convergence.
$ ∑ x^n = 1 + x + x^2 + …   →   |x| < 1,   R = 1 :: 가장 간단한 등비급수는 x가 빼기 1과 1 사이일 때만 수렴하니 반지름이 1이에요. // The simplest, geometric, converges between negative one and one: radius one.
$ ∑ {x^n|4^n}:   |{x|4}| < 1   →   |x| < 4,   R = 4 :: 4의 n제곱으로 나누면 비가 4분의 x, 그래서 반지름은 4. // Divided by four to the n, the ratio is x over four, so the radius is four.
: 일반적으로는 비판정법을 써서 L이 1보다 작은 x를 구합니다. // In general, use the ratio test and find where L is below one.
$ ∑ {(x − 3)^n|n 2^n}:   {∣x − 3∣|2} < 1   →   1 < x < 5 :: x 빼기 3이면 가운데가 3이에요. 반지름 2니까 1부터 5까지입니다. // With x minus three, the centre is three. Radius two gives one to five.
? 양 끝의 1과 5에서도 수렴할까요? // Does it converge at the ends, one and five?
$ x = 5:  ∑ {1|n} 발산,     x = 1:  ∑ {(−1)^n|n} 수렴 || x = 5:  ∑ {1|n} diverges,     x = 1:  ∑ {(−1)^n|n} converges :: 끝점에서는 비가 정확히 1이라 비판정법이 말해 주지 않아요. 하나씩 넣어 봅니다. 5는 발산, 1은 수렴이에요. // At the ends the ratio is exactly one, so the test is silent. Put each in: five diverges, one converges.
$ 1 ≤ x < 5 :: 그래서 수렴 구간은 1을 포함하고 5를 뺍니다. 끝점 확인이 AP 문제의 점수 절반이에요. // So the interval includes one but not five. Checking endpoints is worth much of the AP credit.
$ ∑ {x^n|n!}:   {∣x∣|n + 1} → 0   →   R = ∞ :: 팩토리얼로 나누면 어떤 x에서도 0으로 가요. 어디에서나 수렴하니 반지름이 무한대입니다. // Divided by factorials, the ratio goes to zero for every x: infinite radius.
$ ∑ n! x^n   →   R = 0 :: 거꾸로 곱하면 가운데에서만 수렴하고요. // Multiplied by factorials, it converges only at its centre.
: 비판정법으로 반지름, 끝점은 하나씩 따로. // Radius by the ratio test, endpoints one by one.`;
  W.ap8 = `
# 곡선을 흉내 내는 다항식
: 계산기는 e의 0.1제곱이나 사인 0.1을 어떻게 알까요? 더하기와 곱하기밖에 못 하는데요. 비밀은 곡선을 흉내 내는 다항식이에요. // How does a calculator know e to the 0.1, or sine 0.1, when it can only add and multiply? By using polynomials that copy the curve.
$ f(0) = 1   →   P₀ = 1 :: e의 x제곱을 0에서 흉내 내 봅시다. 먼저 높이만 맞추면 1. 평평한 직선이에요. // Copy e to the x near zero. Match only the height: one, a flat line.
$ f′(0) = 1   →   P₁ = 1 + x :: 기울기까지 맞추면 1 더하기 x. 우리가 아는 접선이죠. // Match the slope too: one plus x, the tangent line.
$ f″(0) = 1   →   P₂ = 1 + x + {x^2|2} :: 휘어짐까지 맞추면 2분의 x 제곱이 붙습니다. 이제 곡선처럼 굽어요. // Match the bend, and x squared over two joins in. Now it curves.
? 왜 x 제곱이 아니라 2분의 x 제곱일까요? // Why x squared over two, not just x squared?
$ ({x^2|2})″ = 1 :: 두 번 미분해서 1이 되어야 하니까요. x 제곱을 두 번 미분하면 2가 되니 미리 2로 나눠 둔 것입니다. // Because its second derivative must be one. X squared would give two, so we divide by two in advance.
$ e^(0.1) ≈ 1 + 0.1 + 0.005 = 1.105 :: 0.1을 넣으면 1.105. 진짜 값은 1.10517이에요. 세 항만으로 놀랍도록 가깝죠. // At 0.1 it gives 1.105. The true value is 1.10517. Only three terms!
$ e^3 ≈ 1 + 3 + 4.5 = 8.5,    20.09 ✗ :: 하지만 멀리 가면 틀려요. 3에서는 8.5인데 진짜는 20이 넘습니다. 항을 더 붙이면 더 멀리까지 닮아요. // Far away it fails: at three it gives 8.5, but the truth is over twenty. More terms reach farther.
: 0에서 흉내 낸 것을 매클로린, 다른 점 a에서 흉내 낸 것을 테일러 다항식이라고 불러요. // Copying at zero is called Maclaurin; at any point a, Taylor.
: 흉내 낼 점은 답을 이미 아는 쉬운 곳으로, 구하려는 곳에서 가까이 고르세요. // Choose a centre where you know the answer, close to where you need it.
: 높이, 기울기, 휘어짐을 차례로 맞춘 흉내쟁이. // A copycat matching height, slope and bend in turn.
# 계수 구하기
: 흉내 다항식의 계수를 하나씩 찾는 규칙을 만들어 봐요. 놀랍게도 한 줄이면 됩니다. // Let's find a rule for the coefficients. It takes just one line.
$ P(x) = c₀ + c₁x + c₂x^2 + c₃x^3 + … :: 모르는 계수로 써 두고 0을 넣어 봐요. // Write unknown coefficients and put in zero.
$ P(0) = c₀,    P′(0) = c₁,    P″(0) = 2c₂,    P‴(0) = 6c₃ :: 미분할 때마다 하나씩 상수가 되어 드러나요. 그런데 앞에 1, 1, 2, 6이 붙죠. // Each derivative uncovers one coefficient, with one, one, two, six in front.
? 1, 1, 2, 6. 이 수들은 무엇일까요? // One, one, two, six. What are they?
$ (x^3)‴ = 3 × 2 × 1 = 3! :: 팩토리얼이에요. 세제곱을 세 번 미분하면 지수가 차례로 내려와 3 곱하기 2 곱하기 1이 되니까요. // Factorials. Differentiate x cubed three times and the exponents come down: three times two times one.
$ c_n = {f⁽ⁿ⁾(0)|n!} :: 그래서 n번 미분한 값을 n 팩토리얼로 나누면 n차 계수입니다. // So divide the n-th derivative by n factorial.
$ f(0) = 2,  f′(0) = −1,  f″(0) = 6   →   2 − x + 3x^2 :: 값이 2, 빼기 1, 6이면 마지막은 6을 2로 나누어 3. 6x 제곱이라고 쓰면 팩토리얼을 잊은 거예요. // With two, negative one and six, the last is six over two, three. Writing six x squared forgets the factorial.
$ P(x) = f(a) + f′(a)(x − a) + {f″(a)|2!}(x − a)^2 + … :: 가운데가 a면 값도 a에서 구하고, x 대신 x 빼기 a를 써요. 둘 다 바꿔야 합니다. // With centre a, evaluate at a and use x minus a. Change both.
$ 5(x − 2)^3   →   f‴(2) = 5 × 3! = 30 :: 거꾸로 다항식을 보고 미분값을 읽는 문제도 많아요. 계수에 팩토리얼을 곱하면 됩니다. // Reading derivatives from the polynomial is common too: multiply the coefficient by the factorial.
: 0이 되는 계수도 있어요. 사인처럼 짝수 번 미분한 값이 0이면 그 차수의 항이 없습니다. "4차까지"라고 해도 보이는 항은 적을 수 있어요. // Some coefficients are zero, as for sine's even powers. "Up to degree four" may show fewer terms.
: n번 미분한 값을 n 팩토리얼로 나눈다. // The n-th derivative over n factorial.
# 외워 둘 급수
: 요리사는 기본 소스 몇 가지로 수백 가지 요리를 만들어요. 테일러 급수도 네 개만 외우면 나머지는 만들 수 있습니다. // A chef makes hundreds of dishes from a few basic sauces. Learn four series and you can make the rest.
$ e^x = 1 + x + {x^2|2!} + {x^3|3!} + … :: e의 x제곱은 몇 번을 미분해도 1이라서, 모든 차수가 팩토리얼로 나뉘어 나와요. // Every derivative of e to the x is one, so all powers appear, each over its factorial.
$ sin x = x − {x^3|3!} + {x^5|5!} − … :: 사인은 원점을 지나는 기함수라 홀수 차수만. 부호는 번갈아 나옵니다. // Sine is odd, so only odd powers, with alternating signs.
$ cos x = 1 − {x^2|2!} + {x^4|4!} − … :: 코사인은 우함수라 짝수 차수만이에요. // Cosine is even, so only even powers.
$ {1|1 − x} = 1 + x + x^2 + x^3 + …   (|x| < 1) :: 네 번째는 등비급수. 여기에는 팩토리얼이 없고, x가 빼기 1과 1 사이여야 합니다. // The fourth is geometric: no factorials, and x must lie between negative one and one.
? 사인의 급수를 항마다 미분하면 무엇이 나올까요? // Differentiate sine's series term by term. What appears?
$ 1 − {3x^2|3!} + {5x^4|5!} − … = 1 − {x^2|2!} + {x^4|4!} − … :: 코사인의 급수예요! 사인을 미분하면 코사인이라는 사실이 급수에서도 그대로 보입니다. // Cosine's series! The derivative of sine shows itself here too.
$ ∫ {1|1 + x} dx   →   ln(1 + x) = x − {x^2|2} + {x^3|3} − … :: 등비급수를 적분하면 로그의 급수가 나와요. 여기 분모는 팩토리얼이 아니라 그냥 2, 3입니다. // Integrate a geometric series and you get the log. Its denominators are plain two, three, not factorials.
$ lim (x→0) {sin x|x} = lim (1 − {x^2|6} + …) = 1 :: 극한에도 좋아요. x로 나누면 바로 1이 보이죠. // Great for limits as well: divide by x and the one is right there.
$ 1 + 1 + {1|2} + {1|6} + {1|24} + … = e :: 숫자의 합을 묻는 문제는 어떤 급수에 무엇을 넣은 것인지 찾으세요. 이건 1을 넣은 e입니다. // For a numerical sum, ask which series and which x. This is e, with x equal to one.
: e의 x제곱, 사인, 코사인, 1 빼기 x분의 1. 네 개만 외운다. // E to the x, sine, cosine, and one over one minus x: just four.
# 바꿔 넣기
: 붕어빵 틀은 하나인데 속은 팥도 크림도 넣을 수 있죠. 아는 급수의 x 자리에 무엇이든 통째로 넣으면 새 급수가 됩니다. // One mould, many fillings. Put anything in the place of x in a known series and you have a new one.
$ e^x = 1 + x + {x^2|2!} + {x^3|3!} + … :: 틀은 이거예요. // Here is the mould.
$ e^(−x) = 1 − x + {x^2|2!} − {x^3|3!} + … :: x 자리에 빼기 x를 넣으면 홀수 차수만 부호가 바뀌어요. // Put in negative x and only the odd powers change sign.
$ e^(x^2) = 1 + x^2 + {x^4|2!} + {x^6|3!} + … :: x 제곱을 넣으면 지수가 두 배가 됩니다. 분모의 팩토리얼은 그대로예요. // Put in x squared and the exponents double. The factorials stay.
? 사인 2x의 두 번째 항은 어떻게 될까요? // What is the second term of sine two x?
$ −{(2x)^3|3!} = −{8x^3|6} = −{4x^3|3} :: 2x를 통째로 세제곱해야 하니 8이 나와요. 2만 곱하면 틀립니다. 속을 넣을 때는 꼭 괄호를 쓰세요. // Cube the whole of two x: eight. Always use brackets around the filling.
$ {1|1 + x^2} = 1 − x^2 + x^4 − …   (|x| < 1) :: 등비급수에 빼기 x 제곱을 넣으면 이렇게 돼요. // Put negative x squared into the geometric series.
$ ∫   →   arctan x = x − {x^3|3} + {x^5|5} − … :: 적분하면 아크탄젠트의 급수. 1을 넣으면 4분의 파이가 나오니, 분수만 더해서 파이를 구할 수 있답니다! // Integrate for arctangent. At one it gives pi over four, so you can compute pi by adding fractions!
$ x^2 e^x = x^2 + x^3 + {x^4|2!} + … :: 앞에 곱해진 것은 항마다 곱하면 됩니다. // Anything multiplied in front goes into each term.
$ ∫[0, 1] e^(−x^2) dx ≈ 1 − {1|3} + {1|10} :: 보통 방법으로는 적분할 수 없는 함수도 급수로 바꾸면 항마다 적분할 수 있어요. 이것이 급수의 큰 힘입니다. // Functions that cannot be integrated normally can be done term by term as series. That is their great power.
$ ∣2x∣ < 1   →   ∣x∣ < {1|2} :: 수렴하는 범위도 속을 넣어 다시 풀어야 해요. // Rework the range of convergence with the new filling.
: 틀은 그대로, 속만 통째로 갈아 넣는다. // Keep the mould and change the whole filling.
# 오차
: "약 3.14"라고 할 때 얼마나 틀렸는지 모르면 믿을 수 없겠죠. 어림값에는 "많아야 이만큼 틀린다"는 보증서가 필요해요. // "About 3.14" is not trustworthy unless you know how far off it may be. An estimate needs a guarantee: "off by at most this much".
$ sin 0.1 ≈ 0.1 :: 사인 0.1을 첫 항만 써서 0.1이라고 했어요. 얼마나 틀렸을까요? // Use only the first term for sine 0.1. How wrong is it?
$ 오차 ≤ {0.1^3|3!} = {0.001|6} ≈ 0.00017 || error ≤ {0.1^3|3!} = {0.001|6} ≈ 0.00017 :: 부호가 번갈아 나오고 줄어드니, 오차는 처음 버린 항보다 작아요. 0.00017 이하입니다. // The signs alternate and shrink, so the error is less than the first term dropped: under 0.00017.
$ 0.1 − 0.0998334 = 0.0001666 ✓ :: 진짜 값과 비교하면 정말 그 안에 있어요. // Compare with the true value: indeed within it.
? 그럼 e의 x제곱처럼 부호가 번갈지 않으면 어떻게 할까요? // What if the signs do not alternate, as with e to the x?
$ |R_n| ≤ {M|(n + 1)!}|x − a|^(n+1) :: 라그랑주 오차 한계를 써요. 다음 항과 똑같이 생겼는데, 미분값 대신 그 구간에서의 최댓값 M이 들어갑니다. // Use the Lagrange bound. It looks just like the next term, with M, the largest value of the next derivative on the interval.
$ e^(0.5) ≈ 1 + 0.5 + 0.125 = 1.625,    M = 2 :: e의 0.5제곱을 2차까지 구하면 1.625. 0부터 0.5까지 e의 x제곱은 2보다 작으니 M을 2로 잡아요. // For e to the 0.5 up to degree two we get 1.625. On zero to a half, e to the x is below two, so take M as two.
$ {2|3!} × 0.5^3 ≈ 0.042 :: 그러면 오차는 0.042 이하. 진짜는 1.6487이니 0.024만큼 틀렸고, 보증서대로예요. // The error is at most 0.042. The truth is 1.6487, off by 0.024, as guaranteed.
: M은 정확한 최댓값이 아니어도 돼요. 확실히 넘지 않는 수면 충분합니다. 너무 작게 잡는 것만 안 돼요. // M need not be the exact maximum. Any safe upper value will do; just never too small.
$ {0.1^n|n!} < 0.0001 :: "오차를 0.0001보다 작게 하려면 몇 항?"은 버리는 항이 그보다 작아질 때까지 n을 늘려 보면 됩니다. // For "how many terms for an error below 0.0001", raise n until the dropped term is small enough.
: 번갈면 처음 버린 항, 아니면 라그랑주로 "많아야 이만큼". // Alternating: the first dropped term. Otherwise: Lagrange's "at most this much".`;
})(typeof window !== 'undefined' ? window : globalThis);
