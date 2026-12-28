/* IB 핵심 정리 음성 설명 대본 */
(function (G) {
  const W = G.MS.talkText = G.MS.talkText || {};
  W.ib1 = `
# 연역 증명
: 까마귀 백 마리를 봤더니 모두 까매요. 그럼 모든 까마귀가 까맣다고 할 수 있을까요? 백한 번째가 하얄 수도 있죠. 수학에서는 모두를 한 번에 보이는 방법이 필요합니다. // A hundred crows, all black. Are all crows black? The next might be white. In mathematics we need a way to cover all cases at once.
$ 3 + 5 = 8,    7 + 9 = 16,    11 + 1 = 12 :: 홀수와 홀수를 더하면 짝수 같아요. 하지만 이건 세 번 확인한 것이지 증명이 아닙니다. // Odd plus odd looks even. But that is three checks, not a proof.
? 끝없이 많은 홀수를 어떻게 한꺼번에 다룰까요? // How can we handle endlessly many odd numbers at once?
$ 2k + 1,    2m + 1 :: 문자를 써요. 홀수는 2의 배수에 1을 더한 수니까, 어떤 홀수든 이렇게 쓸 수 있습니다. // With letters. An odd number is a multiple of two plus one, so any odd number looks like this.
$ (2k + 1) + (2m + 1) = 2k + 2m + 2 = 2(k + m + 1) :: 더하고 2로 묶으면, 2 곱하기 정수. 짝수의 모양이 되었어요. // Add and take out two: two times an integer, which is the shape of an even number.
: 마지막에 까닭을 한 문장으로 써야 완성이에요. "k 더하기 m 더하기 1은 정수이므로 이 합은 짝수이다." // Finish with a reason: "Since k plus m plus one is an integer, the sum is even."
$ (2k + 1) + (2k + 1) ✗ :: 두 홀수에 같은 문자를 쓰면 안 돼요. 그러면 3 더하기 3처럼 같은 수끼리 더한 경우만 증명한 셈이 됩니다. // Do not use the same letter for both. That would prove it only for equal numbers, like three plus three.
$ LHS = … = RHS :: 등식을 증명할 때는 왼쪽에서 출발해 오른쪽에 도착하세요. 처음부터 양쪽이 같다고 쓰고 시작하면 증명할 것을 이미 써 버린 것입니다. // To prove an identity, start on the left and arrive at the right. Writing both sides equal at the start assumes what you must prove.
$ n^2 + n = n(n + 1) :: 이런 것도 있어요. 연속한 두 수 가운데 하나는 꼭 짝수니, 곱은 언제나 짝수입니다. // Another: of two consecutive numbers one is always even, so the product is always even.
: 문자로 쓰고, 목표 모양으로 묶고, 까닭을 말한다. // Write with letters, shape it into the goal, and give the reason.
# 반례와 모순 증명
: "우리 반은 모두 안경을 썼다"가 틀렸다는 것을 보이려면 몇 명이 필요할까요? 안경을 안 쓴 친구 한 명이면 충분해요. // To show that "everyone in class wears glasses" is false, how many people do you need? Just one without glasses.
$ n^2 ≥ 3n :: 모든 자연수에서 이 말이 맞다고 누가 주장해요. // Someone claims this for every natural number.
$ n = 1:   1 ≥ 3 ✗ :: 1을 넣으면 1이 3보다 크거나 같다, 거짓이죠. 반례 하나로 끝났습니다. 계산도 함께 보여 주세요. // Put in one: one is at least three? False. One counterexample settles it. Show the calculation.
: 거꾸로 "맞다"를 보일 때는 예를 아무리 많이 들어도 부족해요. 거짓은 하나로, 참은 모두를. // To show that something is true, no number of examples is enough. One for false, all for true.
? 그럼 루트 2가 분수로 쓸 수 없다는 것은 어떻게 보일까요? 세상의 모든 분수를 확인할 수는 없잖아요. // Then how do we show that root two is not a fraction? We cannot check every fraction.
$ √(2) = {a|b}   (약분 끝) || √(2) = {a|b}   (fully simplified) :: 거꾸로 분수라고 쳐 봐요. 더는 약분되지 않는 분수로요. 이것이 모순 증명입니다. // Pretend it is one, already fully simplified. This is proof by contradiction.
$ a^2 = 2b^2   →   a = 2c   →   4c^2 = 2b^2   →   b^2 = 2c^2 :: 제곱하면 a 제곱이 짝수니 a도 짝수. 2c로 바꿔 넣으면 b 제곱도 짝수라 b도 짝수예요. // Square it: a squared is even, so a is even. Write a as two c, and b turns out even as well.
$ {a|b}:  둘 다 짝수 ✗ || {a|b}:  both even ✗ :: 둘 다 짝수면 2로 더 약분되죠. 약분이 끝났다고 했는데 말이 안 돼요! 그러니 처음의 가정이 틀렸습니다. // Both even means it can still be simplified. But we said it was finished! So the assumption was wrong.
: 탐정이 "그가 범인이라면 동시에 두 곳에 있어야 한다"고 말하는 것과 같아요. // Like a detective: "If he did it, he was in two places at once."
: 순서는 부정을 가정하고, 논리로 따라가고, 모순을 찾고, 그러므로 원래 말이 참이라고 쓰는 것. // The order: assume the opposite, follow the logic, find the contradiction, conclude the original is true.
: 거짓은 반례 하나로, 아니라는 것은 거꾸로 가정해서. // False: one counterexample. "Impossible": assume the opposite.
# 수학적 귀납법
: 도미노를 끝없이 세워 두었어요. 모두 넘어진다는 것을 어떻게 확신할까요? 첫 번째를 넘기고, 어느 것이든 넘어지면 다음 것도 넘긴다는 것만 보이면 됩니다. // Endless dominoes in a row. How can you be sure they all fall? Knock over the first, and show that each one knocks over the next.
$ 1 + 3 + 5 + … + (2n − 1) = n^2 :: 홀수를 차례로 더하면 제곱수가 된다는 것을 증명해 봐요. // Let's prove that adding odd numbers in order gives squares.
$ n = 1:   1 = 1^2 ✓ :: 첫 도미노. 1을 넣으면 양쪽이 1, 맞아요. // The first domino: both sides are one.
$ n = k:   1 + 3 + … + (2k − 1) = k^2 :: 이제 k번째가 넘어졌다고 가정합니다. // Now suppose the k-th has fallen.
? 증명할 것을 가정하다니, 반칙 아닐까요? // Isn't it cheating to assume what we want to prove?
: 아니에요. 모두 맞다고 가정한 것이 아니라, "하나가 넘어지면 그다음은?"을 보려고 하나만 가정한 것입니다. // No. We do not assume them all. We assume one, to see whether it topples the next.
$ k^2 + (2k + 1) = (k + 1)^2 :: 다음 항인 2k 더하기 1을 양쪽에 더해요. 오른쪽이 k 더하기 1의 제곱이 되었죠. k 더하기 1번째도 넘어졌어요! // Add the next term, two k plus one. The right side becomes k plus one, squared. The next domino falls!
: 가정한 식을 정말로 써먹었는지 확인하세요. 안 썼다면 귀납법이 아닙니다. 그 자리에 "가정에 의하여"라고 적으면 채점하는 사람에게도 잘 보여요. // Make sure you used the assumption. Write "by the assumption" where you use it.
: 마지막 문장도 점수예요. "1일 때 참이고, k일 때 참이면 k 더하기 1일 때도 참이므로 모든 자연수에 대하여 참이다." // The final sentence earns marks: "True for one, and true for k implies true for k plus one, so true for all natural numbers."
: 첫 단계를 빼먹으면 안 돼요. 아무리 잘 세워도 첫 도미노를 안 밀면 하나도 안 넘어지니까요. // Never skip the first step. However well they stand, nothing falls without the first push.
: 첫 도미노를 넘기고, 하나가 다음을 넘긴다는 것을 보인다. // Topple the first, and show that each topples the next.
# 나누어떨어짐 증명
: 4를 몇 번 곱하고 1을 빼면 언제나 3의 배수예요. 3, 15, 63, 255. 신기하죠? 귀납법으로 왜 그런지 밝혀 봅시다. // Multiply fours together and take away one: three, fifteen, sixty-three, 255. Always a multiple of three! Let's prove it by induction.
$ n = 1:   4 − 1 = 3 ✓ :: 첫 도미노, 3은 3의 배수. // First domino: three is a multiple of three.
$ 4^k − 1 = 3m :: k일 때 3의 배수라고 가정해요. 3 곱하기 어떤 정수 m이라고 쓰면 다루기 쉽습니다. // Assume it for k. Write it as three times an integer m.
$ 4^k = 3m + 1 :: 이렇게 옮겨 두면 바꿔 넣을 준비가 끝나요. // Move the one and it is ready to substitute.
? k 더하기 1일 때의 식에서 이것을 어떻게 끌어낼까요? // How do we find it inside the next case?
$ 4^(k+1) − 1 = 4 × 4^k − 1 = 4(3m + 1) − 1 :: 4의 k 더하기 1제곱은 4 곱하기 4의 k제곱. 여기에 바꿔 넣습니다. // Four to the k plus one is four times four to the k. Substitute.
$ = 12m + 3 = 3(4m + 1) :: 정리하면 3으로 깔끔하게 묶여요. 역시 3의 배수입니다. // It tidies to three times something. A multiple of three again.
$ 4^(k+1) = 4^k + 4 ✗ :: 지수가 1 늘면 4를 더하는 것이 아니라 4를 곱하는 거예요. 여기서 많이 틀립니다. // Raising the exponent by one multiplies by four; it does not add four.
$ 5^n − 2^n:   5 × 5^k − 2 × 2^k = 5(5^k − 2^k) + 3 × 2^k :: 밑이 두 개일 때는 없던 것을 더하고 빼서 가정한 모양을 만들어요. 뒤에 남은 것도 3의 배수죠. // With two bases, add and subtract to create the assumed shape. What is left is also a multiple of three.
: 괄호 안이 정수라는 말도 한마디 적으세요. 3 곱하기 분수면 배수가 아니니까요. // Mention that the bracket is an integer. Three times a fraction would not count.
: 가정한 식을 찾아 묶으면, 남은 조각도 배수가 된다. // Find the assumed expression, factor, and the leftover is a multiple too.`;
  W.ib2 = `
# 절댓값과 편각
: 수직선 위에는 i가 앉을 자리가 없어요. 그래서 수학자들은 위로 가는 축을 하나 더 세웠습니다. 그랬더니 복소수가 지도 위의 점이 되었죠. // There is no seat for i on the number line. So mathematicians added an upward axis, and complex numbers became points on a map.
$ 3 + 4i   →   (3, 4) :: 3 더하기 4i는 오른쪽 3, 위로 4인 점이에요. // Three plus four i is three right and four up.
$ |z| = √(3^2 + 4^2) = 5 :: 원점까지의 거리가 절댓값, 피타고라스로 5입니다. // The distance to the origin is the modulus: five.
$ √(3^2 + (4i)^2) ✗ :: i까지 제곱하면 안 돼요. 길이를 재는 것이니 4만 씁니다. // Do not square the i. We are measuring length, so use just four.
$ tan θ = {4|3}   →   θ ≈ 53.1° :: 오른쪽에서 돌아간 각이 편각이에요. // The angle turned from the right is the argument.
? 빼기 1 더하기 i의 편각은 얼마일까요? // What is the argument of negative one plus i?
$ tan θ = −1   →   135°  ✓     −45°  ✗ :: 탄젠트만 보면 빼기 45도 같지만, 점은 왼쪽 위에 있으니 135도예요. 그래서 점부터 찍어야 합니다. // Tangent alone suggests negative 45, but the point is upper left: 135. Plot it first.
$ z* = 3 − 4i :: 켤레는 실수축을 거울로 한 모습. 거리는 같고 각의 부호만 바뀌어요. // The conjugate is a mirror image in the real axis: same distance, opposite angle.
$ z z* = 3^2 + 4^2 = 25 = |z|^2 :: 둘을 곱하면 절댓값의 제곱이 됩니다. 나눗셈에서 아주 쓸모 있어요. // Their product is the modulus squared, which is very useful for division.
$ |z − 2| = 3 :: 두 점 사이의 거리도 절댓값으로 써요. 이 식은 2에서 거리가 3인 점들, 바로 원입니다. // Modulus also gives distance between points. This is all points three away from two: a circle.
: 절댓값은 거리, 편각은 방향, 점부터 찍는다. // Modulus is distance, argument is direction, and plot first.
# 극형식과 오일러 꼴
: 같은 집을 주소로 말할 수도, "역에서 북동쪽 2킬로미터"라고 말할 수도 있어요. 복소수도 이름이 두 가지입니다. // You can give a house's address, or say "two kilometres north-east of the station". Complex numbers also have two kinds of name.
$ a = r cos θ,    b = r sin θ :: 거리 r과 각 세타로 가로와 세로를 쓰면, // With distance r and angle theta, the across and up parts are these.
$ z = r(cos θ + i sin θ) = r cis θ :: 이렇게 됩니다. 길어서 cis라고 줄여 써요. 코사인, i, 사인의 첫 글자입니다. // That gives this form, shortened to cis: cosine, i, sine.
$ z = 1 + √(3)i:   r = √(1 + 3) = 2 :: 1 더하기 루트 3 i를 바꿔 볼까요. 거리는 2. // Convert one plus root three i: the distance is two.
$ tan θ = √(3)   →   θ = {π|3}   →   2 cis {π|3} :: 오른쪽 위에 있고 탄젠트가 루트 3이니 60도, 그래서 2 cis 3분의 파이예요. // Upper right with tangent root three: sixty degrees.
? 오일러 꼴이라는 e의 i 세타제곱은 어디에서 왔을까요? // Where does Euler's form, e to the i theta, come from?
$ e^(iθ) = 1 + iθ − {θ^2|2!} − {iθ^3|3!} + … = cos θ + i sin θ :: e의 x제곱의 급수에 i 세타를 넣으면, i가 없는 항은 코사인, i가 붙은 항은 사인의 급수가 돼요. 놀랍죠! // Put i theta into the series for e to the x: terms without i make cosine, terms with i make sine. Amazing!
$ e^(iπ) + 1 = 0 :: 세타에 파이를 넣으면 이 식이 나와요. 수학에서 가장 아름답다고 불리는, 다섯 개의 유명한 수가 모인 식입니다. // Put in pi and you get this, often called the most beautiful equation: five famous numbers together.
$ −2 cis θ ✗ :: r은 거리라 음수가 될 수 없어요. 빼기가 있으면 반 바퀴 돌려서 각에 넣어 주세요. // R is a distance and cannot be negative. Turn a minus into half a turn.
: 더하고 뺄 때는 처음 꼴이, 곱하고 나누고 거듭제곱할 때는 극형식이 편해요. // The first form is good for adding, the polar form for multiplying and powers.
: 더할 때는 a 더하기 b i, 곱할 때는 r cis 세타. // Add with a plus b i; multiply with r cis theta.
# 곱하면 돌고 늘어난다
: 사진을 두 배로 키우고 40도 돌린 다음, 다시 세 배로 키우고 50도 돌려요. 모두 몇 배, 몇 도일까요? 여섯 배, 90도죠. 복소수의 곱셈이 바로 이것입니다. // Double a photo and turn it forty degrees, then triple it and turn fifty more. In all, six times and ninety degrees. That is complex multiplication.
$ 2 cis 40° × 3 cis 50° = 6 cis 90° :: 길이는 곱하고 각은 더해요. // Multiply lengths, add angles.
$ = 6(0 + i) = 6i :: 90도면 똑바로 위니까 6i입니다. // Ninety degrees is straight up: six i.
? 왜 각은 곱하지 않고 더할까요? // Why add angles instead of multiplying?
$ (cos α + i sin α)(cos β + i sin β) = cos(α + β) + i sin(α + β) :: 펼쳐 보면 덧셈정리가 그대로 나타나요. e의 지수끼리 더해지는 지수법칙이라고 봐도 됩니다. // Expand and the sum formulas appear. Or think of exponents adding.
$ i = 1 cis 90° :: 그래서 i를 곱하는 것은 90도 돌리는 것이에요. // So multiplying by i is a quarter turn.
$ i^2:   90° + 90° = 180°   →   −1 ✓ :: 두 번 돌리면 180도, 반대쪽이니 빼기 1. i 제곱이 왜 빼기 1인지 눈으로 보이죠! // Twice is 180 degrees, facing the other way: negative one. Now you can see why i squared is negative one!
$ {6 cis 80°|2 cis 30°} = 3 cis 50° :: 나눗셈은 거꾸로예요. 길이는 나누고 각은 뺍니다. // Division is the reverse: divide lengths, subtract angles.
$ 200° + 250° = 450°   →   90° :: 더한 각이 360도를 넘으면 한 바퀴를 빼서 정리해요. // If the total passes 360, take off a full turn.
$ 2 cis 40° + 3 cis 50° ≠ 5 cis 90° ✗ :: 이 규칙은 곱셈에만 쓰는 거예요. 더하기에 쓰면 안 됩니다. // This is for multiplication only, never for addition.
: 길이는 곱하고 각은 더한다. // Multiply the lengths, add the angles.
# 드무아브르 정리와 n제곱근
: 1 더하기 i를 여덟 번 곱하라고 하면 한숨이 나오죠. 하지만 돌리기로 생각하면 한 줄이에요. // Multiply one plus i by itself eight times? Groan. As turning, it takes one line.
$ (r cis θ)^n = r^n cis nθ :: n번 곱하면 길이는 n제곱, 각은 n배. 이것이 드무아브르 정리입니다. // N multiplications: the length to the power n, the angle times n. That is De Moivre's theorem.
$ 1 + i = √(2) cis 45° :: 1 더하기 i는 거리 루트 2, 각 45도. // One plus i has distance root two and angle forty-five.
$ (1 + i)^8 = (√(2))^8 cis 360° = 16 :: 루트 2의 여덟제곱은 16, 각은 360도로 제자리. 답은 16이에요. // Root two to the eighth is sixteen, and 360 degrees is back to the start: sixteen.
? 거꾸로 세제곱해서 8이 되는 수는 2뿐일까요? // Backwards: is two the only number whose cube is eight?
$ z^3 = 8 cis 0° = 8 cis 360° = 8 cis 720° :: 아니에요. 8의 각은 0도이기도 하고, 360도이기도 하고, 720도이기도 하죠. // No. Eight's angle is zero, but also 360, and also 720.
$ z = 2 cis 0°,   2 cis 120°,   2 cis 240° :: 각각을 3으로 나누면 0도, 120도, 240도. 근이 세 개예요. // Divide each by three: zero, 120 and 240. Three roots.
: 원 위에 피자를 나누듯 똑같은 간격으로 놓여 정삼각형을 만듭니다. // They sit evenly around a circle, like pizza slices, forming an equilateral triangle.
$ {360°|n} :: n제곱근은 언제나 n개, 간격은 360도 나누기 n. 하나만 찾으면 나머지는 돌려서 구해요. // There are always n roots, spaced 360 over n apart. Find one and turn for the rest.
$ 1 + ω + ω^2 = 0 :: 1의 세제곱근을 모두 더하면 0이에요. 고르게 퍼져 있어서 힘이 딱 맞서기 때문이죠. // The cube roots of one add to zero, because they pull evenly in all directions.
: n번 곱하면 n번 돌고, 근은 원 위에 같은 간격으로 n개. // N multiplications, n turns; and n roots evenly around a circle.`;
  W.ib3 = `
# 직선의 벡터 방정식
: 드론이 어떤 점을 지나 똑바로 날아가요. 지난 곳 하나와 방향만 알려 주면 언제 어디에 있을지 다 알 수 있습니다. // A drone flies straight through a point. Give one point and the direction, and you know everything about its path.
$ r = a + tv :: a는 지나는 점, v는 방향, t는 시간이라고 생각하세요. // A is a point on it, v the direction, and think of t as time.
$ (1, 2, 3),  (4, 0, 5):   v = (3, −2, 2) :: 두 점이 있으면 빼서 방향을 만들어요. 도착 빼기 출발입니다. // With two points, subtract for the direction: arrival minus departure.
$ r = (1, 2, 3) + t(3, −2, 2) :: 여기에 점을 붙이면 완성. // Attach a point and it is done.
$ x = 1 + 3t,   y = 2 − 2t,   z = 3 + 2t :: 셋으로 나누어 쓰면 매개변수 꼴이에요. 계산할 때는 이것이 가장 편합니다. // Split into three it is the parametric form, best for calculating.
? 두 번째 점에서 출발해 식을 쓰면 틀린 걸까요? // Is it wrong to start from the second point?
$ r = (4, 0, 5) + s(6, −4, 4) :: 아니에요. 출발점이 달라도, 방향을 두 배로 써도 같은 직선입니다. 답이 책과 달라 보여도 놀라지 마세요. // No. A different start or a doubled direction gives the same line. Do not panic if yours looks different.
$ (7, −2, 7):   t = 2, 2, 2 ✓ :: 점이 직선 위에 있는지는 세 식에서 t가 모두 같은지 봐요. 여기서는 모두 2, 직선 위입니다. // To test a point, see whether all three give the same t. Here two each time: it is on the line.
$ r = (3, −2, 2) + t(1, 2, 3) ✗ :: 점과 방향의 자리를 바꾸는 실수를 조심하세요. t가 곱해진 쪽이 방향이에요. // Do not swap them. Whatever is multiplied by t is the direction.
$ |v| = √(9 + 4 + 4) = √(17) :: 움직이는 물체라면 방향벡터의 크기가 속력이 됩니다. // For a moving object, the size of v is its speed.
: 지나는 점 더하기 t 곱하기 방향. // A point plus t times the direction.
# 두 직선의 위치 관계
: 고가도로와 그 아래를 지나는 길은 만나지도 않고 나란하지도 않아요. 공간에는 이런 꼬인 위치가 있습니다. // An overpass and the road beneath neither meet nor run parallel. In space, lines can be skew.
: 그래서 세 가지 중 하나예요. 평행하거나, 한 점에서 만나거나, 꼬였거나. // So one of three: parallel, meeting at a point, or skew.
$ (1, −1, 2),   (2, −2, 4) = 2(1, −1, 2) :: 첫 걸음, 방향을 봐요. 한쪽이 다른 쪽의 두 배니 평행합니다. // Step one, compare directions. One is double the other: parallel.
? 평행하면 끝일까요? // Is that all?
$ (1, 2, 0) = (0, 5, 3) + s(2, −2, 4)   →   s = {1|2}, {3|2}, … ✗ :: 완전히 겹친 같은 직선일 수도 있으니 점 하나를 넣어 확인해요. s가 서로 달라 겹치지 않습니다. 그냥 평행이에요. // They might be the same line, so test a point. The s values disagree, so they are parallel but separate.
$ (1 + t, 2 − t, t),    (3 + s, 1 + s, 2s) :: 이번에는 평행하지 않은 두 직선이에요. t와 s를 꼭 다른 문자로 쓰세요. 같은 시각에 만날 필요는 없으니까요. // Now two lines that are not parallel. Use different letters, t and s; they need not arrive at the same time.
$ 1 + t = 3 + s,   2 − t = 1 + s   →   t = {3|2},   s = −{1|2} :: 둘째 걸음, x와 y로 t와 s를 구해요. // Step two, use x and y to find t and s.
$ z:   {3|2}  ≠  −1   →   꼬인 위치 || z:   {3|2}  ≠  −1   →   skew :: 셋째 걸음, z를 확인합니다. 다르니 꼬인 위치예요. 같았다면 만나는 점이 나왔겠죠. // Step three, check z. Different, so skew. If they matched, that would be the meeting point.
: 많은 학생이 x와 y만 풀고 만난다고 답해요. 위에서 내려다본 그림자가 겹쳤을 뿐, 높이가 다를 수 있습니다. // Many solve only x and y and say they meet. That is only the shadows crossing; the heights may differ.
: 비행기 두 대가 부딪히는지를 물으면 이야기가 달라요. 그때는 같은 시각이어야 하니 t를 하나로 써야 합니다. // Asking whether two planes collide is different: then the time must be the same, so use a single t.
: 방향, 그다음 t와 s, 그다음 z 확인. // Directions, then t and s, then check z.
# 벡터곱과 평면의 방정식
: 책상 위에 연필 두 자루를 놓고, 둘 모두와 직각이 되게 세 번째 연필을 세워 봐요. 똑바로 위로 서죠. 벡터곱은 이 세 번째 연필을 찾아 줍니다. // Lay two pencils on a desk and stand a third at right angles to both: it points straight up. The vector product finds that third pencil.
$ u × v = (u₂v₃ − u₃v₂,  u₃v₁ − u₁v₃,  u₁v₂ − u₂v₁) :: 공식이 복잡해 보여도 규칙은 하나예요. 구하려는 줄을 가리고 나머지 두 줄을 엇갈려 곱해서 뺍니다. // It looks messy but has one rule: cover the row you want, then cross multiply the other two and subtract.
$ (1, 0, 2) × (0, 1, 3) = (0 − 2,  0 − 3,  1 − 0) = (−2, −3, 1) :: 해 볼까요. 빼기 2, 빼기 3, 1. 가운데는 순서가 거꾸로인 것을 조심하세요. // Try it: negative two, negative three, one. The middle one goes in reverse order.
$ (1, 0, 2)·(−2, −3, 1) = 0 ✓ :: 맞는지는 내적으로 확인해요. 둘 다와 0이 나와야 합니다. 10초면 되는 검산이에요. // Check with dot products: both must be zero. A ten-second check.
? 평면의 방정식에는 왜 수직인 벡터가 필요할까요? // Why does a plane's equation need a perpendicular vector?
: 평면 안의 방향은 끝없이 많지만, 평면과 수직인 방향은 하나뿐이니까요. 깃대 하나로 땅의 기울기를 말할 수 있는 것과 같아요. // A plane contains endless directions but has only one perpendicular one. A flagpole tells you how the ground tilts.
$ n = (2, 3, 4),  (1, 0, 2):   2x + 3y + 4z = 2 + 0 + 8 = 10 :: 법선벡터의 성분이 그대로 계수가 되고, 지나는 점을 넣어 오른쪽을 구합니다. // The normal's components are the coefficients. Put in the point for the right side.
$ A, B, C   →   AB × AC   →   n :: 세 점이 있으면 두 벡터를 만들어 벡터곱을 하면 법선이 나와요. // For three points, make two vectors and take their product for the normal.
$ |u × v| = |u||v| sin θ :: 벡터곱의 크기는 두 벡터로 만든 평행사변형의 넓이예요. 삼각형이면 절반입니다. // Its size is the area of the parallelogram; halve it for the triangle.
$ v × u = −(u × v) :: 순서를 바꾸면 방향이 뒤집혀요. 법선으로 쓸 때는 어느 쪽이든 괜찮습니다. // Swapping the order flips it. As a normal, either will do.
: 두 화살표의 벡터곱이 법선, 법선이 곧 평면의 계수. // The product of two arrows is the normal, and the normal gives the coefficients.
# 교점, 각, 거리
: 레이저 포인터를 벽에 비추면 점 하나가 찍혀요. 직선과 평면이 만나는 점입니다. 어디인지 계산해 봅시다. // Shine a laser at a wall and one dot appears: where a line meets a plane. Let's calculate it.
$ x = 1 + t,  y = 1 + 2t,  z = t :: 직선 위의 모든 점은 이렇게 생겼어요. // Every point on the line looks like this.
$ (1 + t) + (1 + 2t) + t = 10   →   t = 2 :: 평면의 식에 그대로 넣으면 t만 남아요. 4t는 8, t는 2. // Put it into the plane and only t is left: two.
$ (3, 5, 2) :: 다시 직선에 넣으면 3, 5, 2. t를 답으로 쓰고 끝내지 마세요. // Back into the line: three, five, two. Do not stop at t.
? t가 모두 사라지고 2는 10처럼 이상한 식이 나오면요? // What if t vanishes, leaving something like two equals ten?
: 직선이 평면과 평행해서 만나지 않는다는 뜻이에요. 10은 10처럼 맞는 식이면 직선이 평면 안에 누워 있는 것이고요. // The line is parallel and never meets the plane. If it leaves ten equals ten, the line lies in the plane.
$ sin θ = {∣n · v∣|∣n∣∣v∣} = {4|√(3)√(6)} ≈ 0.943   →   70.5° :: 직선과 평면의 각에는 코사인이 아니라 사인을 써요. 내적은 직선과 법선의 각을 알려 주는데, 우리가 원하는 것은 90도에서 뺀 각이니까요. // For a line and a plane use sine, not cosine. The dot product gives the angle with the normal, and we want ninety minus that.
$ cos θ = {∣n₁ · n₂∣|∣n₁∣∣n₂∣} :: 두 평면 사이의 각은 법선끼리의 각이라 그대로 코사인입니다. // Between two planes, use the normals, with cosine.
$ d = {∣ax₀ + by₀ + cz₀ − d₀∣|√(a^2 + b^2 + c^2)} :: 점과 평면 사이의 거리는, 점을 식에 넣은 값을 법선의 크기로 나눠요. // For the distance from a point to a plane, put the point in and divide by the normal's size.
$ r = P + tn :: 공식을 잊었다면, 점에서 법선 방향으로 직선을 그어 평면과 만나는 점을 찾으세요. 거기까지가 거리입니다. // If you forget, draw a line from the point along the normal, find where it meets the plane, and measure.
: 넣어서 t, 법선으로 각과 거리. // Substitute for t; use the normal for angles and distances.`;
  W.ib4 = `
# 전체 확률
: 비 오는 날에는 지각을 자주 하고 맑은 날에는 거의 안 해요. 그럼 아무 날이나 골랐을 때 지각할 확률은? 날씨별로 나누어 생각하면 됩니다. // You are often late on rainy days and seldom on sunny ones. What about any day at all? Split by weather.
$ A: 60%, 불량 5%      B: 40%, 불량 10% || A: 60%, faulty 5%      B: 40%, faulty 10% :: 공장으로 바꿔 볼게요. A 상자에서 60퍼센트, B 상자에서 40퍼센트가 나오고 불량률이 서로 달라요. // Take a factory: sixty percent comes from A, forty from B, with different fault rates.
$ 0.6 × 0.05 = 0.03 :: 나무 그림의 가지를 따라 곱해요. A이면서 불량은 0.03. // Multiply along the branches: from A and faulty, 0.03.
$ 0.4 × 0.10 = 0.04 :: B이면서 불량은 0.04. // From B and faulty, 0.04.
$ P(불량) = 0.03 + 0.04 = 0.07 || P(faulty) = 0.03 + 0.04 = 0.07 :: 끝에서 불량인 가지를 모두 더하면 0.07, 7퍼센트입니다. // Add every branch that ends faulty: seven percent.
? 5퍼센트와 10퍼센트를 그냥 평균 내면 7.5퍼센트인데, 왜 다를까요? // Averaging five and ten gives 7.5. Why is it different?
: A에서 더 많이 나오니까요. 물건이 많이 나오는 쪽의 비율이 더 큰 힘을 가집니다. 무게를 달리한 평균인 셈이에요. // Because more items come from A, its rate counts more. It is a weighted average.
$ P(B) = P(A)P(B∣A) + P(A′)P(B∣A′) :: 공식은 이 나무 그림을 글로 쓴 것뿐이에요. // The formula is just the tree written out.
: 첫 가지들의 합은 꼭 1이어야 해요. 원인을 빠짐없이, 겹치지 않게 나누었는지 확인하세요. // The first branches must add to one. Check that the causes cover everything without overlapping.
: 100개나 1000개가 있다고 상상하면 더 쉬워요. 1000개 중 A의 불량 30개, B의 불량 40개, 모두 70개. // It helps to imagine a thousand items: thirty faulty from A, forty from B, seventy in all.
: 가지를 따라 곱하고, 끝에서 더한다. // Multiply along the branches, add at the ends.
# 베이즈 정리
: 탐정은 발자국을 보고 범인을 찾아요. 결과를 보고 원인을 거슬러 올라가는 것, 이것을 확률로 하는 방법이 베이즈 정리입니다. // A detective sees a footprint and works back to who made it. Going from effect to cause, with probabilities, is Bayes' theorem.
$ 1000개:   A 불량 30,    B 불량 40 || 1000 items:   A faulty 30,    B faulty 40 :: 앞의 공장이에요. 불량품이 하나 나왔습니다. 어느 상자에서 왔을까요? // The same factory. A faulty item turns up. Which box did it come from?
$ {30|70} = {3|7} ≈ 0.43 :: 불량품 70개 중 A의 것이 30개. 그러니 A일 확률은 7분의 3이에요. 이것이 베이즈 정리의 전부입니다! // Thirty of the seventy faulty ones are from A: three sevenths. That is all of Bayes' theorem!
$ P(A∣불량) = {0.6 × 0.05|0.6 × 0.05 + 0.4 × 0.10} = {0.03|0.07} || P(A∣faulty) = {0.6 × 0.05|0.6 × 0.05 + 0.4 × 0.10} = {0.03|0.07} :: 식으로 쓰면 원하는 가지를, 불량으로 끝나는 모든 가지의 합으로 나눈 것이에요. // As a formula: the branch you want over all branches ending faulty.
? 물건의 60퍼센트가 A에서 나왔는데 왜 43퍼센트로 줄었을까요? // Sixty percent came from A. Why has it dropped to 43?
: 불량이라는 소식을 들었으니까요. A는 불량이 적은 상자라, 불량품이라면 A일 가능성이 줄어드는 게 맞죠. 증거가 생각을 바꾼 거예요. // Because we heard it was faulty, and A makes fewer faults. The evidence changed our mind.
$ P(A∣B) ≠ P(B∣A) :: 가장 큰 함정은 둘을 섞는 거예요. A일 때 불량일 확률은 5퍼센트, 불량일 때 A일 확률은 43퍼센트. 전혀 다릅니다. // The biggest trap is swapping them. Faulty given A is five percent; A given faulty is 43 percent.
: 드문 병의 검사에서도 마찬가지예요. 검사가 정확해도 병이 아주 드물면, 양성이 나온 사람 대부분은 건강할 수 있습니다. // The same with tests for rare diseases. Even an accurate test gives mostly healthy positives if the disease is rare enough.
: 원인이 세 개여도 똑같아요. 분모에 가지가 하나 더 늘 뿐입니다. // With three causes, the denominator simply gains another branch.
: 결과에 닿는 가지만 남기고, 그 가운데 몫을 본다. // Keep only branches that reach the result, and take the share.
# 확률밀도함수
: 버스가 0분과 10분 사이에 와요. 정확히 3.0000분에 올 확률은? 0이에요. 이런 연속된 값에서는 점이 아니라 구간의 확률을 물어야 합니다. // A bus comes between zero and ten minutes. The chance of exactly 3.0000 minutes? Zero. With continuous values, ask about intervals.
$ P(a ≤ X ≤ b) = ∫[a, b] f(x) dx :: 그래서 곡선을 그리고 넓이로 확률을 나타내요. 이 곡선이 확률밀도함수입니다. // So draw a curve and let area be probability. That curve is the density function.
$ f(x) ≥ 0,     ∫ f(x) dx = 1 :: 조건은 두 가지. 음수가 아니고, 전체 넓이가 1. // Two conditions: never negative, and total area one.
$ f(x) = kx,  0 ≤ x ≤ 2:   ∫[0, 2] kx dx = 2k = 1   →   k = {1|2} :: 모르는 k는 넓이가 1이라는 것으로 구해요. 2분의 1입니다. // Find an unknown k from the total area: one half.
$ P(1 ≤ X ≤ 2) = [{x^2|4}]⟨1, 2⟩ = 1 − {1|4} = {3|4} :: 1과 2 사이일 확률은 넓이를 구해 4분의 3. // Between one and two, the area is three fourths.
? f의 값이 1보다 커도 될까요? // Can f be larger than one?
$ f(x) = 5,   0 ≤ x ≤ 0.2:   5 × 0.2 = 1 ✓ :: 돼요! 높이는 확률이 아니니까요. 폭이 좁으면 높이가 5여도 넓이는 1입니다. // Yes! Height is not probability. With a narrow width, a height of five still gives area one.
$ P(X ≤ 1) = P(X < 1) :: 한 점의 확률은 0이라 등호가 있든 없든 같아요. 이항분포 같은 셀 수 있는 경우와 다른 점입니다. // One point has probability zero, so the equals sign does not matter, unlike with countable cases.
: 함수가 구간마다 다르게 주어지면 적분도 나누어서 더해야 해요. 구간 밖에서는 0입니다. // If the function comes in pieces, integrate piece by piece. Outside its range it is zero.
: 확률은 곡선 아래 넓이, 전체는 1. // Probability is area under the curve, one in all.
# 평균, 중앙값, 최빈값
: 밀도함수 모양으로 나무판을 잘라 봐요. 손가락 하나로 받칠 수 있는 균형점이 평균, 넓이를 반으로 자르는 곳이 중앙값, 가장 높은 곳이 최빈값입니다. // Cut a density curve from wood. The balance point is the mean, the line halving the area is the median, and the tallest place is the mode.
$ E(X) = ∫ x f(x) dx :: 평균은 값에 밀도를 곱해 적분해요. 셀 수 있을 때 값 곱하기 확률을 더하던 것과 같습니다. // For the mean, multiply value by density and integrate, just like adding value times probability.
$ f(x) = {x|2}:   ∫[0, 2] {x^2|2} dx = [{x^3|6}]⟨0, 2⟩ = {4|3} :: 2분의 x에서는 3분의 4예요. x를 곱하는 것을 잊으면 언제나 1이 나와 버립니다. // Here it is four thirds. Forget the extra x and you always get one.
$ ∫[0, m] {x|2} dx = {m^2|4} = {1|2}   →   m = √(2) ≈ 1.41 :: 중앙값은 왼쪽 넓이가 2분의 1이 되는 곳. 루트 2입니다. // The median has half the area to its left: root two.
? 왜 0과 2의 한가운데인 1이 아닐까요? // Why not one, midway between zero and two?
: 오른쪽이 더 높아서 넓이가 오른쪽에 몰려 있으니까요. 자리의 가운데가 아니라 넓이의 가운데를 찾는 것입니다. // The right side is taller, so more area lies there. We want the middle of the area, not of the axis.
$ x = 2 :: 최빈값은 가장 높은 곳, 여기서는 오른쪽 끝인 2예요. 곡선이면 미분해서 찾고, 끝점도 꼭 비교하세요. // The mode is the peak, here the right end, two. For a curve, differentiate, and always compare endpoints.
$ E(X^2) = ∫[0, 2] {x^3|2} dx = 2,    Var(X) = 2 − ({4|3})^2 = {2|9} :: 분산은 제곱의 평균 빼기 평균의 제곱. 9분의 2입니다. // Variance: mean of squares minus square of the mean, two ninths.
$ 평균 1.33 < 중앙값 1.41 < 최빈값 2 || mean 1.33 < median 1.41 < mode 2 :: 왼쪽으로 꼬리가 긴 모양이라 평균이 꼬리 쪽으로 끌려갔어요. // The tail is on the left, so the mean is pulled that way.
: 평균은 균형점, 중앙값은 넓이의 반, 최빈값은 꼭대기. // Mean balances, median halves the area, mode is the peak.`;
  W.ib5 = `
# 적분인자의 원리
: 흩어진 퍼즐 조각 두 개를 붙여 주는 풀이 있다면 얼마나 좋을까요? 적분인자는 미분방정식에 바르는 풀이에요. // Wouldn't it be nice to have glue for two loose puzzle pieces? An integrating factor is glue for differential equations.
$ y′ + 3y = x :: 이 식은 y와 x가 더해져 있어서 갈라놓을 수가 없어요. 변수분리가 안 됩니다. // Here x and y are added together, so they cannot be separated.
$ (Iy)′ = Iy′ + I′y :: 그런데 곱의 미분을 떠올려 보세요. 항이 두 개, y 프라임과 y가 하나씩 있죠. 왼쪽과 닮았어요! // But recall the product rule: two terms, one with y prime and one with y. It looks like our left side!
$ Iy′ + 3Iy   ↔   Iy′ + I′y :: 양쪽에 I를 곱했을 때 딱 곱의 미분이 되려면, I 프라임이 3I여야 합니다. // Multiply by I. To be exactly a product rule, I prime must be three I.
? 미분해서 자기의 3배가 되는 함수는 무엇일까요? // What function's derivative is three times itself?
$ I = e^(3x) :: e의 3x제곱이죠! 이것이 적분인자예요. // E to the three x! That is the integrating factor.
$ I = e^(∫P dx) :: 3 대신 P가 있으면 지수에 P의 적분이 들어갑니다. 미분하면 P가 내려오니까요. // With P in place of three, put its integral in the exponent, so that P comes down when you differentiate.
$ e^(3x)y′ + 3e^(3x)y = (e^(3x)y)′ ✓ :: 확인해 보면 정말 한 덩어리가 됐어요. // Check: it really becomes one piece.
$ P = {2|x}   →   I = e^(2 ln x) = x^2 :: P가 x분의 2라면 e의 2 ln x제곱, 로그가 풀려 x 제곱이 됩니다. 2x라고 하지 않도록 조심하세요. // If P is two over x, the log unwinds to x squared. Not two x.
: 지수를 적분할 때는 C를 붙이지 않아도 돼요. 풀은 한 종류만 있으면 되니까요. // No need for C in that exponent. One kind of glue is enough.
: e의 P 적분 제곱을 곱하면 왼쪽이 한 덩어리. // Multiply by e to the integral of P and the left becomes one piece.
# 적분인자로 푸는 순서
: 이제 요리 순서를 정해 봐요. 네 걸음이면 어떤 1차 선형방정식도 풀립니다. // Now the recipe. Four steps solve any first-order linear equation.
$ y′ + 2y = 6 :: 첫 걸음은 표준형. y 프라임 앞이 1이고, y가 있는 항은 왼쪽에. 이 식은 벌써 되어 있네요. // Step one, standard form: a one before y prime, with the y term on the left. Already done here.
$ I = e^(2x) :: 둘째, 적분인자. 2를 적분해 e의 2x제곱. // Step two, the factor: e to the two x.
$ (e^(2x)y)′ = 6e^(2x) :: 셋째, 양쪽에 곱해요. 오른쪽에도 꼭 곱해야 합니다. 여기서 많이 잊어요. // Step three, multiply both sides. Many forget the right side.
$ e^(2x)y = 3e^(2x) + C :: 넷째, 적분하고 C를 붙이고, // Step four, integrate and add C,
$ y = 3 + Ce^(−2x) :: 적분인자로 나누면 끝! // then divide by the factor. Done!
? C를 마지막에 붙여서 y는 3 더하기 C라고 하면 왜 안 될까요? // Why can't we add C at the very end?
: 나누면서 C도 함께 나뉘어 e의 빼기 2x제곱이 붙어야 하거든요. 나중에 붙이면 그것이 빠져 다른 함수가 됩니다. // C must be divided too, which attaches e to the negative two x. Added later, you get a different function.
$ x → ∞:   y → 3 :: 답의 뜻도 보세요. 시간이 흐르면 뒤가 사라져 언제나 3으로 가요. y가 3이면 y 프라임이 0이니 딱 맞죠. // Look at the meaning: the second part fades, so everything heads to three, where y prime is zero.
$ xy′ + 2y = x^3   →   y′ + {2|x}y = x^2 :: y 프라임 앞에 x가 있으면 먼저 나누어 표준형으로 만들어야 해요. 그냥 2를 적분하면 틀립니다. // If there is an x before y prime, divide first. Integrating just the two would be wrong.
$ y(0) = 5   →   3 + C = 5   →   C = 2 :: 조건이 있으면 마지막에 넣어 C를 구합니다. // With a condition, substitute it at the end for C.
: 표준형, 적분인자, 한 덩어리, 적분하고 나누기. // Standard form, factor, one piece, integrate and divide.
# 동차형
: 사진을 두 배로 키워도 얼굴의 비율은 그대로예요. 기울기가 x와 y의 크기가 아니라 비율에만 달린 방정식이 동차형입니다. // Double a photo and the proportions stay. In a homogeneous equation, the slope depends only on the ratio of y to x.
$ y′ = {x + y|x} = 1 + {y|x} :: x로 나누어 보면 정말 x분의 y만 남아요. // Divide by x and only y over x remains.
? 이 비율에 이름을 붙이면 어떻게 될까요? // What if we give this ratio a name?
$ v = {y|x}   →   y = vx :: v라고 해요. 그러면 y는 v x입니다. // Call it v, so y is v x.
$ y′ = v + xv′ :: v도 x에 따라 변하니 곱의 미분을 해야 해요. y 프라임을 v라고만 쓰는 실수를 조심하세요. // V changes with x as well, so use the product rule. Do not write just v.
$ v + xv′ = 1 + v   →   xv′ = 1 :: 넣으면 v가 지워지고, 갈라놓을 수 있는 식이 되었어요! // Substitute: the v cancels, and it can now be separated!
$ dv = {1|x} dx   →   v = ln x + C :: 적분하면 v는 ln x 더하기 C. // Integrate: v is the log of x plus C.
$ y = x(ln x + C) :: 마지막에 v를 x분의 y로 돌려놓으면 답입니다. 여기서 멈추지 말고 꼭 y로 바꾸세요. // Finally turn v back into y over x. Do not stop at v.
$ y′ = {x^2 + y^2|xy} = {1 + v^2|v} :: 모든 항의 차수가 같으면 동차형이에요. 위도 이차, 아래도 이차. x 제곱으로 나누면 v만 남습니다. // If every term has the same degree, it is homogeneous. Divide by x squared and only v remains.
$ y′ = x + y ✗ :: 이건 비율로 쓸 수 없으니 동차형이 아니에요. 적분인자를 써야 합니다. // This cannot be written with the ratio, so it is not homogeneous. Use an integrating factor.
: 비율에 v라는 이름을 붙이면 변수가 갈라진다. // Name the ratio v and the variables separate.
# 알맞은 방법 고르기
: 나사를 망치로 박으면 안 되겠죠. 미분방정식도 풀기 전에 생김새를 보고 연장을 골라야 해요. 물어볼 것은 세 가지입니다. // Do not hammer a screw. Look at the equation before choosing a tool. Ask three questions.
$ y′ = xy   →   {1|y} dy = x dx :: 첫째, 가를 수 있나? y끼리 x끼리 곱으로 나뉘면 변수분리. 가장 쉬우니 먼저 물어봐요. // First, can it be separated? If it splits into a product, separate. It is the easiest, so ask it first.
$ y′ + P(x)y = Q(x) :: 둘째, y가 1차인가? y 제곱이나 사인 y 없이 이렇게 쓸 수 있으면 적분인자입니다. // Second, is it linear in y, with no y squared or sine y? Then use an integrating factor.
$ y′ = f({y|x}) :: 셋째, 비율로만 쓸 수 있나? 그러면 y는 v x로 바꿔요. // Third, does it use only the ratio y over x? Then substitute y equals v x.
? y 프라임은 x 더하기 y는 어느 쪽일까요? // Which is y prime equals x plus y?
$ y′ − y = x   →   I = e^(−x) :: 더하기라 가를 수 없지만 y는 1차니 적분인자예요. y를 왼쪽으로 옮기면 P는 빼기 1입니다. // A sum cannot be separated, but it is linear, so an integrating factor. Move y left, and P is negative one.
$ y = −x − 1 + Ce^x :: 풀면 이렇게 되고, // The solution is this,
$ y′ = −1 + Ce^x = x + y ✓ :: 미분해서 넣어 보면 맞아요. 어떤 방법을 썼든 검산은 언제나 할 수 있습니다. // and substituting it back works. Whatever the method, you can always check.
$ xy′ = x + y :: 두 가지로 풀리는 식도 있어요. 이건 1차이기도 하고 동차형이기도 합니다. 편한 쪽을 고르세요. // Some fit two methods. This is both linear and homogeneous. Choose whichever is easier.
$ y₁ = y₀ + h × f(x₀, y₀) :: 어느 것도 아니면 오일러 방법으로 어림해요. // If none fits, estimate with Euler's method.
: 가를 수 있나, 1차인가, 비율인가, 차례로 묻는다. // Separable? Linear? A ratio? Ask in that order.`;
  W.ib6 = `
# 복리
: 눈덩이가 구르면 붙은 눈에 또 눈이 붙죠. 이자에 이자가 붙는 것이 복리예요. 이자를 꺼내지 않고 두면 저절로 구릅니다. // A rolling snowball picks up snow on its snow. Compound interest is interest on interest. Leave it alone and it rolls by itself.
$ 2000 × 1.05 = 2100 :: 2000달러를 연 5퍼센트로 맡기면 1년 뒤 2100. // Two thousand dollars at five percent becomes 2100 after a year.
$ 2100 × 1.05 = 2205 :: 다음 해에는 2100에 이자가 붙어 2205예요. 첫해보다 5달러 더 붙었죠. 이자의 이자입니다. // Next year interest is on 2100: 2205. The extra five dollars is interest on interest.
$ FV = PV × (1 + i)^(N) :: 그래서 한 기간의 이율과 기간의 수, 둘만 알면 끝이에요. // So all you need are the rate per period and the number of periods.
? 연 12퍼센트를 매달 계산한다면 매달 12퍼센트가 붙을까요? // Twelve percent a year, compounded monthly: is it twelve percent each month?
$ i = {12%|12} = 1%,    N = 12 × 2 = 24 :: 아니에요. 12로 나누어 한 달에 1퍼센트, 대신 2년이면 24번입니다. 나누기와 곱하기를 함께 해야 해요. // No. Divide: one percent a month, but 24 times in two years. Divide one, multiply the other.
$ FV = PV × (1 + {r|100k})^(kn) :: IB 공식은 이 두 가지를 한 번에 쓴 거예요. // The IB formula does both at once.
$ 1.01^12 = 1.1268   →   12.68% :: 매달 1퍼센트씩 열두 번이면 12퍼센트가 아니라 12.68퍼센트. 자주 계산할수록 조금 더 커집니다. // One percent twelve times is 12.68 percent, not twelve. More frequent compounding gives a little more.
$ N, I%, PV, PMT, FV, P/Y, C/Y :: 계산기의 금융 기능을 쓸 때는 부호를 조심하세요. 내 주머니에서 나간 돈은 음수, 들어온 돈은 양수예요. // On the calculator's finance app, mind the signs: money leaving your pocket is negative, money arriving is positive.
$ {72|6} = 12 :: 재미있는 요령 하나. 72를 이율로 나누면 두 배가 되는 햇수가 나와요. 6퍼센트면 12년쯤입니다. // A fun trick: 72 over the rate gives the years to double. At six percent, about twelve.
: 한 기간의 이율과 기간의 수, 둘만 맞춘다. // Match the rate per period with the number of periods.
# 실질 이자율과 감가상각
: 통장의 돈이 6퍼센트 늘었는데 빵값도 6퍼센트 올랐다면 살 수 있는 빵의 수는 그대로예요. 진짜로 늘어난 것은 얼마일까요? // Your savings grew six percent, but bread also rose six percent. You can buy the same bread. What really grew?
$ 6% − 2.5% = 3.5% :: 이율에서 물가 상승률을 빼면 실질 이자율이에요. 살 수 있는 힘이 3.5퍼센트 늘어난 것입니다. // Interest minus inflation is the real rate. Your buying power grew by about 3.5 percent.
$ {1.06|1.025} − 1 ≈ 3.41% :: 정확하게는 나누기지만, 이율이 작으면 빼기로 충분히 가까워요. IB에서는 빼기를 씁니다. // Strictly you divide, but for small rates subtracting is close enough, and IB does that.
$ 1% − 3% = −2% :: 물가가 더 빨리 오르면 음수가 돼요. 통장의 숫자는 늘어도 살 수 있는 것은 줄어듭니다. // If prices rise faster, it is negative: the number grows but buys less.
: 이번에는 줄어드는 돈이에요. 새 자동차는 사는 순간부터 값이 떨어지죠. 이것이 감가상각입니다. // Now shrinking value. A new car loses value from day one: depreciation.
$ 20000 × 0.85 = 17000 :: 해마다 15퍼센트씩 떨어지면 85퍼센트가 남아요. // Losing fifteen percent leaves 85 percent.
? 3년이면 45퍼센트가 떨어질까요? // After three years, is it down 45 percent?
$ 20000 × 0.85^3 ≈ 12283 :: 아니에요. 줄어든 값에서 또 15퍼센트니 39퍼센트쯤만 떨어집니다. 빼지 말고 곱하세요. // No. Each fifteen percent is of a smaller value, so about 39 percent. Multiply, do not add up.
$ V = P(1 − {r|100})^n :: 공식은 복리에서 더하기가 빼기로 바뀐 것뿐이에요. // The formula is compound interest with a minus.
$ 0.85^n < 0.5   →   n > 4.27   →   5 :: 언제 반값 아래로 떨어지는지는 로그나 계산기로 구해요. 5년째에 그렇게 됩니다. // For when it falls below half, use logs or a calculator: in the fifth year.
: 실질은 이율 빼기 물가, 줄어들 때는 1 빼기 r을 거듭 곱한다. // Real rate: interest minus inflation. Shrinking: keep multiplying by one minus r.
# 연금
: 해마다 생일에 100달러씩 저금해요. 먼저 넣은 돈은 오래 자라고 나중에 넣은 돈은 조금 자라죠. 모두 더하면 얼마일까요? // Save a hundred dollars every birthday. Early money grows longer, late money less. What is the total?
$ 100 × 1.1^2 = 121 :: 연 10퍼센트로 해마다 연말에 세 번 넣는다고 해요. 첫 번째 돈은 2년 자라 121. // At ten percent, three year-end deposits. The first grows for two years: 121.
$ 100 × 1.1 = 110,     100 :: 두 번째는 1년 자라 110, 마지막은 막 넣어서 그대로 100이에요. // The second grows one year, 110. The last has just gone in: a hundred.
$ 121 + 110 + 100 = 331 :: 모두 331달러. // In all, 331 dollars.
? 이 세 수는 어떤 수열일까요? // What kind of sequence are these?
$ 100, 110, 121   →   r = 1.1 :: 등비수열이에요! 그래서 합 공식을 쓸 수 있습니다. // Geometric! So we can use the sum formula.
$ FV = 100 × {1.1^3 − 1|0.1} = 100 × 3.31 = 331 ✓ :: 공식에 넣어도 331. 넣는 돈 곱하기, 1 더하기 i의 n제곱 빼기 1, 나누기 i예요. // The formula gives 331 as well: payment times one plus i to the n, minus one, over i.
$ 300   →   이자 31 || 300   →   interest 31 :: 실제로 넣은 돈은 300이니 이자는 31달러입니다. // You put in three hundred, so the interest is 31.
$ 331 × 1.1 = 364.1 :: 연초에 넣으면 모든 돈이 1년씩 더 자라니 1.1을 한 번 더 곱해요. 문제에서 연말인지 연초인지 꼭 확인하세요. // If deposits come at the start of each year, everything grows one more year: multiply by 1.1. Check which it is.
: 스무 살부터 10년만 저금한 사람이 서른 살부터 30년 저금한 사람과 비슷해지는 일도 있어요. 일찍 시작하는 것이 가장 큰 힘입니다. // Someone who saves for only ten years from age twenty can end up near someone who saves thirty years from age thirty. Starting early is the greatest power.
: 저마다 자란 만큼 키워서 더하면 등비수열의 합. // Grow each deposit and add: a geometric sum.
# 대출과 상환표
: 8000달러를 빌려 매달 500달러씩 갚아요. 그럼 첫 달에 빚이 500달러 줄어들까요? 아쉽게도 아니에요. // Borrow 8000 and repay 500 a month. Does the debt fall by five hundred in the first month? Sadly, no.
$ 8000 × 0.015 = 120 :: 한 달 이율이 1.5퍼센트면 이자가 먼저 120달러. // At 1.5 percent a month, interest comes first: 120.
$ 500 − 120 = 380 :: 500에서 이자를 내고 남은 380만 빚을 줄여요. // Only the remaining 380 reduces the debt.
$ 8000 − 380 = 7620 :: 그래서 첫 달 뒤 남은 빚은 7620달러입니다. // So 7620 is left.
? 다음 달 이자는 똑같을까요? // Is next month's interest the same?
$ 7620 × 0.015 = 114.30,    500 − 114.30 = 385.70 :: 빚이 줄었으니 이자도 줄어요. 그만큼 원금을 더 갚습니다. 처음에는 천천히, 뒤로 갈수록 빨리 줄어들죠. // The debt is smaller, so the interest is too, and more goes to the debt. Slow at first, faster later.
: 이것을 달마다 한 줄씩 적은 것이 상환표예요. 이자, 원금, 남은 빚 세 칸이면 됩니다. // Writing this month by month is an amortization table: interest, principal, balance.
$ PV = PMT × {1 − (1 + i)^(−n)|i} :: 갚을 돈들을 지금의 값으로 되돌려 더한 것이 빌린 돈과 같다는 공식이에요. 대개 계산기로 매달 낼 돈을 구합니다. // The payments, brought back to today's value, equal the loan. A calculator usually finds the payment.
$ 총이자 = 낸 돈 − 빌린 돈 || total interest = paid − borrowed :: 이자를 모두 얼마 냈는지는 낸 돈을 모두 더해 빌린 돈을 빼면 돼요. // For the total interest, add all payments and subtract the loan.
: 기간을 길게 하면 매달 내는 돈은 줄지만 이자를 훨씬 많이 내게 됩니다. 어른이 되면 꼭 필요한 지식이에요. // A longer loan lowers each payment but costs far more interest. A lesson you will really need.
: 이자 먼저, 나머지가 원금, 빚이 줄수록 이자도 준다. // Interest first, the rest to the debt, and less debt means less interest.`;
  W.ib7 = `
# 경계선은 수직이등분선
: 편의점이 두 개 있어요. 더 가까운 곳으로 간다면, 어디까지가 A의 손님이고 어디부터가 B의 손님일까요? 그 경계를 그어 봅시다. // Two shops. If everyone goes to the nearer one, where do A's customers end and B's begin? Let's draw the border.
$ PA = PB :: 경계 위에서는 두 곳까지의 거리가 똑같아요. 그런 점들을 모으면 두 점 사이를 똑바로 가르는 수직이등분선이 됩니다. // On the border the distances are equal. Those points form the perpendicular bisector.
$ A(0, 0),  B(4, 2):   (2, 1) :: 첫째, 가운데 점을 구해요. 2 콤마 1. // First, the midpoint: two comma one.
$ m = {2|4} = {1|2} :: 둘째, 두 점을 이은 선의 기울기는 2분의 1. // Second, the slope joining them: one half.
? 직각인 선의 기울기는 얼마일까요? // What is the slope at right angles?
$ m′ = −2 :: 뒤집고 부호를 바꿔 빼기 2예요. 하나만 하면 직각이 되지 않습니다. // Flip it and change the sign: negative two. You must do both.
$ y − 1 = −2(x − 2)   →   y = −2x + 5 :: 셋째, 가운데 점을 지나게 식을 써요. A나 B를 지나게 하면 틀립니다. // Third, write the line through the midpoint, not through A or B.
$ (2.5, 0):   PA = 2.5,   PB = √(1.5^2 + 2^2) = 2.5 ✓ :: 선 위의 점 하나로 확인해 보면 두 거리가 정말 같아요. // Test a point on it: both distances match.
$ A(1, 3),  B(7, 3):   x = 4 :: 두 점의 높이가 같으면 경계는 똑바로 선 직선이에요. 기울기를 0으로 뒤집을 수 없으니 그림으로 바로 답하세요. // If the points are level, the border is vertical. You cannot flip zero, so read it from the picture.
$ (x − 0)^2 + (y − 0)^2 = (x − 4)^2 + (y − 2)^2 :: 거리의 식을 그대로 써서 정리해도 같은 직선이 나옵니다. 제곱이 양쪽에서 지워지거든요. // Setting the distances equal gives the same line, since the squares cancel.
: 가운데 점을 지나고, 뒤집고 부호 바꾼 기울기. // Through the midpoint, with the slope flipped and negated.
# 다이어그램 읽기
: 기린의 무늬나 잠자리 날개를 떠올려 보세요. 작은 방으로 나뉜 모습이 보로노이 다이어그램과 아주 닮았답니다. // Think of a giraffe's coat or a dragonfly's wing. Those little cells look much like a Voronoi diagram.
: 점마다 자기 땅이 하나씩 있어요. 그 땅 안에서는 그 점이 가장 가깝습니다. 점을 사이트, 땅을 셀이라고 불러요. // Each point owns a region where it is the nearest. The points are sites, the regions cells.
$ A(0, 0),  B(6, 1),  C(2, 6),   P(3, 2) :: P는 누구의 땅에 있을까요? 거리를 재 봅시다. // In whose cell is P? Measure.
$ PA^2 = 13,    PB^2 = 9 + 1 = 10,    PC^2 = 1 + 16 = 17 :: 루트는 씌우지 않고 제곱으로만 비교해도 돼요. 10이 가장 작으니 B의 땅입니다. // Compare squares, no roots needed. Ten is smallest, so B's cell.
? 땅의 경계선 위에 있는 점은 어떨까요? // What about a point on a border?
$ 변: 둘과 같은 거리      꼭짓점: 셋과 같은 거리 || edge: equal from two      vertex: equal from three :: 변 위에서는 두 사이트까지 거리가 같고, 변이 만나는 꼭짓점에서는 세 사이트까지 거리가 같아요. // On an edge, two sites are equally near; at a vertex, three.
$ B: 24°   →   P: 24° :: 온도를 모르는 곳은 그 땅 주인의 값을 빌려 써요. 가장 가까운 관측소의 온도를 쓰는 것, 최근접 이웃 보간이라고 합니다. // Where the temperature is unknown, borrow the owner's value. That is nearest neighbour interpolation.
: 그래서 경계를 넘는 순간 값이 갑자기 뛰어요. 실제 기온은 그렇지 않으니 이 방법의 약점입니다. // So the value jumps at each border. Real temperatures do not, which is a weakness.
: 새 사이트가 들어오면 둘레의 땅만 조금씩 떼어 주고, 먼 곳은 그대로예요. // Add a new site and only its neighbours give up land; far cells are unchanged.
: 19세기 런던의 의사 존 스노는 이런 생각으로 콜레라 환자들이 한 펌프 둘레에 모여 있다는 것을 밝혀냈습니다. // In nineteenth-century London, the doctor John Snow used this idea to show that cholera cases gathered around one water pump.
: 칸은 가장 가까운 땅, 변은 둘, 꼭짓점은 셋과 같은 거리. // Cell, nearest; edge, equal from two; vertex, equal from three.
# 꼭짓점과 새로운 점
: 쓰레기장을 지어야 하는데 모두가 자기 마을에서 멀기를 바라요. 모든 마을에서 가장 먼 곳은 어디일까요? 이것을 유독 폐기물 문제라고 부릅니다. // A dump must be built, and every town wants it far away. Where is farthest from them all? This is the toxic waste problem.
$ A(0, 0),  B(6, 0),  C(0, 8) :: 세 마을이 있어요. // Three towns.
$ x = 3,    y = 4 :: A와 B의 경계선은 x는 3, A와 C의 경계선은 y는 4. // The border of A and B is x equals three; of A and C, y equals four.
$ (3, 4) :: 두 선이 만나는 3 콤마 4가 꼭짓점이에요. // They meet at three comma four: the vertex.
$ √(9 + 16) = 5,   √(9 + 16) = 5,   √(9 + 16) = 5 ✓ :: 세 마을까지의 거리가 모두 5. 세 점을 지나는 원의 중심이기도 합니다. // All three distances are five. It is also the centre of the circle through them.
? 세 번째 경계선, B와 C의 경계도 이 점을 지날까요? // Does the third border, between B and C, pass through it too?
: 꼭 지나요. A와 B까지가 같고 A와 C까지가 같으면, B와 C까지도 같을 수밖에 없으니까요. 그래서 두 개만 구하면 됩니다. // It must. Equal from A and B, and from A and C, means equal from B and C. So two borders are enough.
$ r₁ = 5,   r₂ = 6.2,   r₃ = 4.8   →   6.2 :: 꼭짓점이 여러 개면 각각 가장 가까운 마을까지의 거리를 구해서, 그 가운데 가장 큰 곳을 고릅니다. // With several vertices, find each one's distance to its nearest town and choose the largest.
: 주의할 점은 가장 먼 마을이 아니라 가장 가까운 마을까지의 거리를 비교한다는 것이에요. 누구에게도 가까우면 안 되니까요. // Compare distances to the nearest town, not the farthest, because it must not be close to anyone.
: 지도의 가장자리가 더 멀 수도 있어요. 문제에 범위가 있으면 경계도 확인하세요. 새 가게를 낼 가장 빈 자리를 찾을 때도 같은 방법을 씁니다. // The edge of the map may be even farther, so check the boundary too. The same method finds the emptiest spot for a new shop.
: 경계선 두 개가 만나면 꼭짓점, 가장 먼 꼭짓점이 새 자리. // Two borders meet at a vertex; the most distant vertex is the new spot.
# 사다리꼴 공식
: 호수의 넓이를 재고 싶은데 가장자리가 구불구불해요. 일정한 간격으로 폭을 재고 그 사이를 사다리꼴로 채우면 됩니다. // You want a lake's area, but its shore is curved. Measure widths at equal steps and fill the gaps with trapezoids.
$ 2,  3,  6,  11     h = 1 :: 간격 1마다 잰 높이예요. 높이가 네 개니 사다리꼴은 세 개입니다. // Heights at steps of one. Four heights make three trapezoids.
$ {1|2}(2 + 3) + {1|2}(3 + 6) + {1|2}(6 + 11) = 2.5 + 4.5 + 8.5 = 15.5 :: 하나하나 더하면 15.5. // One by one: 15.5.
? 그런데 3과 6은 몇 번 쓰였나요? // How many times were three and six used?
$ {h|2}(2 + 11 + 2(3 + 6)) = {1|2}(13 + 18) = 15.5 ✓ :: 두 번씩이에요. 왼쪽 사다리꼴에서 한 번, 오른쪽에서 한 번. 그래서 공식에서 가운데는 두 배, 양 끝은 한 번입니다. // Twice each, once on the left and once on the right. So middle values double and the ends count once.
$ h = {b − a|n} :: 간격 h는 구간의 길이를 사다리꼴의 수로 나눠요. 높이의 수로 나누면 안 됩니다. 높이는 사다리꼴보다 하나 많아요. // The step is the length over the number of trapezoids, not of heights. There is always one more height.
$ ∪: 크게      ∩: 작게 || ∪: too big      ∩: too small :: 그릇처럼 휘면 사다리꼴의 윗변이 곡선 위로 지나가니 크게 나오고, 언덕처럼 휘면 작게 나와요. // On a bowl the slanted tops lie above the curve, so too big; on a hill, too small.
$ y = x^2 + 2:   ∫[0, 3] (x^2 + 2) dx = 15 :: 이 높이들은 x 제곱 더하기 2의 값이에요. 진짜 넓이는 15니 0.5만큼 크게 나왔네요. // These heights come from x squared plus two. The true area is fifteen, so we are half a unit over.
$ {15.5 − 15|15} × 100% ≈ 3.3% :: 퍼센트 오차는 차이를 진짜 값으로 나눕니다. // For percentage error, divide the gap by the true value.
: 간격을 좁힐수록 정확해져요. 식을 몰라도 잰 값만 있으면 된다는 것이 가장 큰 장점입니다. // Smaller steps are more accurate. Best of all, you need only measurements, not a formula.
: 양 끝은 한 번, 가운데는 두 번, 그리고 h의 절반. // Ends once, middles twice, times half of h.`;
  W.ib8 = `
# 적합도 검정의 준비
: 친구가 가져온 주사위가 수상해요. 60번 던져 보고 공정한지 판단하려면, 먼저 공정하다면 어떻게 나올지를 알아야 합니다. // A friend's die looks suspicious. Before judging sixty rolls, we need to know what a fair die would give.
$ H₀: 주사위는 공정하다 || H₀: the die is fair :: 귀무가설은 "자료가 말한 분포를 따른다"예요. // The null says the data follow the stated distribution.
$ E = 60 × {1|6} = 10 :: 공정하다면 눈마다 10번씩. 기대도수는 전체 곱하기 확률입니다. // If fair, ten of each. Expected count is total times probability.
$ 자유도 = 6 − 1 = 5 || df = 6 − 1 = 5 :: 자유도는 칸의 수 빼기 1. // Degrees of freedom: cells minus one.
? 왜 하나를 뺄까요? // Why take one away?
: 다섯 눈의 횟수를 알면 여섯 번째는 60에서 빼서 저절로 나오니까요. 자유로운 칸은 다섯 개뿐이에요. // Know five counts and the sixth follows from sixty. Only five are free.
$ N(70, 10):   P(60 ≤ X < 70) = 0.3413   →   E = 200 × 0.3413 = 68.3 :: 정규분포를 따르는지도 볼 수 있어요. 구간의 확률을 구해 전체 200을 곱하면 됩니다. 소수여도 반올림하지 마세요. // It works for a normal distribution as well: find each interval's probability and multiply by the total. Keep the decimals.
: 이때 양 끝은 "50 미만"과 "90 이상"처럼 끝까지 열어 두어야 확률의 합이 1이 됩니다. // Leave the end intervals open, such as "below fifty" and "ninety or more", so the probabilities add to one.
$ E: 3, 7   →   10 :: 기대도수가 5보다 작은 칸은 옆 칸과 합쳐요. 그러면 칸이 줄었으니 자유도도 다시 세야 합니다. // Merge any cell expected below five with its neighbour, then count the degrees of freedom again.
: 자료에서 평균 같은 값을 어림해서 썼다면 그 수만큼 자유도를 더 빼는데, 문제에서 값을 주었다면 뺄 필요가 없어요. // If you estimated a value such as the mean from the data, subtract one more for each. If it was given, do not.
: n 곱하기 p, 칸 빼기 1, 5보다 작으면 합치기. // N times p, cells minus one, merge below five.
# χ² 계산과 결정
: 기대한 표와 진짜 표가 얼마나 다른지 점수를 매길 차례예요. // Time to score how far the real table is from the expected one.
$ O: 12, 8      E: 10, 10 :: 동전을 20번 던져 앞면 12, 뒷면 8. 기대는 10씩이죠. // Twenty tosses: twelve heads and eight tails, with ten of each expected.
$ {(12 − 10)^2|10} + {(8 − 10)^2|10} = 0.4 + 0.4 = 0.8 :: 차이를 제곱해 기대로 나누고 더하면 0.8이에요. // Square the differences, divide by the expected, and add: 0.8.
? 0.8이면 이상한 동전일까요? // Does 0.8 mean the coin is unfair?
$ df = 1,  5%:   3.84 :: 자유도 1, 유의수준 5퍼센트의 기각값은 3.84. // With one degree of freedom at five percent, the critical value is 3.84.
$ 0.8 < 3.84   →   기각하지 못함 || 0.8 < 3.84   →   do not reject :: 한참 작으니 공정하지 않다고 할 근거가 부족합니다. // Far below, so not enough evidence that it is unfair.
$ χ^2 > 기각값   ⇔   p-값 < 유의수준 || χ^2 > critical value   ⇔   p-value < level :: 판단하는 방법은 두 가지인데 언제나 같은 답이 나와요. 하나는 크면 기각, 하나는 작으면 기각이라 헷갈리지 마세요. // Two ways to decide always agree. One rejects when large, the other when small, so do not mix them up.
$ 120, 80   →   4 + 4 = 8 > 3.84 :: 같은 비율이라도 200번 중 120번이라면 8이 되어 기각이에요. 많이 던질수록 작은 치우침도 드러납니다. // The same ratio in two hundred tosses gives eight: reject. More tosses reveal small unfairness.
: 계산기를 쓸 때는 기대도수 목록과 자유도를 직접 넣어야 해요. 자유도를 틀리면 p값이 통째로 틀립니다. // On a calculator you must enter the expected list and the degrees of freedom. A wrong one spoils the p-value.
: 결론은 상황으로 쓰세요. "이 동전이 공정하지 않다고 할 충분한 증거가 없다." 공정하다고 증명된 것은 아니에요. // Conclude in context: "There is not enough evidence that the coin is unfair." It is not proven fair.
: 차이의 제곱 나누기 기대를 모두 더해, 기각값보다 크면 기각. // Add difference squared over expected; above the critical value, reject.
# 순위 매기기
: 달리기에서 두 명이 동시에 2등으로 들어왔어요. 2등과 3등 중 누구에게 어떤 순위를 줄까요? 통계에서는 사이좋게 나눕니다. // Two runners tie for second. Who gets second and who gets third? In statistics, they share.
$ 50, 40, 40, 30 :: 큰 것부터 1등이라고 해요. // The largest ranks first.
$ 1,  ?,  ?,  4 :: 50은 1등, 30은 4등. 40 두 개가 2등과 3등의 자리를 차지했죠. // Fifty is first and thirty fourth. The two forties take places two and three.
$ {2 + 3|2} = 2.5 :: 차지한 자리의 평균, 2.5를 둘 다에게 줍니다. // Both get the average of those places, 2.5.
? 그럼 다음 30은 3등일까요, 4등일까요? // Then is thirty third or fourth?
$ 1,  2.5,  2.5,  4 :: 4등이에요. 2등과 3등 자리는 이미 쓰였으니 건너뜁니다. // Fourth. Places two and three are already used.
$ 1 + 2.5 + 2.5 + 4 = 10 = {4 × 5|2} ✓ :: 순위의 합은 언제나 1부터 n까지의 합과 같아요. 공평하게 나누었으니까요. 최고의 검산입니다. // Ranks always add to the sum from one to n, because sharing keeps the total. The best check.
$ 40, 40, 40   →   {2 + 3 + 4|3} = 3 :: 셋이 같으면 세 자리의 평균이에요. // For three equal values, average three places.
: 순위를 쓰면 정보가 조금 사라지지만 좋은 점도 있어요. 백만장자 한 명이 끼어 있어도 순위로는 그냥 1등일 뿐이라, 튀는 값에 흔들리지 않습니다. // Ranks lose some detail, but one millionaire is simply first, so outliers do little harm.
: 두 자료를 비교할 때는 같은 방향으로 매겨야 해요. 하나는 큰 것부터, 하나는 작은 것부터 하면 부호가 뒤집힙니다. // When comparing two lists, rank both the same way, or the sign flips.
: 같은 값은 자리의 평균, 다음은 건너뛰기, 합으로 검산. // Ties share the average, skip ahead, and check the sum.
# 스피어만 순위상관계수
: 심사위원 두 명이 노래 네 곡에 순위를 매겼어요. 두 사람의 취향이 얼마나 비슷할까요? 점수가 아니라 순위로 보는 상관입니다. // Two judges rank four songs. How alike are their tastes? This is correlation using ranks, not scores.
$ 1, 2, 3, 4      2, 1, 4, 3 :: 두 사람의 순위예요. // Their rankings.
$ d:   −1, 1, −1, 1   →   Σd^2 = 4 :: 순위의 차이를 구해 제곱하고 더하면 4. // Take the differences, square and add: four.
$ rₛ = 1 − {6 × 4|4 × 15} = 1 − 0.4 = 0.6 :: 공식에 넣으면 0.6. 꽤 비슷하네요. 1에서 빼는 것을 잊지 마세요. // The formula gives 0.6: fairly similar. Remember to subtract from one.
? 순위가 완전히 똑같다면 얼마일까요? // What if the rankings are identical?
$ Σd^2 = 0   →   rₛ = 1 :: 차이가 모두 0이니 1이에요. 정반대면 빼기 1이 됩니다. // All differences are zero, so one. Exact opposites give negative one.
$ x: 1, 2, 3, 4      y: 1, 8, 27, 64   →   rₛ = 1,   r ≈ 0.95 :: 휘어진 관계를 볼까요. x가 커지면 y도 언제나 커지니 순위는 똑같아 1이에요. 직선은 아니라서 보통의 r은 0.95입니다. // On a curve where y always rises with x, the ranks match, so it is one. It is not straight, so ordinary r is 0.95.
: 그래서 직선에 얼마나 가까운지는 피어슨의 r, 함께 오르내리는지는 스피어만이에요. // So Pearson's r is for straightness; Spearman is for rising together.
: 같은 순위가 있으면 이 공식은 조금 어긋나요. 그때는 순위를 계산기에 넣고 보통의 상관계수를 구하면 됩니다. // With ties this formula is slightly off. Enter the ranks in a calculator and find the ordinary correlation instead.
: 튀는 값에 강하고 순위만 있는 자료에도 쓸 수 있지만, 상관이 원인을 뜻하지 않는다는 것은 똑같아요. // It resists outliers and works for data that are only ranks. But correlation still is not cause.
: 순위 차이의 제곱을 더해 1에서 뺀다. // Add the squared rank differences, and take from one.`;
  W.ib9 = `
# 푸아송 분포
: 한 시간에 평균 두 번 울리는 전화. 다음 한 시간 동안 한 번도 안 울릴 확률은 얼마일까요? 평균 하나만 알면 답할 수 있어요. // A phone rings twice an hour on average. What is the chance of silence for the next hour? The average alone tells us.
: 조건은 세 가지. 일정한 평균으로, 서로 상관없이, 한 번에 하나씩 일어나야 합니다. // Three conditions: a constant average, independent events, one at a time.
$ P(X = k) = {m^k|k!} e^(−m) :: m은 평균, k는 알고 싶은 횟수예요. // M is the mean and k the number you ask about.
$ P(X = 0) = e^(−2) ≈ 0.135 :: 평균이 2일 때 0번은 e의 빼기 2제곱, 13.5퍼센트. // With mean two, none at all has probability 13.5 percent.
$ P(X = 1) = 2e^(−2) ≈ 0.271 :: 한 번은 27.1퍼센트입니다. // Once: 27.1 percent.
? 이항분포와는 무엇이 다를까요? // How is this different from the binomial?
: 이항분포는 시도하는 횟수 n이 정해져 있어요. 동전 열 번처럼요. 푸아송은 끝이 정해져 있지 않습니다. "전화가 안 온 횟수"는 셀 수가 없죠. // The binomial has a fixed number of tries. Here there is no limit, and you cannot count the calls that did not come.
$ P(X ≥ 2) = 1 − P(X = 0) − P(X = 1) ≈ 0.594 :: 두 번 이상은 끝없이 많으니 반대를 써요. 1에서 0번과 1번을 뺍니다. // Two or more never ends, so use the opposite: one minus none and one.
$ E(X) = m,    Var(X) = m :: 가장 신기한 성질이에요. 평균과 분산이 똑같습니다. // Its strangest feature: mean and variance are equal.
$ x̄ = 2.1,  s^2 = 2.0 ✓      x̄ = 2.1,  s^2 = 7.5 ✗ :: 그래서 자료의 평균과 분산이 비슷하면 푸아송이 어울린다는 신호예요. 크게 다르면 아닙니다. // So if data have similar mean and variance, it is a good sign; if very different, not Poisson.
: 옛날에 말에 차인 병사의 수가 이 분포를 따른다는 것이 밝혀져 유명해졌답니다. // It became famous when the numbers of soldiers kicked by horses were found to follow it.
: 평균 하나로 모든 확률이 정해지고, 분산도 같다. // One mean decides everything, and the variance equals it.
# 푸아송의 합과 시간
: 한 시간에 평균 4명이 오는 가게. 30분이면 평균 몇 명일까요? 당연히 2명이죠. 푸아송 문제의 첫 걸음은 언제나 이렇게 평균을 시간에 맞추는 것입니다. // A shop gets four customers an hour. In half an hour? Two, of course. The first step is always matching the mean to the time.
$ m = 4 × {1|2} = 2 :: 그래서 30분의 평균은 2. // So the half-hour mean is two.
$ P(X = 0) = e^(−2) ≈ 0.135 :: 30분 동안 아무도 안 올 확률은 0.135예요. // Nobody in half an hour: 0.135.
? 한 시간 동안 아무도 안 올 확률의 절반으로 구하면 안 될까요? // Can we just take half the chance for an hour?
$ {e^(−4)|2} ≈ 0.009 ✗ :: 전혀 다른 값이 나와요. 나누는 것은 확률이 아니라 평균입니다. // That is completely different. Scale the mean, never the probability.
$ X ~ Po(3),  Y ~ Po(5)   →   X + Y ~ Po(8) :: 서로 독립인 두 푸아송을 더하면 평균끼리 더해져요. 전화 3통과 문자 5통이면 연락은 평균 8번. // Add two independent Poissons and the means add: three calls and five texts make eight contacts.
$ X − Y ✗ :: 빼면 푸아송이 아니에요. 음수가 나올 수 있으니까요. // Subtracting does not give a Poisson; it could be negative.
$ 2X ✗ :: 2를 곱해도 푸아송이 아닙니다. 2X는 짝수만 나오고, 평균은 2m인데 분산은 4m이 되어 서로 달라요. // Nor does doubling. Two X is always even, with mean two m but variance four m.
$ P(X = 0) × P(X = 0) = e^(−2) × e^(−2) = e^(−4) ✓ :: 30분씩 두 번 연속 아무도 안 오는 것은 한 시간 동안 안 오는 것과 같죠. 정말 같은 값이 나와요. // Two empty half hours in a row equal an empty hour, and the numbers agree.
$ 5일 중 2일:   5C2 p^2(1 − p)^3 || 2 of 5 days:   5C2 p^2(1 − p)^3 :: 어려운 문제는 섞여 나와요. 하루의 확률은 푸아송으로, 5일 중 며칠인지는 이항분포로 구합니다. // Harder questions mix them: Poisson for one day, then binomial for how many of five days.
: 시간에 맞춰 평균을 고치고, 독립이면 평균끼리 더한다. // Fit the mean to the time, and add means if independent.
# 전이행렬
: 매일 점심에 A 식당이나 B 식당에 가요. 오늘 간 곳에 따라 내일 갈 곳의 확률이 정해진다면, 미래를 행렬로 계산할 수 있습니다. // Every day you eat at A or B. If today's choice sets tomorrow's chances, a matrix can predict the future.
$ A → A: 0.8,   A → B: 0.2      B → A: 0.3,   B → B: 0.7 :: 오늘 A면 내일도 A일 확률 0.8, B면 A로 옮길 확률 0.3이에요. // If A today, A again with 0.8; if B, a move to A with 0.3.
$ T = ⟦0.8,0.3;0.2,0.7⟧ :: 열이 지금, 행이 다음입니다. 첫 열은 지금 A인 사람이 갈 곳이라 위에서 아래로 더하면 1이에요. // Columns are now, rows are next. The first column is where A's people go, and adds to one.
$ ⟦0.8,0.3;0.2,0.7⟧ × ⟦100;200⟧ = ⟦140;160⟧ :: 지금 A에 100명, B에 200명이면 내일은? 행렬을 곱하면 140명과 160명입니다. // With 100 at A and 200 at B now, multiply: 140 and 160 tomorrow.
$ 0.8 × 100 + 0.3 × 200 = 140 :: 뜻을 보세요. A에 남은 80명과 B에서 온 60명을 더한 거예요. // Look at the meaning: eighty who stayed plus sixty who came over.
? 이틀 뒤는 어떻게 구할까요? // And two days from now?
$ T^2 s,      T^n s :: 한 번 더 곱하면 돼요. n일 뒤는 T의 n제곱을 곱합니다. // Multiply again. For n days, use T to the n.
$ T^2 = ⟦0.7,0.45;0.3,0.55⟧ :: T 제곱의 첫 칸 0.7은 오늘 A인 사람이 이틀 뒤 A에 있을 확률이에요. 계속 A이거나, B에 갔다 돌아온 두 길을 더한 것입니다. // The first entry, 0.7, is the chance that someone at A is there in two days: staying, or going to B and back.
$ s T ✗ :: 곱하는 순서를 바꾸면 안 돼요. 행렬이 왼쪽, 상태가 오른쪽입니다. // Do not swap the order: matrix left, state right.
: 미래가 지금에만 달려 있고 어제는 상관없다는 것, 이것이 마르코프 연쇄의 약속이에요. // The future depends only on now, not on yesterday: that is the Markov promise.
: 열은 지금, 행은 다음, n걸음 뒤는 T의 n제곱. // Columns now, rows next, T to the n for n steps.
# 안정 상태
: 욕조에 물이 들어오는 만큼 나가면 높이가 변하지 않죠. 사람들이 계속 옮겨 다녀도 전체 비율은 멈출 수 있어요. 그것이 안정 상태입니다. // If a tub drains as fast as it fills, the level holds still. People may keep moving while the proportions stay fixed. That is the steady state.
$ 100, 200 → 140, 160 → 160, 140 → 170, 130 → … → 180, 120 :: 앞의 식당을 계속 따라가 보면 점점 180과 120에 가까워져요. // Follow our restaurants and they approach 180 and 120.
? 매일 곱하지 않고 바로 구할 수는 없을까요? // Can we find it directly?
$ T s = s :: 안정되었다면 곱해도 그대로여야 하죠. 이 식을 풉니다. // If steady, multiplying changes nothing. Solve that.
$ 0.2a = 0.3b :: 더 쉽게 보면, A에서 나가는 사람과 B에서 들어오는 사람이 같다는 거예요. // More simply: those leaving A equal those arriving from B.
$ a + b = 1   →   a = 0.6,   b = 0.4 :: 합이 1이라는 것과 함께 풀면 0.6과 0.4. 300명이면 정말 180명과 120명이죠. // With a total of one: 0.6 and 0.4. For three hundred people, exactly 180 and 120.
: 두 식 가운데 합이 1이라는 식을 빼먹으면 답이 끝없이 많아져요. 꼭 함께 쓰세요. // Forget that they add to one and you get endless answers. Always use it.
: 놀라운 점은 처음에 어떻게 시작했든 같은 곳으로 간다는 거예요. 모두 A에서 시작해도, 모두 B에서 시작해도 60대 40입니다. // Amazingly, the start does not matter. All at A or all at B, it ends at sixty to forty.
$ T^50 ≈ ⟦0.6,0.6;0.4,0.4⟧ :: 그래서 T를 아주 여러 번 곱하면 두 열이 똑같아져요. 계산기로 확인하기 좋은 방법입니다. // So a high power of T has identical columns: a good calculator check.
: 고윳값이 1인 고유벡터라고도 해요. 초기의 구글 검색도 이 생각으로 중요한 웹페이지의 순위를 정했답니다. // It is also the eigenvector with eigenvalue one. Early Google search ranked web pages with this very idea.
: 나가는 수는 들어오는 수, 그리고 합은 1. // Out equals in, and the total is one.`;
  W.ib10 = `
# 고윳값 구하기
: 지구본을 돌리면 모든 도시가 움직이지만 축 위의 북극은 방향이 그대로예요. 행렬이 화살표들을 이리저리 바꿀 때도, 방향이 변하지 않는 특별한 화살표가 있습니다. // Spin a globe and every city moves, but the axis keeps its direction. When a matrix moves arrows around, some special ones keep theirs.
$ A v = λ v :: 그 화살표가 고유벡터, 몇 배로 늘어나는지가 고윳값 람다예요. // Such an arrow is an eigenvector, and how much it stretches is the eigenvalue, lambda.
$ (A − λI)v = 0 :: 오른쪽을 옮겨서 묶어요. 람다는 수라서 단위행렬 I를 붙여야 뺄 수 있습니다. // Move it across. Lambda is a number, so attach the identity matrix before subtracting.
? 0이 아닌 화살표를 0으로 만드는 행렬은 어떤 행렬일까요? // What kind of matrix sends a nonzero arrow to zero?
$ det(A − λI) = 0 :: 납작하게 눌러 버리는 행렬, 곧 행렬식이 0인 행렬이에요. 이것이 람다를 구하는 식입니다. // One that flattens, with determinant zero. That is the equation for lambda.
$ ⟦4 − λ,1;2,3 − λ⟧:   (4 − λ)(3 − λ) − 2 = 0 :: 대각선에서만 람다를 빼고 행렬식을 구해요. 모든 칸에서 빼면 안 됩니다. // Subtract lambda only on the diagonal, never everywhere.
$ λ^2 − 7λ + 10 = 0   →   (λ − 5)(λ − 2) = 0 :: 정리하면 이차방정식, 람다는 5와 2예요. // A quadratic: lambda is five or two.
$ 5 + 2 = 7 = 4 + 3 ✓,    5 × 2 = 10 = 12 − 2 ✓ :: 검산이 멋져요. 두 고윳값의 합은 대각선의 합, 곱은 행렬식과 같습니다. // A lovely check: they add to the diagonal's sum and multiply to the determinant.
$ λ^2 − (a + d)λ + (ad − bc) = 0 :: 그래서 이 식을 외워 두면 바로 쓸 수 있어요. // So this shortcut gives the equation at once.
$ λ = 0   ⇔   det A = 0 :: 고윳값이 0이면 원래 행렬이 납작하다는 뜻이고, 역행렬이 없습니다. // An eigenvalue of zero means the matrix flattens and has no inverse.
: 대각선에서 람다를 빼고 행렬식은 0, 합과 곱으로 검산. // Lambda off the diagonal, determinant zero, check sum and product.
# 고유벡터 구하기
: 고윳값을 찾았으니 이제 어느 방향이 그대로인지 찾을 차례예요. // We have the stretches. Now find the directions.
$ λ = 5:   ⟦4 − 5,1;2,3 − 5⟧ = ⟦−1,1;2,−2⟧ :: 람다에 5를 넣어 대각선에서 빼요. // Put in five and subtract on the diagonal.
$ −x + y = 0,    2x − 2y = 0 :: 두 식이 나오는데, 잘 보면 같은 식이에요. // Two equations, but look: they are the same one.
? 식이 하나로 줄었는데 잘못한 것일까요? // Only one equation left. Did we make a mistake?
: 아니에요, 제대로 했다는 증거입니다. 행렬식을 0으로 만들었으니 꼭 그렇게 돼요. 다른 식이 나오면 고윳값을 다시 확인하세요. // No, it proves you are right, since the determinant is zero. If they differ, recheck the eigenvalue.
$ y = x   →   v = (1, 1) :: y는 x. 가장 간단하게 1 콤마 1을 고릅니다. // Y equals x, so choose the simplest: one comma one.
$ (2, 2),   (−3, −3) ✓      (0, 0) ✗ :: 2 콤마 2도 되고 빼기 3 콤마 빼기 3도 돼요. 방향만 맞으면 되니까요. 하지만 영벡터는 방향이 없어서 안 됩니다. // Two comma two works too: only direction matters. But the zero vector has no direction, so it does not count.
$ λ = 2:   2x + y = 0   →   v = (1, −2) :: 람다 2도 똑같이. 2x 더하기 y는 0이니 1 콤마 빼기 2예요. // For two, two x plus y is zero: one comma negative two.
$ ⟦4,1;2,3⟧ × ⟦1;1⟧ = ⟦5;5⟧ = 5⟦1;1⟧ ✓ :: 꼭 확인하세요. 행렬을 곱했더니 정말 방향은 그대로고 5배가 되었어요. // Always check: multiplying keeps the direction and stretches five times.
$ ax + by = 0   →   (b, −a) :: 요령 하나. 이런 식이면 계수를 서로 바꾸고 하나의 부호를 바꾸면 바로 답입니다. // A trick: swap the coefficients and change one sign.
: 람다를 넣고 첫 줄만 풀면 방향, 곱해서 확인. // Put lambda in, solve one row for the direction, and check by multiplying.
# 대각화와 거듭제곱
: 행렬을 열 번 곱하라고 하면 하루가 다 가요. 그런데 대각선만 있는 행렬이면 눈 깜짝할 새죠. 어려운 행렬을 쉬운 행렬로 바꾸는 것이 대각화입니다. // Multiplying a matrix ten times takes all day. For a diagonal one it takes a blink. Diagonalizing turns the hard into the easy.
$ ⟦4,0;0,−1⟧^3 = ⟦64,0;0,−1⟧ :: 대각행렬은 대각선의 수만 거듭제곱하면 돼요. // For a diagonal matrix, just raise the diagonal numbers.
$ A = ⟦1,2;3,2⟧:   λ = 4: (2, 3),    λ = −1: (1, −1) :: 이 행렬의 고윳값과 고유벡터를 알고 있다고 해요. // Suppose we know this matrix's eigenvalues and eigenvectors.
$ P = ⟦2,1;3,−1⟧,    D = ⟦4,0;0,−1⟧ :: 고유벡터를 세로로 세워 P, 고윳값을 대각선에 놓아 D를 만들어요. // Stand the eigenvectors as columns for P, and put the eigenvalues on the diagonal for D.
? 순서는 마음대로 해도 될까요? // Does the order matter?
: 순서를 바꿔도 되지만 둘이 똑같이 바꿔야 해요. 첫 열의 고유벡터와 첫 번째 고윳값이 짝이어야 합니다. // You may swap, but swap both. The first column must match the first eigenvalue.
$ A = P D P⁻¹ :: 뜻은 이래요. 특별한 방향으로 고개를 돌리고, 쉽게 늘리고, 다시 고개를 되돌린다. // The meaning: turn to the special directions, stretch simply, and turn back.
$ A^2 = P D P⁻¹ P D P⁻¹ = P D^2 P⁻¹ :: 두 번 곱하면 가운데의 P 역행렬과 P가 만나 사라져요. // Square it, and the inner pair cancels.
$ A^n = P D^n P⁻¹ :: 그래서 n번이어도 거듭제곱은 D만 하면 됩니다. // So for any n, only D needs the power.
$ P⁻¹ = {1|−5} ⟦−1,−1;−3,2⟧ :: P의 역행렬은 한 번만 구하면 돼요. 행렬식은 빼기 2 빼기 3, 빼기 5입니다. P와 역행렬의 자리를 바꾸지 않도록 조심하세요. // Find P's inverse just once; its determinant is negative five. Do not swap P and its inverse.
$ F₁, F₂, F₃, …   1, 1, 2, 3, 5, 8 :: 이 방법으로 피보나치수열의 100번째 수도 한 번에 구하는 공식을 만들 수 있답니다. // This even gives a direct formula for the hundredth Fibonacci number.
: 고유벡터를 세우고 고윳값을 늘어놓으면, 거듭제곱은 D만 한다. // Eigenvectors as columns, eigenvalues on the diagonal, and only D takes the power.
# 연립 미분방정식
: 여우가 많으면 토끼가 줄고, 토끼가 줄면 여우도 줄어요. 서로 얽혀 함께 변하는 두 양을 다루는 것이 연립 미분방정식입니다. // More foxes, fewer rabbits; fewer rabbits, fewer foxes. Coupled equations handle two quantities that change together.
$ x′ = 4x + y,    y′ = 2x + 3y :: x의 변화에 y가, y의 변화에 x가 들어 있어 따로 풀 수가 없어요. // Each one's change involves the other, so we cannot solve them separately.
$ ⟦x′;y′⟧ = ⟦4,1;2,3⟧ × ⟦x;y⟧ :: 행렬로 쓰면 우리가 아는 그 행렬이네요. // Written with a matrix, it is our old friend.
? 고유벡터 방향으로만 움직이면 어떻게 될까요? // What if we move only along an eigenvector?
$ λ = 5, (1, 1):   e^(5t)(1, 1) :: 그 방향에서는 그냥 5배로 변하는 간단한 식이 돼요. 답은 e의 5t제곱입니다. 얽힌 것이 풀렸죠! // There it is simply five times itself, giving e to the five t. Untangled!
$ ⟦x;y⟧ = A e^(5t)⟦1;1⟧ + B e^(2t)⟦1;−2⟧ :: 두 방향의 답을 더한 것이 일반해예요. A와 B는 처음 값으로 정합니다. // Add both directions for the general solution. A and B come from the starting values.
$ x(0) = 3,  y(0) = 0:   A + B = 3,  A − 2B = 0   →   A = 2,  B = 1 :: 처음에 3과 0이었다면 A는 2, B는 1. // Starting at three and zero, A is two and B is one.
$ λ₁, λ₂ > 0: 멀어짐      λ₁, λ₂ < 0: 원점으로 || λ₁, λ₂ > 0: away      λ₁, λ₂ < 0: to the origin :: 미래는 부호가 말해 줘요. 둘 다 양수면 끝없이 멀어지고, 둘 다 음수면 원점으로 돌아와 안정됩니다. // The signs tell the future: both positive run away, both negative return to the origin and settle.
$ λ₁ > 0 > λ₂: 안장점 || λ₁ > 0 > λ₂: saddle :: 부호가 다르면 말 안장처럼, 한 방향으로는 다가오고 다른 방향으로는 멀어져요. // With different signs it is like a saddle: coming in one way, going out the other.
$ λ = a ± bi :: 복소수가 나오면 소용돌이를 그리며 돕니다. 실수부분이 음수면 안으로, 양수면 밖으로 돌아요. // Complex values make spirals: inward if the real part is negative, outward if positive.
$ t → ∞:   ≈ 2e^(5t)(1, 1) :: 오래 지나면 큰 고윳값이 이겨서, 결국 1 콤마 1 방향을 따라가게 됩니다. // In the long run the larger eigenvalue wins, and the path follows one comma one.
: 고윳값의 부호가 미래를, 고유벡터가 방향을 알려 준다. // Eigenvalue signs tell the future; eigenvectors give the directions.`;
  W.ib11 = `
# 그래프와 차수
: 지하철 노선도를 보면 역 사이의 진짜 거리나 방향은 틀려도 괜찮아요. 무엇과 무엇이 이어졌는지만 중요하죠. 이런 그림이 그래프입니다. // On a subway map, true distances and directions do not matter, only what connects to what. Such a picture is a graph.
$ AB,  BC,  CD,  DA,  AC :: 점은 꼭짓점, 선은 변이라고 해요. 여기에는 꼭짓점 넷, 변 다섯이 있습니다. // Dots are vertices and lines are edges. Here are four vertices and five edges.
$ A: 3,   B: 2,   C: 3,   D: 2 :: 한 꼭짓점에 모인 변의 수가 차수예요. A는 B, C, D와 이어져 3입니다. // The number of edges at a vertex is its degree. A joins three others.
$ 3 + 2 + 3 + 2 = 10 = 2 × 5 :: 모두 더하면 10, 변의 딱 두 배죠. // They add to ten, exactly twice the edges.
? 왜 언제나 두 배일까요? // Why always twice?
: 변 하나에는 끝이 두 개 있으니까요. 악수를 한 번 하면 손이 두 개 필요한 것과 같아서 악수 정리라고 부릅니다. // Every edge has two ends, just as a handshake needs two hands. It is called the handshake lemma.
: 그래서 차수가 홀수인 점은 언제나 짝수 개예요. 홀수가 홀수 개면 합이 짝수가 될 수 없으니까요. // So the number of odd-degree vertices is always even; otherwise the sum could not be even.
$ {n(n − 1)|2}:   {5 × 4|2} = 10 :: 모두가 모두와 이어진 것이 완전그래프. 다섯 명이 서로 악수하면 열 번이에요. // If everyone joins everyone, it is complete: five people make ten handshakes.
$ n − 1 :: 고리 없이 모두 이어진 것은 트리. 변의 수는 언제나 점보다 하나 적습니다. // Connected with no loops is a tree, with one fewer edge than vertices.
: 생김새가 달라도 이어진 관계가 같으면 같은 그래프예요. 고무줄로 만들었다고 생각하고 움직여 보세요. // Graphs that look different are the same if the connections match. Imagine rubber bands and move the dots.
: 점과 선만 남기고, 차수를 더하면 변의 두 배. // Only dots and lines; degrees add to twice the edges.
# 인접행렬과 길의 수
: 컴퓨터는 그림을 볼 줄 몰라요. 그래서 누가 누구와 이어졌는지를 숫자 표로 알려 줍니다. 그것이 인접행렬이에요. // Computers cannot see pictures, so we give them a table of who connects to whom: the adjacency matrix.
$ A — B — C :: A와 B, B와 C만 이어진 짧은 길이에요. // A short path: A to B and B to C.
$ M = ⟦0,1,0;1,0,1;0,1,0⟧ :: 이어져 있으면 1, 아니면 0. 첫 줄은 A가 B하고만 이어졌다는 뜻입니다. // One if joined, zero if not. The first row says A joins only B.
: 변은 양쪽에서 똑같이 이어지니 대각선을 거울로 대칭이에요. 줄의 합은 그 점의 차수고요. // Edges work both ways, so it is symmetric across the diagonal. Each row adds to that vertex's degree.
? 이 행렬을 제곱하면 무엇이 나올까요? // What does squaring it give?
$ M^2 = ⟦1,0,1;0,2,0;1,0,1⟧ :: 두 걸음에 가는 길의 수예요! A에서 C로 가는 칸이 1, B를 거쳐 가는 길 하나입니다. // The number of two-step routes! From A to C there is one, through B.
$ (M^2)₂₂ = 2:   B → A → B,   B → C → B :: B에서 B로는 두 가지. A에 갔다 오거나 C에 갔다 와요. // From B back to B there are two: via A or via C.
: 까닭은 행렬의 곱셈에 있어요. 가운데에 들를 곳을 하나하나 바꿔 가며, 갈 수 있으면 1을 더하기 때문입니다. // Matrix multiplication tries every stop in between and adds one whenever both steps exist.
$ M^n :: 그래서 n제곱하면 n걸음의 길의 수. 되돌아가거나 같은 변을 또 지나는 것도 모두 셉니다. // So the n-th power counts n-step walks, including turning back and repeating edges.
$ M + M^2 + M^3 :: 세 걸음 안에 갈 수 있는지는 이렇게 더해 보면 돼요. 0인 칸이 있으면 세 걸음으로는 못 가는 곳입니다. // To see what is reachable within three steps, add these. A zero means you cannot get there.
: 방향이 있는 길이면 대칭이 아니에요. 누구에게서 누구에게로인지 행과 열의 약속을 꼭 확인하세요. // For one-way roads it is not symmetric, so check which way rows and columns run.
: 이어지면 1, n제곱하면 n걸음의 길의 수. // One if joined; the n-th power counts n-step walks.
# 최소 신장 트리
: 섬 네 개를 다리로 이어야 해요. 다리마다 값이 다르고, 어느 섬에서든 다른 섬으로 갈 수만 있으면 됩니다. 가장 싸게 하려면? // Four islands need bridges, each with a price. Every island must be reachable. How do we do it most cheaply?
$ AB = 2,   BC = 3,   AC = 4,   CD = 5,   BD = 6 :: 다리의 값이에요. // The prices.
: 크루스칼의 방법은 아주 단순해요. 싼 것부터 고르되, 고리가 생기면 버립니다. // Kruskal's method is simple: take the cheapest first, but skip any that makes a loop.
$ AB = 2 ✓,    BC = 3 ✓ :: 2와 3을 골라요. // Take two and three.
? 다음으로 싼 AC 4를 고를까요? // Do we take the next, A C at four?
$ AC = 4 ✗ :: 안 돼요. A와 C는 벌써 B를 거쳐 갈 수 있으니 고리만 생기고 돈 낭비입니다. // No. A and C are already joined through B, so it would only make a loop.
$ CD = 5 ✓   →   2 + 3 + 5 = 10 :: 5를 고르면 네 섬이 모두 이어졌어요. 합은 10. // Take five and all four are joined, for ten.
$ n − 1 = 3 :: 점이 넷이면 다리는 언제나 세 개. 세 개가 되면 멈추세요. // Four vertices always need three edges. Then stop.
: 프림의 방법은 한 섬에서 출발해 넓혀 가요. 지금까지 이어진 덩어리에서 밖으로 나가는 가장 싼 다리를 고릅니다. 답은 똑같아요. // Prim's method grows from one island, always taking the cheapest bridge leading out of the joined group. Same total.
: 프림은 표로 풀기에도 좋아요. 이어진 점의 열에서 가장 작은 수를 고르고, 그 줄을 지우면 됩니다. // Prim also works on a table: pick the smallest number in the joined columns, then cross out its row.
: 시험에서는 고른 순서를 꼭 적으세요. 답만 쓰면 어느 방법을 썼는지 알 수 없어 점수를 잃습니다. // On exams, list the order you chose. Without it the method cannot be marked.
: 싼 것부터, 고리만 피해서, n 빼기 1개. // Cheapest first, no loops, n minus one edges.
# 우체부와 외판원
: 우체부는 모든 길을 지나야 하고, 외판원은 모든 도시에 들러야 해요. 비슷해 보이지만 하나는 쉽고 하나는 아주 어려운 문제입니다. // A postman must cover every road; a salesman must visit every city. They sound alike, but one is easy and the other very hard.
$ 2, 4, 2, 4, 2 :: 우체부부터. 차수가 모두 짝수면 한 붓 그리기로 모든 길을 한 번씩 지나 돌아올 수 있어요. 오일러 회로입니다. // First the postman. If all degrees are even, you can cover each road once and return: an Eulerian circuit.
? 왜 짝수여야 할까요? // Why must they be even?
: 들어간 만큼 나와야 하니까요. 들어가는 길 하나에 나오는 길 하나씩 짝이 맞아야 합니다. // You must leave as often as you enter, so the roads pair up.
$ 홀수점: B, D   →   전체 + BD의 가장 짧은 길 || odd: B, D   →   total + shortest B to D :: 홀수인 점이 두 개 있으면 그 둘 사이의 가장 짧은 길을 한 번 더 지나요. 전체 길이에 그것을 더하면 답입니다. // With two odd vertices, repeat the shortest path between them and add it to the total.
$ 홀수점 4개:   AB + CD,   AC + BD,   AD + BC || 4 odd:   AB + CD,   AC + BD,   AD + BC :: 네 개면 짝짓는 방법이 세 가지. 모두 비교해서 가장 짧은 것을 골라요. // With four, there are three ways to pair. Compare them all.
: 이제 외판원. 도시가 20개만 되어도 순서가 셀 수 없이 많아, 정확한 답을 빨리 찾는 방법을 아직 아무도 모릅니다. // Now the salesman. Even twenty cities have an enormous number of orders, and nobody knows a fast exact method.
$ 아래 한계 ≤ 답 ≤ 위 한계 || lower bound ≤ answer ≤ upper bound :: 그래서 답을 위와 아래에서 가두어요. // So we trap the answer between two bounds.
: 위 한계는 언제나 가장 가까운 도시로 가 보는 것. 실제로 다녀올 수 있는 길이니 답은 이보다 길 수 없죠. 마지막에 집으로 돌아오는 길을 잊지 마세요. // Upper bound: always go to the nearest city. It is a real tour, so the best is no longer. Remember to return home.
: 아래 한계는 한 도시를 지우고, 나머지의 최소 신장 트리에, 지운 도시에서 나가는 가장 짧은 길 두 개를 더해요. // Lower bound: remove one city, find the minimum spanning tree of the rest, and add that city's two shortest roads.
: 아래 한계는 여러 개 가운데 가장 큰 것, 위 한계는 가장 작은 것이 좋은 답입니다. 사이가 좁을수록 정확하니까요. // The best lower bound is the largest and the best upper bound the smallest, since a narrow gap says more.
: 우체부는 홀수점을 짝짓고, 외판원은 위아래 한계 사이에 가둔다. // The postman pairs odd vertices; the salesman is trapped between bounds.`;
})(typeof window !== 'undefined' ? window : globalThis);
