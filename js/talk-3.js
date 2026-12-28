/* 중3 핵심 정리 음성 설명 대본 */
(function (G) {
  const W = G.MS.talkText = G.MS.talkText || {};
  W.g3u1 = `
# 제곱근의 뜻과 표현
: 넓이가 9인 정사각형의 한 변은 3이에요. 그럼 넓이가 5인 정사각형의 한 변은 얼마일까요? 2와 3 사이 어딘가인데, 딱 떨어지는 수가 없어요. 그래서 새로운 기호가 필요합니다. // A square of area nine has side three. What about a square of area five? Its side lies between two and three, but no neat number fits. We need a new symbol.
$ 3^2 = 9,   (−3)^2 = 9 :: 먼저 제곱해서 9가 되는 수를 찾아볼까요. 3도 되고 빼기 3도 돼요. 그래서 9의 제곱근은 두 개, 3과 빼기 3입니다. // First, which numbers square to nine? Three does, and so does negative three. So nine has two square roots.
$ √(5),   −√(5) :: 5의 제곱근도 두 개예요. 그중 양수를 루트 5, 음수를 빼기 루트 5라고 씁니다. // Five has two as well. The positive one is written root five, and the other is negative root five.
$ ±√(5) :: 둘을 한꺼번에 쓸 때는 플러스 마이너스 루트 5라고 해요. // To write both at once, we say plus or minus root five.
? 그러면 루트 9는 얼마일까요? 3일까요, 플러스 마이너스 3일까요? // So what is root nine? Is it three, or plus or minus three?
$ √(9) = 3 :: 3 하나예요. 루트 기호는 양수 쪽만 가리키기로 약속했거든요. 여기서 정말 많이 틀립니다. // Just three. The root sign, by agreement, means only the positive one. This catches many people.
: 말도 구별해야 해요. 9의 제곱근은 질문이에요, 제곱해서 9가 되는 수를 모두 찾으라는. 그래서 두 개. 제곱근 9는 루트 9라는 이름이라서 하나입니다. // Watch the wording. The square roots of nine asks for every number that squares to nine, so two. The root sign on nine names a single number.
$ 0 → 0,    −4 → ✗ :: 0은 제곱해서 0이 되는 수가 0뿐이니 하나. 음수는 어떨까요? 양수도 음수도 제곱하면 양수가 되니, 제곱해서 빼기 4가 되는 실수는 없어요. // Zero has just one: itself. And negatives? Squaring any real number never gives a negative, so negative four has none.
$ √(16) = 4   →   ±2 :: 함정 하나 더. 루트 16의 제곱근은 무엇일까요? 루트 16은 4니까, 4의 제곱근인 플러스 마이너스 2예요. 먼저 정리하고 답하세요. // One more trap: the square roots of root sixteen. Root sixteen is four, so the answer is plus or minus two. Simplify first.
: 양수의 제곱근은 두 개, 루트는 그중 양수 하나. // A positive number has two square roots; the root sign means the positive one.
# 제곱근의 성질
: 루트와 제곱은 서로 반대되는 일이에요. 신발 끈을 묶고 푸는 것처럼요. 그래서 둘을 이어서 하면 처음으로 돌아옵니다. // Taking a root and squaring undo each other, like tying and untying a shoelace. Do both and you are back at the start.
$ (√(7))^2 = 7,   (−√(7))^2 = 7 :: 루트 7은 제곱하면 7이 되는 수라고 이름 붙였으니, 제곱하면 당연히 7이에요. 빼기 루트 7도 제곱하면 7입니다. // Root seven was named as the number whose square is seven, so squaring it gives seven. The same goes for negative root seven.
$ √(7^2) = 7 :: 순서를 바꾸어 먼저 제곱하고 루트를 씌워도 7이에요. // Square first and then take the root, and it is still seven.
? 그럼 빼기 5를 제곱하고 루트를 씌우면 빼기 5일까요? // So if we square negative five and then take the root, do we get negative five?
$ √((−5)^2) = √(25) = 5 :: 아니에요. 제곱하면 25, 루트 25는 5죠. 루트는 절대로 음수를 내놓지 않습니다. // No. Squaring gives twenty-five, and its root is five. The root sign never gives a negative.
$ √(a^2) = |a| :: 그래서 a의 제곱에 루트를 씌우면 a가 아니라 a의 절댓값이에요. 부호는 사라지고 크기만 남는 거죠. // So the root of a squared is not simply a. It is the absolute value of a: the sign is lost and only the size remains.
$ a < 0   →   √(a^2) = −a :: a가 음수라면 양수로 바꾸려고 빼기를 하나 붙여요. 빼기 a라고 써 있어서 음수처럼 보이지만, a가 빼기 5면 빼기 a는 5, 양수입니다. // If a is negative, attach a minus to make it positive. It looks negative, but if a is negative five, then minus a is positive five.
$ 0 < a < 3:   √((a − 3)^2) = 3 − a :: 문자가 섞이면 안쪽의 부호부터 보세요. a가 3보다 작으면 a 빼기 3은 음수. 그러니 순서를 뒤집어 3 빼기 a로 꺼냅니다. // With letters, check the sign inside first. If a is less than three, then a minus three is negative, so it comes out reversed, as three minus a.
$ a = 1:   √((1 − 3)^2) = √(4) = 2 = 3 − 1  ✓ :: 의심스러우면 a에 1을 넣어 보세요. 루트 4는 2, 3 빼기 1도 2. 맞죠? // In doubt, try a equal to one. Root four is two, and three minus one is two. It works.
: 루트 밖으로 나올 때는 언제나 0 이상의 모습으로 나온다. 이 문장 하나면 됩니다. // Whatever comes out of a root comes out as zero or more. Remember just that.
# 크기 비교
: 루트 15와 4 중 어느 쪽이 클까요? 모양이 달라 바로 비교할 수가 없죠. 같은 옷을 입혀 주면 쉽습니다. // Which is larger, root fifteen or four? They look different, so dress them the same way.
$ 4 = √(16) :: 4는 제곱하면 16이니 루트 16이라고 쓸 수 있어요. // Four squared is sixteen, so four can be written as root sixteen.
$ √(15) < √(16) = 4 :: 이제 안쪽만 비교하면 돼요. 정사각형의 넓이가 클수록 한 변도 길잖아요. 15가 16보다 작으니 루트 15가 더 작습니다. // Now compare the insides. A larger square has a longer side. Fifteen is less than sixteen, so root fifteen is smaller.
$ 2√(3) = √(12),   3√(2) = √(18) :: 루트 앞에 수가 있으면 제곱해서 안으로 넣어요. 2를 제곱해 4, 4 곱하기 3은 12. 그래서 2루트 3보다 3루트 2가 큽니다. // If a number stands in front, square it and move it inside. Two squared times three is twelve; three squared times two is eighteen. So three root two is larger.
? 음수끼리는 어떨까요? 빼기 루트 10과 빼기 3 중 어느 쪽이 클까요? // And negatives? Which is larger, negative root ten or negative three?
$ √(10) > √(9) = 3   →   −√(10) < −3 :: 크기만 보면 루트 10이 3보다 커요. 하지만 음수니까 뒤집혀서 빼기 3이 더 큽니다. // In size, root ten beats three. But for negatives it reverses, so negative three is larger.
$ √(5) + 1   ?   3 :: 더하기가 섞여 있을 때는 빼 보는 것이 좋아요. 앞에서 뒤를 빼면 루트 5 빼기 2. // If there is an addition, try subtracting. The first minus the second is root five minus two.
$ √(5) − 2 = √(5) − √(4) > 0 :: 루트 5는 루트 4보다 크니까 결과는 양수, 앞의 수가 더 큽니다. 뺀 값의 부호가 답을 알려 줘요. // Root five is more than root four, so the result is positive and the first number is larger. The sign of the difference tells you.
$ 3 = √(9) < √(10) < √(16) = 4 :: 루트 10은 3과 4 사이라는 것도 같은 방법으로 알 수 있어요. 제곱수 9와 16 사이에 끼어 있으니까요. // The same idea shows that root ten lies between three and four, since ten is between the squares nine and sixteen.
: 안으로 넣거나, 제곱하거나, 빼 보거나. 모양이 다르면 같은 모양으로 만들고 비교하세요. // Move it inside, square, or subtract. If they look different, make them look alike first.
# 무리수와 실수
: 옛날 피타고라스의 제자들은 모든 수가 분수로 쓰인다고 믿었어요. 그런데 한 변이 1인 정사각형의 대각선이 그 믿음을 깨뜨립니다. // The followers of Pythagoras believed every number was a fraction. Then the diagonal of a one by one square broke that belief.
$ 1^2 + 1^2 = 2   →   √(2) :: 대각선의 길이는 루트 2예요. 눈앞에 분명히 있는 길이죠. // Its length is root two. It is right there in front of you.
$ √(2) = {a|b}   →   a^2 = 2b^2 :: 약분이 끝난 분수 b분의 a라고 해 봐요. 제곱해서 정리하면 a의 제곱은 2b의 제곱. 그러면 a의 제곱이 짝수니 a도 짝수예요. // Suppose it is a fully reduced fraction, a over b. Squaring gives a squared equals two b squared. So a squared is even, and a must be even.
$ a = 2c   →   b^2 = 2c^2 :: a를 2c라고 쓰면 b의 제곱도 짝수, b도 짝수가 돼요. 둘 다 짝수면 2로 더 약분되는데, 약분이 끝났다고 했잖아요. 모순입니다. 그러니 분수로 쓸 수 없어요. // Write a as two c, and b turns out even too. Then both could still be divided by two, yet we said it was fully reduced. A contradiction! So it is no fraction.
$ 1.41421356… :: 이렇게 분수로 쓸 수 없는 수가 무리수예요. 소수로 쓰면 끝나지도 않고 되풀이되지도 않습니다. 파이도 그래요. // Numbers that cannot be written as fractions are irrational. Their decimals never end and never repeat. Pi is one as well.
? 루트 16은 무리수일까요? // Is root sixteen irrational?
$ √(16) = 4 :: 아니에요. 4니까 유리수죠. 루트가 붙었다고 모두 무리수는 아닙니다. 벗겨지는지 먼저 확인하세요. // No, it is four, which is rational. A root sign does not guarantee anything. See whether it comes off first.
: 유리수와 무리수를 모두 합치면 실수예요. 실수가 모이면 수직선이 빈틈없이 가득 찹니다. // Rationals and irrationals together are the real numbers, and they fill the number line with no gaps.
$ √(2) = 1 + (√(2) − 1) :: 루트 2는 1.4 정도니까 정수 부분은 1. 소수 부분은 끝까지 쓸 수 없으니, 전체에서 정수 부분을 빼서 루트 2 빼기 1이라고 정확하게 씁니다. 0.414라고 쓰면 어림값이에요. // Root two is about 1.4, so its integer part is one. We cannot write out the rest, so we say exactly root two minus one. Writing 0.414 is only an estimate.
: 끝나지도 되풀이되지도 않으면 무리수, 유리수와 합치면 실수. // Never ending and never repeating means irrational; together with the rationals, the reals.
# 곱셈, 나눗셈, 유리화
: 루트끼리는 곱셈을 할 때 안에서 만날 수 있어요. 왜 그런지 4와 9로 확인해 볼까요? // When roots multiply, their insides can join. Let's test it with four and nine.
$ √(4) × √(9) = 2 × 3 = 6 = √(36) :: 루트 4 곱하기 루트 9는 2 곱하기 3, 6이죠. 루트 36도 6. 안에서 곱해도 같습니다. // Root four times root nine is two times three, six. Root thirty-six is six too. Multiplying inside gives the same.
$ √(18) = √(9 × 2) = 3√(2) :: 거꾸로 하면 루트를 간단히 할 수 있어요. 18에서 제곱수 9를 찾아내면 9는 3이 되어 밖으로 나옵니다. // Backwards, this simplifies roots. Find the square number nine inside eighteen, and it comes out as three.
$ √(72) = √(36 × 2) = 6√(2) :: 72도 해 볼까요. 가장 큰 제곱수 36을 찾으면 한 번에 6루트 2. 4로 먼저 꺼냈다면 안쪽에 제곱수가 남았는지 다시 보세요. // Try seventy-two. Spot the largest square, thirty-six, and it is six root two at once. If you took out four first, check whether another square is hiding.
$ {6|√(3)} :: 이번에는 분모에 루트가 있어요. 1.732로 6을 나누려면 번거롭죠. 분모를 자연수로 바꾸는 것을 유리화라고 합니다. // Now a root sits in the denominator. Dividing by 1.732 is a nuisance, so we turn the bottom into a whole number. That is rationalizing.
? 분모의 루트 3을 없애려면 무엇을 곱하면 될까요? // What should we multiply by to clear root three from the bottom?
$ {6 × √(3)|√(3) × √(3)} = {6√(3)|3} = 2√(3) :: 루트 3을 한 번 더 곱하면 3이 돼요. 분수의 크기를 지키려면 위에도 똑같이 곱해야 하죠. 약분하면 2루트 3입니다. // Another root three makes three. To keep the value, multiply the top as well. It reduces to two root three.
$ {5|√(12)} = {5|2√(3)} = {5√(3)|6} :: 분모가 루트 12라면 먼저 2루트 3으로 줄이세요. 그다음 루트 3만 곱하면 계산이 훨씬 작아져요. // If the bottom is root twelve, first shrink it to two root three, then multiply by root three only. The numbers stay small.
: 제곱수는 밖으로, 분모의 루트는 같은 것을 위아래에 곱해서 없앤다. // Squares come out, and roots in the denominator go away when you multiply top and bottom by the same root.
# 덧셈과 뺄셈
: 곱셈은 안에서 만났으니 덧셈도 안에서 더하면 될까요? 확인해 봅시다. // Multiplication worked inside the root. Does addition too? Let's test it.
$ √(9) + √(16) = 3 + 4 = 7,   √(25) = 5 :: 루트 9 더하기 루트 16은 7이에요. 그런데 안에서 더한 루트 25는 5. 다르죠! 덧셈은 안에서 하면 안 됩니다. // Root nine plus root sixteen is seven. But adding inside gives root twenty-five, five. Not the same! Never add inside.
$ 5√(2) − 2√(2) = 3√(2) :: 대신 루트 2를 하나의 물건처럼 생각하세요. 사과 다섯 개에서 두 개를 빼면 세 개. 5루트 2 빼기 2루트 2는 3루트 2입니다. // Instead, treat root two as an object. Five apples minus two apples is three apples. So it is three root two.
$ 2√(2) + 3√(5) :: 루트 2와 루트 5는 사과와 귤이에요. 더 합칠 수 없으니 이대로가 답입니다. // Root two and root five are apples and oranges. They cannot be combined, so leave it as it is.
? 루트 8 더하기 루트 18은 합칠 수 있을까요? 안이 서로 다른데요. // Can root eight plus root eighteen be combined? The insides are different.
$ √(8) + √(18) = 2√(2) + 3√(2) = 5√(2) :: 먼저 간단히 해 보면 2루트 2와 3루트 2. 같은 사과였네요! 답은 5루트 2예요. 그래서 언제나 줄이는 것이 먼저입니다. // Simplify first: two root two and three root two. Apples after all! The answer is five root two. That is why simplifying comes first.
$ √(12) + {6|√(3)} = 2√(3) + 2√(3) = 4√(3) :: 분모에 루트가 있으면 유리화까지 한 다음에 모아요. 둘 다 2루트 3이 되어 4루트 3입니다. // If there is a root at the bottom, rationalize it too. Both become two root three, for a total of four root three.
$ √(3)(√(6) − √(3)) = √(18) − 3 = 3√(2) − 3 :: 괄호가 있으면 분배법칙을 써요. 루트 18은 3루트 2로 줄이고, 3은 루트가 없으니 따로 둡니다. // With brackets, distribute. Root eighteen shrinks to three root two, and the three has no root, so it stays separate.
: 줄이고, 유리화하고, 안이 같은 것끼리만 모은다. // Simplify, rationalize, then combine only those with the same inside.`;
  W.g3u2 = `
# 곱셈 공식
: 곱셈 공식은 분배법칙을 미리 해 둔 결과예요. 그림으로 보면 외우지 않아도 저절로 보입니다. // Special products are just the distributive law done in advance. With a picture you hardly need to memorize them.
: 한 변이 a 더하기 b인 정사각형 땅을 생각해 봐요. 가로도 a와 b로, 세로도 a와 b로 나누면 네 조각이 생깁니다. // Picture a square plot with side a plus b. Split both the width and the height into a and b, and you get four pieces.
$ (a + b)^2 = a^2 + 2ab + b^2 :: 큰 정사각형 a의 제곱, 작은 정사각형 b의 제곱, 그리고 똑같은 직사각형 ab가 두 개. 그래서 가운데가 2ab예요. // A big square, a small square, and two identical rectangles a by b. That is where two a b comes from.
$ (3 + 4)^2 = 49,   3^2 + 4^2 = 25 :: 많은 친구들이 가운데를 빠뜨리고 a의 제곱 더하기 b의 제곱이라고 해요. 숫자를 넣으면 49와 25, 전혀 다르죠. 직사각형 두 개, 24가 빠진 거예요. // Many people forget the middle. Try numbers: forty-nine against twenty-five. The missing twenty-four is the two rectangles.
$ (a − b)^2 = a^2 − 2ab + b^2 :: 빼기일 때는 가운데만 빼기예요. 마지막 b의 제곱은 빼기 b를 두 번 곱한 것이니 더하기입니다. // With a minus, only the middle is negative. The last term is negative b times negative b, so it is positive.
$ (a + b)(a − b) = a^2 − ab + ab − b^2 = a^2 − b^2 :: 합과 차를 곱하면 가운데 두 항이 서로 지워져요. 그래서 제곱의 차만 남습니다. // Multiply a sum by a difference and the two middle terms cancel, leaving a difference of squares.
$ (x + 2)(x + 3) = x^2 + 5x + 6 :: 더해서 5, 곱해서 6. x의 계수는 두 수의 합, 상수항은 두 수의 곱이에요. // Two and three add to five and multiply to six. The x coefficient is the sum, and the constant is the product.
? 2x 더하기 1을 제곱하면 첫 항은 2x 제곱일까요? // If you square two x plus one, is the first term two x squared?
$ (2x + 1)^2 = 4x^2 + 4x + 1 :: 4x 제곱이에요. 2x를 통째로 제곱하니 2도 제곱해야죠. 가운데는 2 곱하기 2x 곱하기 1, 4x입니다. // It is four x squared. The whole of two x is squared, including the two. The middle is two times two x times one, four x.
: 제곱에는 직사각형 두 개, 합과 차의 곱은 제곱의 차. 잊으면 그림을 그리세요. // A square has two rectangles in it; sum times difference gives a difference of squares. If you forget, draw the picture.
# 수의 계산에 이용
: 102의 제곱을 암산으로 할 수 있을까요? 곱셈 공식을 알면 마술사처럼 할 수 있어요. // Can you square 102 in your head? With special products, you can do it like a magician.
$ 102^2 = (100 + 2)^2 :: 비결은 쉬운 수로 바꾸는 거예요. 102는 100에서 2를 더한 수. // The secret is to use an easy number. 102 is 100 plus two.
$ = 10000 + 400 + 4 = 10404 :: 100의 제곱은 만, 가운데는 2 곱하기 100 곱하기 2로 400, 끝은 4. 답은 10404예요. // A hundred squared is ten thousand. The middle is two times a hundred times two, four hundred. The end is four. So 10,404.
$ 103 × 97 = (100 + 3)(100 − 3) :: 103 곱하기 97은 어떨까요? 100에서 하나는 3이 크고 하나는 3이 작아요. 합과 차의 곱이죠! // How about 103 times 97? One is three above a hundred, the other three below. Sum times difference!
$ = 10000 − 9 = 9991 :: 만에서 9를 빼면 9991. 순식간이에요. // Ten thousand minus nine: 9991. Done.
? 98의 제곱은 어떻게 할까요? // How would you square ninety-eight?
$ (100 − 2)^2 = 10000 − 400 + 4 = 9604 :: 100에서 2를 뺀 수니까 만 빼기 400 더하기 4, 9604입니다. 마지막 4는 더한다는 것을 조심하세요. // It is a hundred minus two: ten thousand minus four hundred plus four, 9604. Careful, the last four is added.
$ {1|√(3) − 1} = {√(3) + 1|(√(3) − 1)(√(3) + 1)} = {√(3) + 1|2} :: 분모가 루트 3 빼기 1처럼 두 항이면, 부호만 바꾼 루트 3 더하기 1을 곱해요. 합과 차의 곱이라 3 빼기 1, 루트가 사라집니다. // If the bottom has two terms, like root three minus one, multiply by its partner with the sign changed. Sum times difference gives three minus one, and the root is gone.
$ x + y = 5,  xy = 3   →   x^2 + y^2 = 25 − 6 = 19 :: 합이 5, 곱이 3인 두 수의 제곱의 합은 두 수를 몰라도 돼요. 합의 제곱 25에서 2 곱하기 곱, 6을 빼면 19입니다. // If two numbers have sum five and product three, you can find the sum of their squares without knowing them. Take twice the product from the square of the sum: nineteen.
: 쉬운 수에서 조금 더하고 뺀 모양을 찾으세요. 계산하기 전에 3초만 살펴보면 됩니다. // Look for an easy number plus or minus a little. Just look for three seconds before you calculate.
# 인수분해의 순서
: 곱셈은 재료를 섞어 요리를 만드는 것, 인수분해는 요리를 보고 재료를 알아내는 거예요. 거꾸로 가니까 조금 더 어렵지만, 순서가 있으면 할 수 있어요. // Expanding mixes ingredients into a dish. Factoring looks at the dish and names the ingredients. Working backwards is harder, but a routine helps.
$ 6x^2 y − 9xy :: 첫 번째로 할 일은 언제나 공통인수 찾기예요. 두 항에 똑같이 들어 있는 것이 무엇일까요? // The first job is always a common factor. What do both terms share?
$ = 3xy(2x − 3) :: 숫자는 3, 문자는 x와 y. 3xy를 앞으로 꺼내면 안에는 2x 빼기 3이 남아요. 다시 곱해서 맞는지 확인합니다. // A three, an x and a y. Pull out three x y and two x minus three is left. Multiply back to check.
$ x^2 y + xy = xy(x + 1) :: 한 항이 통째로 나가면 0이 아니라 1이 남아요. xy를 xy로 나누면 1이니까요. 이 1을 빠뜨리는 실수가 많습니다. // If a whole term is pulled out, one is left, not zero, because x y over x y is one. Many people lose that one.
$ x^2 − 9 = (x + 3)(x − 3) :: 두 번째로 항이 두 개이고 제곱 빼기 제곱이면, 합과 차의 곱으로 나눕니다. // Second, if there are two terms, a square minus a square, split it into sum times difference.
$ x^2 + 6x + 9 = (x + 3)^2 :: 세 번째, 항이 세 개이고 양 끝이 제곱이면 완전제곱식인지 보세요. 가운데가 두 수를 곱한 것의 두 배면 맞아요. // Third, if there are three terms with squares at both ends, look for a perfect square. The middle should be twice the product.
: 네 번째, 아니면 합과 곱이 맞는 두 수를 찾습니다. // Fourth, otherwise look for two numbers with the right sum and product.
? 2x 제곱 빼기 18은 어떻게 할까요? 18은 제곱수가 아닌데요. // What about two x squared minus eighteen? Eighteen is not a square.
$ 2x^2 − 18 = 2(x^2 − 9) = 2(x + 3)(x − 3) :: 공통인수 2를 먼저 꺼내면 숨어 있던 제곱의 차가 나타나요. 그래서 순서가 중요합니다. // Take out the two first and a hidden difference of squares appears. That is why order matters.
: 마지막에는 더 나눌 수 있는지 한 번 더 보세요. 공통인수, 공식, 합과 곱, 그리고 다시 확인. // At the end, look once more for further splitting. Common factor, formulas, sum and product, then check.
# x^2 + px + q
: 수수께끼예요. 곱하면 12, 더하면 7인 두 수는? 이 수수께끼를 풀 수 있으면 인수분해도 할 수 있습니다. // A riddle: two numbers multiply to twelve and add to seven. What are they? Solve that and you can factor.
$ (x + a)(x + b) = x^2 + (a + b)x + ab :: 전개해 보면 까닭이 보여요. x의 계수는 두 수의 합, 상수항은 두 수의 곱이니까요. // Expanding shows why. The x coefficient is the sum of the numbers and the constant is their product.
$ 12 = 1 × 12 = 2 × 6 = 3 × 4 :: 찾을 때는 곱부터 시작하세요. 더해서 7인 수는 끝없이 많지만, 곱해서 12인 짝은 몇 개뿐이에요. // Begin with the product. Endless pairs add to seven, but only a few multiply to twelve.
$ 3 + 4 = 7   →   x^2 + 7x + 12 = (x + 3)(x + 4) :: 이 중에서 더해서 7이 되는 짝은 3과 4. 끝났어요. // Among them, three and four add to seven. Done.
? x 제곱 빼기 7x 더하기 12라면 어떻게 될까요? // What about x squared minus seven x plus twelve?
$ (−3) + (−4) = −7   →   (x − 3)(x − 4) :: 곱이 양수면 두 수의 부호가 같아요. 합이 음수니까 둘 다 음수, 빼기 3과 빼기 4입니다. // A positive product means equal signs. The sum is negative, so both are negative.
$ x^2 − 2x − 15 :: 이번에는 곱이 음수예요. 그러면 하나는 양수, 하나는 음수. // Now the product is negative, so one is positive and one is negative.
$ 3 × (−5) = −15,   3 + (−5) = −2   →   (x + 3)(x − 5) :: 3과 5인데 합이 빼기 2니까, 절댓값이 큰 5 쪽이 음수예요. // Three and five, with sum negative two. The larger one, five, takes the minus.
: 답을 전개해서 확인하는 습관을 들이세요. 부호가 뒤바뀐 실수는 확인하면 바로 잡힙니다. // Make a habit of expanding your answer. A swapped sign shows up at once.
: 곱부터 찾고, 부호로 줄이고, 합으로 고른다. // List by product, narrow by signs, choose by sum.
# ax^2 + bx + c
: 이제 x 제곱 앞에 수가 있는 경우예요. 두 수만 찾으면 되던 것이 네 수를 찾는 퍼즐이 됩니다. 십자 모양으로 놓고 풀어 볼게요. // Now there is a number in front of x squared. Instead of two numbers, we need four. Let's use the cross method.
$ 2x^2 + 7x + 3 :: 앞의 2와 뒤의 3을 각각 두 수의 곱으로 나눠요. 2는 1과 2, 3은 1과 3이나 3과 1. // Split the front two and the back three into products. Two is one and two; three is one and three, in either order.
$ (x + 1)(2x + 3):   3 + 2 = 5 ✗ :: 먼저 이렇게 놓아 봐요. 대각선으로 곱하면 1 곱하기 3은 3, 2 곱하기 1은 2, 더해서 5. 7이 아니네요. // Try this first. Multiply across: one times three, plus two times one, is five. Not seven.
$ (x + 3)(2x + 1):   1 + 6 = 7 ✓ :: 뒤의 수를 바꿔 놓으면 1 곱하기 1은 1, 2 곱하기 3은 6, 더해서 7. 맞았어요! // Swap the back numbers. One times one, plus two times three, is seven. Got it!
: 답을 쓸 때는 가로로 읽어요. 윗줄 x와 3, 아랫줄 2x와 1. 곱할 때는 대각선, 읽을 때는 가로. 이걸 섞으면 틀립니다. // Read the answer along the rows: x with three, two x with one. Multiply diagonally, read horizontally. Do not mix them up.
? 왜 대각선으로 곱할까요? // Why multiply diagonally?
: 전개할 때 x항이 나오는 곳이 바깥쪽끼리와 안쪽끼리의 곱이기 때문이에요. 십자로 놓으면 그 두 곱이 대각선에 놓입니다. // Because when you expand, the x terms come from the outer pair and the inner pair, and those lie on the diagonals.
$ 3x^2 − 5x − 2 = (3x + 1)(x − 2) :: 음수가 있으면 부호도 함께 넣어 봐요. 3 곱하기 빼기 2는 빼기 6, 1 곱하기 1은 1, 더해서 빼기 5입니다. // With negatives, include the signs. Three times negative two is negative six, plus one is negative five.
$ 4x^2 + 14x + 6 = 2(2x^2 + 7x + 3) :: 시작하기 전에 공통인수를 꼭 확인하세요. 2를 꺼내면 숫자가 작아져서 퍼즐이 쉬워져요. // Before you start, check for a common factor. Taking out two makes the puzzle smaller.
: 대각선으로 곱해 더한 것이 가운데 수가 되면 성공, 답은 가로로 읽는다. // When the diagonals add to the middle number, you win. Read the answer across.
# 완전제곱식이 될 조건
: 정사각형 타일을 맞추는데 귀퉁이 하나가 비어 있어요. 몇 장을 더 채우면 완전한 정사각형이 될까요? 이것이 완전제곱식의 비밀이에요. // You are laying a square of tiles, but one corner is missing. How many more do you need? That is the secret of perfect squares.
$ x^2 + 10x + k :: x 제곱은 한 변이 x인 정사각형, 10x는 직사각형이에요. 10x를 반으로 나눠 5x씩 오른쪽과 아래에 붙입니다. // X squared is a square of side x. Split ten x into two strips of five x, and place one on the right and one below.
$ 5 × 5 = 25 :: 그러면 귀퉁이에 가로 5, 세로 5인 빈칸이 생겨요. 채우려면 25가 필요하죠. // That leaves an empty corner, five by five. It needs twenty-five.
$ x^2 + 10x + 25 = (x + 5)^2 :: 그래서 k는 25. 절반의 제곱이라는 규칙은 바로 이 귀퉁이에서 나온 거예요. // So k is twenty-five. The rule, half of it squared, comes from that corner.
$ ({p|2})^2 :: x의 계수를 반으로 나누고 제곱한다. 먼저 제곱하고 반으로 나누면 안 됩니다. // Halve the coefficient of x, then square. Not the other way around.
? 거꾸로 x 제곱 더하기 kx 더하기 9가 완전제곱식이면 k는 얼마일까요? // Backwards: if x squared plus k x plus nine is a perfect square, what is k?
$ (x + 3)^2 = x^2 + 6x + 9,   (x − 3)^2 = x^2 − 6x + 9 :: 9는 3의 제곱이기도 하고 빼기 3의 제곱이기도 해요. 그래서 6과 빼기 6, 두 개입니다. 하나만 쓰면 반만 맞아요. // Nine is three squared and also negative three squared. So k is six or negative six. One answer is only half right.
$ 4x^2 + 12x + 9 = (2x + 3)^2 :: 앞에 4가 있으면 2x의 제곱으로 봐요. 가운데는 2 곱하기 2x 곱하기 3으로 12x, 딱 맞습니다. // With a four in front, think of it as two x, squared. The middle is two times two x times three, twelve x. It fits.
: 상수항을 구하면 하나, 가운데를 구하면 플러스 마이너스. 정사각형의 귀퉁이를 떠올리세요. // The constant has one answer; the middle has plus or minus. Think of the missing corner.`;
  W.g3u3 = `
# 이차방정식
: 넓이가 정해진 땅의 가로와 세로를 구하거나, 공이 언제 땅에 떨어지는지 알고 싶을 때 x 제곱이 들어간 방정식이 나와요. // To find the sides of a plot with a given area, or when a ball lands, you meet equations with x squared.
$ ax^2 + bx + c = 0   (a ≠ 0) :: 모두 왼쪽으로 옮겨 정리했을 때 x 제곱이 남으면 이차방정식이에요. a가 0이면 x 제곱이 사라지니 안 됩니다. // Move everything to the left. If x squared survives, it is quadratic. If a were zero, x squared would vanish.
? x 곱하기 x 더하기 2는 x 제곱 더하기 5. x 제곱이 보이니까 이차방정식일까요? // X times the bracket x plus two equals x squared plus five. There is an x squared, so is it quadratic?
$ x^2 + 2x = x^2 + 5   →   2x − 5 = 0 :: 정리해 보면 양쪽의 x 제곱이 지워져요. 남는 것은 일차방정식입니다. 겉모습이 아니라 정리한 다음을 봐야 해요. // Tidy it up and the x squared terms cancel. What is left is linear. Judge it after tidying, not by its looks.
: 해는 넣었을 때 참이 되는 x의 값이에요. 이차방정식은 해를 두 개까지 가질 수 있습니다. // A solution is a value of x that makes it true. A quadratic can have up to two.
$ x^2 − 5x + 6 = 0,   x = 2:  4 − 10 + 6 = 0 ✓ :: 2를 넣으면 4 빼기 10 더하기 6은 0. 맞으니 해예요. // Put in two: four minus ten plus six is zero. It works.
$ x = 3:  9 − 15 + 6 = 0 ✓ :: 3을 넣어도 0이 돼요. 그래서 해는 2와 3, 두 개입니다. // Three gives zero as well. So there are two solutions, two and three.
$ x^2 + kx − 6 = 0,  x = 2   →   4 + 2k − 6 = 0   →   k = 1 :: 해를 알려 주고 모르는 k를 묻기도 해요. 해는 넣으면 참이니까, 2를 넣고 k에 대한 방정식을 풀면 1이에요. // Sometimes you are given a solution and asked for k. A solution makes it true, so put in two and solve: k is one.
: 모두 왼쪽으로 옮겨 x 제곱이 남는지 본다. 해는 넣으면 참이 된다. // Move everything left and see if x squared remains. Solutions make it true.
# 푸는 방법 고르기
: 못을 박을 때는 망치, 나사를 돌릴 때는 드라이버를 쓰죠. 이차방정식도 모양에 맞는 도구를 고르면 쉬워집니다. // Use a hammer for nails and a screwdriver for screws. Quadratics are easier too, with the right tool.
$ A × B = 0   →   A = 0  또는  B = 0 || A × B = 0   →   A = 0  or  B = 0 :: 첫 번째 도구는 인수분해예요. 두 수를 곱해서 0이 되려면 적어도 하나는 0이어야 한다는 성질을 씁니다. // The first tool is factoring. If two numbers multiply to zero, at least one of them must be zero.
$ x^2 − 5x + 6 = (x − 2)(x − 3) = 0   →   x = 2, 3 :: 곱해서 6, 더해서 빼기 5. x 빼기 2가 0이거나 x 빼기 3이 0이니까 x는 2 또는 3이에요. // The numbers multiply to six and add to negative five. So x minus two is zero or x minus three is zero: two or three.
: 여기서 오른쪽이 꼭 0이어야 해요. 곱해서 6이 되는 수는 2와 3도 있고 1과 6도 있어서 아무것도 정해지지 않거든요. // The right side must be zero. If the product were six, it could be two and three, or one and six, and nothing would be settled.
$ (x − 3)^2 = 5   →   x − 3 = ±√(5)   →   x = 3 ± √(5) :: 두 번째 도구는 제곱근이에요. 괄호의 제곱이 수와 같으면 바로 루트를 씌웁니다. 플러스 마이너스를 잊지 마세요. // The second tool is the square root. If a squared bracket equals a number, take roots at once. Do not forget the plus or minus.
: 세 번째는 근의 공식. 무엇이든 풀 수 있지만 계산이 많으니 앞의 두 가지가 안 될 때 꺼내세요. // The third is the quadratic formula. It solves everything but takes more work, so save it for when the others fail.
? x 제곱은 3x. 양쪽을 x로 나누면 x는 3. 이렇게 풀어도 될까요? // X squared equals three x. Can we divide both sides by x and say x is three?
$ x^2 − 3x = 0   →   x(x − 3) = 0   →   x = 0, 3 :: 안 돼요. x가 0일 수도 있는데 0으로 나누면 그 해가 사라져 버립니다. 옮겨서 인수분해하면 0과 3, 두 개가 나와요. // No. X might be zero, and dividing by it throws that solution away. Move it over and factor: zero and three.
: 인수분해, 제곱근, 근의 공식 순서로 살펴보고, x로는 절대 나누지 않는다. // Try factoring, then roots, then the formula. And never divide by x.
# 완전제곱식 만들기
: 인수분해가 안 되는 방정식은 어떻게 할까요? 억지로라도 괄호의 제곱을 만들면 루트를 씌워 풀 수 있습니다. // What if it will not factor? We can force it into a squared bracket, then take roots.
$ x^2 + 6x + 2 = 0   →   x^2 + 6x = −2 :: 먼저 상수항을 오른쪽으로 보내 자리를 비워요. // First, send the constant to the right to make space.
: x 제곱 더하기 6x를 정사각형으로 만들려면 귀퉁이에 무엇을 채워야 할까요? 6의 절반 3, 제곱해서 9예요. // To turn x squared plus six x into a square, what fills the corner? Half of six is three, squared is nine.
$ x^2 + 6x + 9 = −2 + 9 :: 왼쪽에 9를 더했으니 저울이 기울지 않게 오른쪽에도 9를 더합니다. 이걸 잊는 실수가 가장 많아요. // We added nine on the left, so add nine on the right to keep the balance. Forgetting this is the most common slip.
$ (x + 3)^2 = 7 :: 왼쪽은 완전한 정사각형, 오른쪽은 7. // The left is a perfect square, and the right is seven.
$ x + 3 = ±√(7)   →   x = −3 ± √(7) :: 루트를 씌우고 3을 옮기면 끝이에요. // Take roots, move the three, and finish.
? x 제곱 앞에 2가 붙어 있으면 어떻게 할까요? // What if there is a two in front of x squared?
$ 2x^2 − 8x + 2 = 0   →   x^2 − 4x + 1 = 0 :: 먼저 전체를 2로 나눠서 앞을 1로 만들어요. 그래야 정사각형을 만들 수 있거든요. // Divide everything by two first, so that x squared stands alone. Then you can build the square.
$ x^2 − 4x + 4 = −1 + 4   →   (x − 2)^2 = 3   →   x = 2 ± √(3) :: 빼기 4의 절반은 빼기 2, 제곱하면 4. 양쪽에 더해서 풀면 2 플러스 마이너스 루트 3입니다. // Half of negative four is negative two, squared is four. Add it to both sides, and x is two plus or minus root three.
: 앞을 1로, 상수항은 오른쪽으로, 절반의 제곱을 양쪽에. 이 방법에서 근의 공식이 태어났어요. // Make the front one, move the constant, add half squared to both sides. The quadratic formula was born from this.
# 근의 공식
: 매번 정사각형을 만드는 것은 힘들죠. 그래서 숫자 대신 a, b, c로 딱 한 번만 해 두면 영원히 쓸 수 있습니다. 그것이 근의 공식이에요. // Completing the square every time is tiring. Do it just once with the letters a, b and c, and you can use the result forever.
$ x^2 + {b|a}x = −{c|a} :: a로 나누고 상수항을 옮겨요. 방금 배운 순서와 똑같죠. // Divide by a and move the constant, just as before.
$ (x + {b|2a})^2 = {b^2 − 4ac|4a^2} :: 절반의 제곱을 양쪽에 더하고 통분하면 이렇게 됩니다. 여기서 b 제곱 빼기 4ac가 나타나요. // Add half squared to both sides and combine the fractions. Here b squared minus four a c appears.
$ x = {−b ± √(b^2 − 4ac)|2a} :: 루트를 씌우고 옮기면 완성. 빼기 b 플러스 마이너스 루트 b 제곱 빼기 4ac, 전체를 2a로 나눈다. // Take roots and rearrange: negative b, plus or minus the root of b squared minus four a c, all over two a.
$ x^2 + 3x + 1 = 0:   a = 1,  b = 3,  c = 1 :: 써 볼까요? 가장 먼저 a, b, c를 부호까지 적어 두세요. // Let's use it. First write down a, b and c with their signs.
$ b^2 − 4ac = 9 − 4 = 5   →   x = {−3 ± √(5)|2} :: 루트 안을 먼저 계산하면 5. 그다음 넣으면 끝이에요. 분수 줄은 빼기 3까지 전부 덮어야 합니다. // Work out the inside first: five. Then substitute. The fraction line must cover everything, including the negative three.
? c가 음수일 때, 예를 들어 빼기 2라면 빼기 4ac는 어떻게 될까요? // If c is negative, say negative two, what happens to minus four a c?
$ b^2 − 4 × 1 × (−2) = b^2 + 8 :: 음수에 음수를 곱해서 더하기가 돼요. 그래서 부호까지 적으라고 한 겁니다. // Negative times negative becomes plus. That is why we write down the signs.
$ x^2 + 6x + 2 = 0   →   x = −3 ± √(9 − 2) = −3 ± √(7) :: b가 짝수면 절반만 쓰는 짧은 공식이 있어요. 6의 절반 3을 써서 바로 빼기 3 플러스 마이너스 루트 7. 마지막 약분을 미리 한 것뿐입니다. // If b is even, a shorter version uses half of it. With three, we get negative three plus or minus root seven at once. It just does the final reducing early.
: a, b, c를 부호까지 적고, 루트 안부터 계산하고, 전체를 2a로 나눈다. // Write a, b, c with signs, do the inside first, then divide everything by two a.
# 근의 개수
: 방정식을 풀지 않고도 해가 몇 개인지 알 수 있을까요? 근의 공식에서 루트 안만 들여다보면 됩니다. // Can you tell how many solutions there are without solving? Just peek inside the root of the formula.
$ b^2 − 4ac :: 플러스 마이너스 뒤에 있는 루트의 안쪽이에요. 이 수의 부호가 모든 것을 결정합니다. // This is the part inside the root, after the plus or minus. Its sign decides everything.
$ b^2 − 4ac > 0   →   2 :: 양수면 루트 값이 있으니, 더한 것과 뺀 것이 서로 달라요. 해는 두 개. // If positive, adding and subtracting the root give different answers: two solutions.
$ b^2 − 4ac = 0   →   1 :: 0이면 0을 더하나 빼나 똑같죠. 두 해가 하나로 겹쳐서 중근이 됩니다. // If zero, adding or subtracting zero is the same. The two merge into one repeated solution.
$ b^2 − 4ac < 0   →   0 :: 음수면 제곱해서 음수가 되는 실수가 없으니 해가 없어요. // If negative, no real number has a negative square, so there is no solution.
? x 제곱 더하기 2x 더하기 5는 0. 해는 몇 개일까요? // X squared plus two x plus five equals zero. How many solutions?
$ 4 − 20 = −16 < 0 :: 4 빼기 20은 빼기 16, 음수예요. 그래서 실수인 해가 없습니다. // Four minus twenty is negative sixteen. So there are no real solutions.
: 그림으로 보면 더 재미있어요. 이차함수의 그래프가 x축을 두 번 지나면 두 개, 살짝 닿으면 한 개, 떠 있으면 없는 거예요. // The picture is fun: if the parabola crosses the x-axis twice, two; if it just touches, one; if it floats above, none.
$ x^2 + 6x + k = 0,  36 − 4k = 0   →   k = 9 :: 중근을 가지는 k를 구하라는 문제는 이 값을 0으로 놓으면 됩니다. k는 9. 완전제곱식이 되는 조건과 똑같죠? // To find k for a repeated solution, set it equal to zero. K is nine, the same as the perfect square condition.
: 양수면 두 개, 0이면 한 개, 음수면 없다. // Positive, two. Zero, one. Negative, none.
# 활용
: 이차방정식 문제에서는 해가 두 개 나와도 답은 하나일 때가 많아요. 왜 하나를 버려야 하는지 살펴봅시다. // With quadratic word problems, you often get two solutions but only one answer. Let's see why one is thrown away.
: 연속한 두 자연수의 곱이 56이에요. 두 수는 무엇일까요? // The product of two consecutive positive whole numbers is fifty-six. What are they?
$ x(x + 1) = 56 :: 작은 수를 x라고 하면 큰 수는 x 더하기 1. 곱이 56입니다. // Call the smaller one x and the larger x plus one. Their product is fifty-six.
$ x^2 + x − 56 = 0   →   (x + 8)(x − 7) = 0 :: 오른쪽을 0으로 만들고 인수분해해요. 곱해서 빼기 56, 더해서 1인 수는 8과 빼기 7입니다. // Make the right side zero and factor. Eight and negative seven multiply to negative fifty-six and add to one.
$ x = −8,  x = 7 :: 해는 빼기 8과 7. 그런데 자연수라고 했으니 빼기 8은 버려요. 답은 7과 8입니다. // The solutions are negative eight and seven. We need positive numbers, so drop negative eight. The answer is seven and eight.
: 여기서 답을 7이라고만 쓰면 안 돼요. 두 수를 물었으니까요. // Do not answer just seven. The question asked for both.
? 가로가 세로보다 3미터 길고 넓이가 40제곱미터인 밭의 세로는 얼마일까요? // A garden is three metres longer than it is wide, and its area is forty square metres. How wide is it?
$ x(x + 3) = 40   →   (x + 8)(x − 5) = 0   →   x = 5 :: 세로를 x라고 하면 가로는 x 더하기 3. 길이는 음수일 수 없으니 5미터예요. 확인하면 5 곱하기 8은 40, 맞습니다. // Let the width be x, so the length is x plus three. A length cannot be negative, so five metres. Check: five times eight is forty.
$ −5t^2 + 20t = 15   →   t^2 − 4t + 3 = 0   →   t = 1, 3 :: 때로는 두 개가 다 답이에요. 위로 던진 공의 높이가 15미터인 순간은 올라갈 때 1초, 내려올 때 3초입니다. 무조건 하나를 버리는 것이 아니라 상황을 봐야 해요. // Sometimes both count. A ball thrown up is at fifteen metres after one second going up and after three coming down. Do not drop one automatically; look at the story.
: 식을 세우고, 풀고, 상황에 맞는지 확인한다. 마지막 단계가 점수를 지켜 줍니다. // Set up, solve, and check against the story. That last step protects your marks.`;
  W.g3u4 = `
# y = ax^2
: 분수에서 뿜어 나온 물줄기, 던진 농구공. 이 곡선이 포물선이에요. 던질 포라는 한자처럼, 물건을 던졌을 때 그리는 선이죠. 가장 단순한 것부터 볼게요. // Water from a fountain, a basketball in flight: their curves are parabolas. Let's start with the simplest one.
$ y = x^2:   4, 1, 0, 1, 4 :: x에 빼기 2, 빼기 1, 0, 1, 2를 넣으면 4, 1, 0, 1, 4. 가운데 0을 기준으로 왼쪽과 오른쪽이 똑같아요. // For x from negative two to two, we get four, one, zero, one, four. The left mirrors the right.
: 음수도 제곱하면 양수가 되기 때문이에요. 그래서 y축을 접는 선으로 하는 대칭 모양이고, 맨 아래 점 원점이 꼭짓점입니다. // That is because negatives square to positives. So the curve is symmetric about the y-axis, and its lowest point, the origin, is the vertex.
$ y = 2x^2:   8, 2, 0, 2, 8 :: 앞에 2를 곱하면 높이가 모두 두 배예요. 더 빨리 치솟으니 폭이 좁아집니다. // Multiply by two and every height doubles. It climbs faster, so it looks narrower.
$ y = {1|2}x^2 :: 2분의 1을 곱하면 높이가 절반이라 넓게 퍼져요. 수가 커질수록 폭이 넓어질 것 같지만 반대입니다. // Multiply by one half and it spreads out. You might expect a bigger number to make it wider, but it is the opposite.
$ y = −x^2 :: 빼기를 붙이면 높이가 모두 아래로 뒤집혀요. 그릇이 언덕이 됩니다. // Put a minus in front and every height flips down. The bowl becomes a hill.
? 빼기 3x 제곱과 2x 제곱 중 어느 쪽의 폭이 더 좁을까요? // Which is narrower: negative three x squared or two x squared?
: 빼기 3 쪽이에요. 폭은 부호를 떼고 절댓값만 봅니다. 3이 2보다 크니 더 좁아요. 부호는 방향만 정하죠. // The negative three. For width, ignore the sign and compare sizes. The sign only decides the direction.
$ x = −3:   y = 2 × (−3)^2 = 2 × 9 = 18 :: 값을 넣을 때는 제곱을 먼저 하고 2를 곱해요. 빼기 6을 제곱해 36이라고 하면 틀립니다. // When substituting, square first and then multiply by two: eighteen. Squaring negative six to get thirty-six is wrong.
: 부호는 방향, 절댓값은 폭, 꼭짓점은 원점. // Sign gives direction, size gives width, and the vertex is the origin.
# 평행이동
: 포물선을 투명한 종이에 그려서 옆으로, 위로 밀어 봐요. 모양은 그대로이고 자리만 바뀌죠. 식은 어떻게 바뀔까요? // Draw a parabola on clear film and slide it. The shape stays; only the place changes. How does the formula change?
$ y = x^2 + 3 :: 위로 3만큼 올리는 것은 쉬워요. 모든 높이에 3을 더하면 되니 뒤에 3을 붙입니다. // Moving up three is easy: add three to every height, so put plus three at the end.
? 오른쪽으로 2만큼 옮기면 x 더하기 2일까요, x 빼기 2일까요? // Moving right by two: is it x plus two or x minus two?
$ y = (x − 2)^2 :: 빼기예요. 이상하죠? 꼭짓점을 생각하면 됩니다. 꼭짓점은 제곱 안이 0이 되는 곳인데, x 빼기 2가 0이 되려면 x가 2. 정말 오른쪽 2에 꼭짓점이 있어요. // It is minus. Odd, isn't it? Think of the vertex, where the bracket is zero. X minus two is zero when x is two, and that is indeed two to the right.
: 도착한 점의 x에서 2를 빼야 원래 자리의 값을 찾을 수 있다고 생각해도 좋아요. // You can also think: from the new place, go back two to find the original height.
$ y = (x − 2)^2 + 3   →   (2, 3) :: 둘을 합치면 꼭짓점은 2 콤마 3. 괄호 안은 부호를 반대로, 뒤의 수는 그대로 읽으세요. // Combine the two and the vertex is two comma three. Reverse the sign inside the bracket and read the last number as it is.
$ y = a(x − p)^2 + q   →   (p, q),  x = p :: 이 모양을 표준형이라고 해요. 꼭짓점과 축이 바로 보이는 편한 모양입니다. // This is vertex form. It shows you the vertex and the axis at a glance.
$ y = −2(x + 1)^2 − 4   →   (−1, −4) :: x 더하기 1이면 x는 빼기 1일 때 0이 되니 왼쪽이에요. 꼭짓점은 빼기 1 콤마 빼기 4. // With x plus one, the bracket is zero at negative one, so it moved left. The vertex is negative one comma negative four.
: 옮겨도 a는 변하지 않아요. 그러니 폭과 방향도 그대로입니다. // Sliding never changes a, so the width and direction stay the same.
: 꼭짓점이 궁금하면 괄호를 0으로 만드는 x를 찾으세요. // To find the vertex, look for the x that makes the bracket zero.
# 일반형을 표준형으로
: x 제곱 빼기 6x 더하기 11. 이 모양만 보면 꼭짓점이 어디인지 알 수 없죠. 표준형으로 바꾸면 보입니다. 비결은 이차방정식에서 배운 정사각형 만들기예요. // X squared minus six x plus eleven. You cannot see the vertex in that. Turn it into vertex form by completing the square.
$ y = x^2 − 6x + 11 :: x의 계수 빼기 6의 절반은 빼기 3, 제곱하면 9. 귀퉁이에 9가 필요해요. // Half of negative six is negative three, squared is nine. The corner needs nine.
$ = (x^2 − 6x + 9) − 9 + 11 :: 방정식과 달리 여기서는 반대쪽에 더할 수 없으니, 9를 더하고 곧바로 9를 뺍니다. 0을 더한 셈이라 값은 그대로예요. // Here there is no other side to balance, so add nine and take nine away. That adds zero, so nothing changes.
$ = (x − 3)^2 + 2   →   (3, 2) :: 앞의 세 개는 완전제곱식, 나머지는 2. 꼭짓점은 3 콤마 2입니다. // The first three make a perfect square, and two is left. The vertex is three comma two.
$ y = 2x^2 − 8x + 5 = 2(x^2 − 4x) + 5 :: x 제곱 앞에 2가 있으면 x가 있는 두 항만 2로 묶어요. 뒤의 5는 그대로 둡니다. // If there is a two in front, factor it out of the two x terms only. Leave the five alone.
$ = 2(x^2 − 4x + 4 − 4) + 5 :: 괄호 안에서 4를 더하고 뺍니다. // Inside the bracket, add four and take away four.
? 이제 빼기 4를 괄호 밖으로 꺼낼 때 그대로 빼기 4일까요? // When the minus four leaves the bracket, does it stay minus four?
$ = 2(x − 2)^2 − 8 + 5 = 2(x − 2)^2 − 3 :: 아니에요. 앞에 2가 곱해져 있으니 빼기 8이 되어 나와요. 여기서 가장 많이 틀립니다. 꼭짓점은 2 콤마 빼기 3. // No. It is multiplied by the two outside, so it comes out as minus eight. This is where most mistakes happen. The vertex is two comma negative three.
$ x = 0:   2 × 4 − 3 = 5  ✓ :: 확인은 x에 0을 넣어 보면 돼요. 처음 식도 5, 바꾼 식도 5. 맞았습니다. // To check, put in zero. Both forms give five.
: 묶고, 더하고 빼고, 나올 때 곱하고. // Factor out, add and subtract, and multiply on the way out.
# 축과 만나는 점
: 포물선이 두 축과 어디서 만나는지 알면 그래프를 훨씬 정확하게 그릴 수 있어요. 직선에서 배운 방법과 똑같습니다. // Knowing where a parabola meets the axes helps you draw it well. The method is the same as for lines.
$ y = x^2 − 2x − 8,   x = 0   →   y = −8 :: y축 위에서는 x가 0이에요. 0을 넣으면 뒤의 빼기 8만 남으니 y절편은 바로 읽을 수 있죠. // On the y-axis, x is zero. Only negative eight is left, so you can read the y-intercept directly.
$ y = 0   →   x^2 − 2x − 8 = 0 :: x축 위에서는 높이 y가 0. 그러면 이차방정식이 됩니다. 두 단원이 여기서 만나요. // On the x-axis, the height is zero, and that gives a quadratic equation. Two topics meet here.
$ (x − 4)(x + 2) = 0   →   x = 4, −2 :: 인수분해하면 4와 빼기 2. 포물선은 이 두 곳에서 x축을 지나갑니다. // Factor it: four and negative two. The parabola crosses there.
? 그러면 대칭축은 어디 있을까요? // So where is the axis of symmetry?
$ x = {4 + (−2)|2} = 1 :: 좌우가 똑같으니 두 점의 한가운데, x는 1이에요. 여기에 1을 넣으면 꼭짓점의 높이 빼기 9도 나옵니다. // The curve is symmetric, so it is halfway between them, at one. Put in one and you get the vertex height, negative nine.
: 모든 포물선이 x축과 두 번 만나는 것은 아니에요. b 제곱 빼기 4ac가 0이면 한 번 닿고, 음수면 만나지 않습니다. // Not every parabola meets the x-axis twice. If b squared minus four a c is zero it touches once; if negative, never.
: 하지만 y축과는 언제나 딱 한 번 만나요. x에 0을 넣으면 값이 하나 나오니까요. // But it always meets the y-axis exactly once, since x equal to zero gives one value.
$ {1|2} × 6 × 8 = 24 :: 세 점을 이은 삼각형의 넓이를 묻기도 해요. 밑변은 빼기 2에서 4까지 6, 높이는 8이니 24입니다. // You may be asked for the triangle through the three points. The base runs from negative two to four, six, and the height is eight: twenty-four.
: y절편은 x에 0, x절편은 y에 0, 축은 x절편의 한가운데. // Set x to zero, set y to zero, and the axis lies midway.
# 최댓값과 최솟값
: 롤러코스터의 가장 높은 곳, 그릇의 가장 낮은 곳. 포물선에서는 그곳이 언제나 꼭짓점이에요. // The top of a roller coaster, the bottom of a bowl. On a parabola, that spot is always the vertex.
$ y = 3(x − 1)^2 + 7 :: 제곱은 아무리 작아도 0이에요. 그러니 3 곱하기 제곱도 가장 작을 때 0입니다. // A square is never less than zero. So three times a square is zero at its smallest.
$ x = 1   →   y = 7 :: 그때 y는 7이고, 다른 곳에서는 모두 7보다 커요. 그래서 최솟값은 7. 그릇 모양이니 바닥이 있는 거죠. // Then y is seven, and everywhere else it is more. The minimum is seven, the bottom of the bowl.
? 이 함수의 최댓값은 얼마일까요? // What is the maximum of this function?
: 없어요. 양옆으로 끝없이 올라가니까요. 그릇은 최솟값만, 언덕은 최댓값만 있습니다. // There is none. The sides rise forever. A bowl has only a minimum, and a hill has only a maximum.
$ y = −2(x + 3)^2 + 5   →   5 :: 언덕 모양이면 0 이하인 것을 더하니 5가 가장 커요. // For a hill, we add something zero or less, so five is the greatest.
: 답은 꼭짓점의 y좌표예요. x좌표인 빼기 3을 쓰면 안 돼요. 그건 어디에서 최대가 되는지를 말하는 값입니다. // The answer is the y-coordinate of the vertex. Do not write negative three; that says where it happens.
$ y = x^2 − 4x + 1 = (x − 2)^2 − 3   →   −3 :: 일반형이면 먼저 표준형으로 바꾸세요. 최솟값은 빼기 3이에요. // In general form, convert first. The minimum is negative three.
$ x(20 − x) = −(x − 10)^2 + 100 :: 끈 40센티미터로 가장 넓은 직사각형을 만들려면? 가로가 x면 세로는 20 빼기 x. 넓이는 x가 10일 때 최대 100, 정사각형이 가장 넓습니다. // With forty centimetres of string, what is the largest rectangle? If the width is x, the height is twenty minus x. The area peaks at one hundred when x is ten: a square.
: 그릇은 최솟값, 언덕은 최댓값, 답은 꼭짓점의 높이. // Bowl, minimum. Hill, maximum. The answer is the height of the vertex.
# 식 구하기
: 이번에는 탐정처럼 그래프의 단서를 보고 식을 찾아요. 단서에 따라 알맞은 틀을 고르는 것이 핵심입니다. // Now be a detective: find the formula from clues. The key is to pick the right template.
$ y = a(x − p)^2 + q :: 꼭짓점을 알려 주면 표준형 틀을 꺼내요. 모르는 것이 a 하나뿐이라 편합니다. // If the vertex is given, use vertex form. Only a is unknown.
$ (1, 2)   →   y = a(x − 1)^2 + 2 :: 꼭짓점이 1 콤마 2라면 이렇게 되죠. // With vertex one comma two, it looks like this.
$ (3, 10):   10 = a × 4 + 2   →   a = 2 :: 지나는 점 3 콤마 10을 넣으면 3 빼기 1의 제곱은 4, 그래서 a는 2예요. a를 1이라고 마음대로 정하면 안 됩니다. // Put in the point three comma ten. Three minus one, squared, is four, so a is two. Never assume that a is one.
$ y = a(x − m)(x − n) :: x절편 두 개를 알려 주면 인수 꼴 틀이에요. x절편을 넣으면 0이 되도록 만든 식이죠. // If two x-intercepts are given, use factored form. It is built to be zero at both.
? x절편이 빼기 1과 3이고 0 콤마 6을 지나면 어떻게 될까요? // Intercepts negative one and three, passing through zero comma six. What is it?
$ 6 = a(0 + 1)(0 − 3) = −3a   →   a = −2 :: 0과 6을 넣으면 6은 빼기 3a, a는 빼기 2예요. 양쪽 끝이 아래로 가는 언덕 모양이네요. // Substitute: six equals negative three a, so a is negative two. A hill.
$ y = ax^2 + bx + c :: 평범한 점 세 개만 알려 주면 일반형이에요. 세 점을 넣어 연립방정식을 풉니다. 그중 x가 0인 점이 있으면 c를 바로 알 수 있으니 그것부터 넣으세요. // With just three ordinary points, use general form and solve a system. If one point has x equal to zero, use it first, because it gives c right away.
: 꼭짓점이면 표준형, x절편이면 인수 꼴, 세 점이면 일반형. // Vertex, vertex form. Intercepts, factored form. Three points, general form.`;
  W.g3u5 = `
# 삼각비의 뜻
: 경사로의 기울어진 각이 같으면, 짧은 경사로든 긴 경사로든 높이와 길이의 비는 똑같아요. 이 변하지 않는 비가 삼각비입니다. // If two ramps have the same angle, the ratio of height to length is the same, short or long. These fixed ratios are the trigonometric ratios.
: 왜 같을까요? 직각삼각형에서 한 예각이 같으면 두 각이 같으니 닮음이에요. 닮은 삼각형은 변의 비가 모두 같으니까요. // Why? Two right triangles with an equal acute angle are similar by A A, and similar triangles have equal side ratios.
: 먼저 변의 이름을 정해요. 직각의 맞은편이 빗변, 우리가 보는 각의 맞은편이 높이, 그 각 옆에 붙은 것이 밑변입니다. // Name the sides. Across from the right angle is the hypotenuse. Across from our angle is the opposite side, and beside it is the adjacent side.
$ sin A = {높이|빗변} || sin A = {opposite|hypotenuse} :: 사인은 빗변에 대한 높이의 비예요. // Sine compares the opposite side with the hypotenuse.
$ cos A = {밑변|빗변} || cos A = {adjacent|hypotenuse} :: 코사인은 빗변에 대한 밑변의 비. // Cosine compares the adjacent side with the hypotenuse.
$ tan A = {높이|밑변} || tan A = {opposite|adjacent} :: 탄젠트는 밑변에 대한 높이의 비, 바로 기울기예요. // Tangent compares opposite with adjacent. It is just the slope.
$ sin A = {3|5},   cos A = {4|5},   tan A = {3|4} :: 빗변 5, 높이 3, 밑변 4라면 이렇게 됩니다. // With hypotenuse five, opposite three and adjacent four, here they are.
? 같은 삼각형에서 다른 예각 C를 보면 사인 C는 얼마일까요? // In the same triangle, look from the other acute angle, C. What is sine C?
$ sin C = {4|5} :: 5분의 4예요. 보는 각이 바뀌면 맞은편도 바뀌니까요. 그래서 어느 각에서 보는지 정하는 것이 가장 먼저입니다. // Four fifths. Change the angle and the opposite side changes. So first decide which angle you are looking from.
: 빗변은 가장 기니까 사인과 코사인은 언제나 1보다 작아요. 1보다 크게 나왔다면 분수를 뒤집은 거예요. // The hypotenuse is longest, so sine and cosine of an acute angle are always below one. If yours is larger, the fraction is upside down.
# 특수각을 외우는 법
: 30도, 45도, 60도의 삼각비는 표를 외우지 않아도 돼요. 도형 두 개를 반으로 자르기만 하면 언제든 다시 만들 수 있습니다. // You need not memorize a table for 30, 45 and 60. Cut two shapes in half and you can rebuild it any time.
$ 1 : 1 : √(2) :: 한 변이 1인 정사각형을 대각선으로 자르면 45도 직각삼각형이에요. 빗변은 피타고라스 정리로 루트 2. // Cut a one by one square along its diagonal for the 45 degree triangle. Its hypotenuse is root two.
$ sin 45° = cos 45° = {1|√(2)} = {√(2)|2},   tan 45° = 1 :: 두 변이 같으니 사인과 코사인이 같고, 탄젠트는 1 나누기 1로 1이에요. // The two sides are equal, so sine equals cosine, and tangent is one over one.
$ 1 : √(3) : 2 :: 한 변이 2인 정삼각형을 반으로 자르면 밑변은 1, 빗변은 2, 높이는 4 빼기 1의 루트, 루트 3입니다. // Halve an equilateral triangle of side two: base one, hypotenuse two, and height the root of four minus one, root three.
: 이 삼각형의 각은 30도, 60도, 90도예요. 가장 짧은 1이 가장 작은 30도의 맞은편에 있습니다. // Its angles are 30, 60 and 90. The shortest side, one, is across from the smallest angle, 30.
$ sin 30° = {1|2},   cos 30° = {√(3)|2},   tan 30° = {1|√(3)} :: 30도에서 보면 맞은편은 1, 옆은 루트 3이에요. // From the 30 degree corner, the opposite is one and the adjacent is root three.
? 그럼 코사인 60도는 얼마일까요? // So what is cosine 60?
$ cos 60° = {1|2} = sin 30° :: 60도에서 보면 옆이 1이니 2분의 1. 사인 30도와 똑같죠? 한쪽의 맞은편이 다른 쪽의 옆이니까요. // From 60, the adjacent side is one, so one half. It equals sine 30, because one angle's opposite is the other's adjacent.
$ sin 30° + cos 60° = {1|2} + {1|2} = 1 :: 그래서 둘을 더하면 1이에요. 각을 더해서 사인 90도라고 계산하는 것이 아니라 값을 더하는 겁니다. // So they add to one. We add the values; we do not add the angles.
: 정사각형의 절반과 정삼각형의 절반. 시험지 구석에 이 두 그림부터 그리고 시작하세요. // Half a square and half an equilateral triangle. Sketch them in the corner of your test first.
# 0°와 90°
: 0도인 삼각형은 납작해서 그릴 수 없어요. 그런데 사인 0도라는 값은 있습니다. 어떻게 정했을까요? 사다리로 생각해 봐요. // A triangle with a zero angle is flat, so you cannot draw it. Yet sine zero has a value. How? Think of a ladder.
: 길이가 1인 사다리를 벽에 기대요. 사다리 길이가 빗변 1이니, 끝의 높이가 바로 사인, 바닥에서 벌어진 거리가 코사인입니다. // Lean a ladder of length one. Since the hypotenuse is one, the height it reaches is the sine, and the distance along the floor is the cosine.
$ sin 0° = 0,   cos 0° = 1 :: 사다리를 바닥에 완전히 눕히면 높이는 0, 바닥 거리는 1이 돼요. // Lay it flat: height zero, floor distance one.
$ sin 90° = 1,   cos 90° = 0 :: 똑바로 세우면 높이는 1, 바닥 거리는 0. 눕히면 0과 1, 세우면 1과 0입니다. // Stand it upright: height one, floor distance zero.
$ tan 0° = {0|1} = 0 :: 탄젠트는 높이 나누기 바닥 거리. 눕혔을 때는 0 나누기 1이니 0이에요. // Tangent is height over floor distance. Flat, it is zero over one, zero.
? 똑바로 세웠을 때 탄젠트 90도는 얼마일까요? // And standing upright, what is tangent 90?
$ tan 90° = {1|0}  ✗ :: 1을 0으로 나누어야 하니 정할 수 없어요. 90도에 가까워질수록 탄젠트는 끝없이 커집니다. 0이라고 쓰면 안 돼요. // It would need division by zero, so it is undefined. Near 90, the tangent grows without limit. Do not write zero.
: 각이 0도에서 90도로 커지면 사다리 끝은 올라가니 사인은 커지고, 바닥 거리는 줄어드니 코사인은 작아져요. // As the angle grows, the ladder reaches higher, so sine rises; the floor distance shrinks, so cosine falls.
$ sin 90° + cos 0° = 1 + 1 = 2 :: 문제에 섞여 나와도 사다리를 떠올리면 헷갈리지 않습니다. 둘 다 1이니 합은 2. // Even in a mixed question, picture the ladder. Both are one, so the total is two.
: 눕히면 높이 0, 세우면 높이 1. 이 그림 하나면 충분해요. // Flat, height zero. Upright, height one. One picture is enough.
# 길이 구하기
: 나무에 올라가지 않고 나무의 높이를 잴 수 있을까요? 각도 하나와 거리 하나만 알면 됩니다. 삼각비가 진짜로 쓰이는 순간이에요. // Can you measure a tree without climbing it? One angle and one distance are enough. This is trigonometry at work.
$ sin A = {높이|c}   →   높이 = c × sin A || sin A = {opposite|c}   →   opposite = c × sin A :: 빗변 c를 알면, 사인의 식 양쪽에 c를 곱해서 높이를 구해요. // If you know the hypotenuse c, multiply both sides by c to find the opposite side.
$ 밑변 = c × cos A || adjacent = c × cos A :: 같은 방법으로 밑변은 c 곱하기 코사인입니다. // In the same way, the adjacent side is c times cosine.
: 나무처럼 빗변을 모르고 바닥의 거리만 알 때는 높이와 밑변을 잇는 탄젠트를 써요. // For a tree we know the ground distance, not the hypotenuse, so use tangent, which links opposite and adjacent.
$ 20 × tan 45° = 20 × 1 = 20 :: 나무에서 20미터 떨어져서 꼭대기를 45도로 올려다봤어요. 눈에서 꼭대기까지 높이는 20미터입니다. // You stand twenty metres away and look up at 45 degrees. From eye level to the top is twenty metres.
? 그럼 나무의 높이는 20미터일까요? // So is the tree twenty metres tall?
$ 20 + 1.5 = 21.5 :: 눈은 땅에 있지 않죠. 눈높이 1.5미터를 더해서 21.5미터예요. 여기서 많이 틀립니다. // Your eyes are not on the ground. Add the 1.5 metres: 21.5. Many people miss this.
: 직각삼각형이 아닐 때는 어떻게 할까요? 직접 직각을 만들면 돼요. 꼭짓점에서 수선을 내려 두 개의 직각삼각형으로 나눕니다. // What if there is no right angle? Make one. Drop a perpendicular and split the shape into two right triangles.
$ 6 × sin 60° = 6 × {√(3)|2} = 3√(3) :: 한 변이 6이고 그 끝의 각이 60도라면, 내린 수선의 길이는 3루트 3이에요. // If a side is six and the angle at its end is 60, the perpendicular is three root three.
: 고르는 방법은 이래요. 아는 변과 구하는 변을 표시하고, 그 둘이 함께 들어 있는 삼각비를 고른다. // To choose: mark the side you know and the side you want, then pick the ratio that contains both.
# 삼각형의 넓이
: 삼각형의 넓이는 밑변 곱하기 높이의 절반이죠. 그런데 높이를 모르고 두 변과 그 사이의 각만 알면 어떻게 할까요? // The area of a triangle is half base times height. But what if you know only two sides and the angle between them?
: 높이를 만들면 됩니다. 변 a를 바닥에 놓고, 다른 변 b의 끝에서 바닥으로 수선을 내려요. // Then make the height. Lay side a on the ground and drop a perpendicular from the end of side b.
$ h = b sin C :: 그러면 b가 빗변인 직각삼각형이 생기고, 높이는 b 곱하기 사인 C예요. // That gives a right triangle with hypotenuse b, so the height is b times sine C.
$ S = {1|2} × a × b sin C :: 밑변 a와 높이 b 사인 C를 곱해 반으로 나누면 공식이 완성됩니다. 새 공식이 아니라 늘 쓰던 공식이에요. // Half of base times height gives the formula. It is not really new.
$ {1|2} × 8 × 5 × sin 30° = {1|2} × 8 × 5 × {1|2} = 10 :: 두 변이 8과 5, 사이의 각이 30도면 넓이는 10이에요. 앞의 2분의 1과 사인 30도의 2분의 1, 둘 다 곱해야 합니다. // With sides eight and five and an angle of 30, the area is ten. There are two halves to multiply: the one in front and the one from sine 30.
? 사이의 각이 120도처럼 둔각이면 어떻게 할까요? // What if the angle is obtuse, like 120?
$ 180° − 120° = 60° :: 수선이 삼각형 바깥으로 떨어져요. 그때 바깥쪽 작은 직각삼각형의 각이 180 빼기 120, 60도입니다. // The perpendicular lands outside. The small right triangle there has angle 180 minus 120, which is 60.
$ {1|2} × 8 × 5 × sin 60° = 20 × {√(3)|2} = 10√(3) :: 그래서 사인 60도를 쓰면 돼요. 넓이는 10루트 3이에요. // So use sine 60. The area is ten root three.
: 각이 꼭 두 변 사이에 끼어 있는지 확인하세요. 다른 곳의 각이면 이 공식을 쓸 수 없습니다. // Make sure the angle is between the two sides. Otherwise the formula does not apply.
$ 6 × 4 × sin 30° = 12 :: 평행사변형은 똑같은 삼각형 두 개니까 2분의 1을 빼고 두 변 곱하기 사인이면 돼요. // A parallelogram is two such triangles, so drop the one half.
: 2분의 1, 두 변, 끼인각의 사인. 둔각이면 180에서 뺀다. // Half, two sides, sine of the angle between. If obtuse, subtract from 180.`;
  W.g3u6 = `
# 현의 성질
: 깨진 접시 조각 하나로 원래 접시의 크기를 알아낼 수 있을까요? 고고학자들은 현의 성질을 써서 정말로 알아냅니다. // Can you find the size of a plate from one broken piece? Archaeologists do, using chords.
: 현은 원 위의 두 점을 곧게 이은 선분이에요. 중심 O에서 현 AB에 수선을 내리고 만나는 점을 M이라고 할게요. // A chord joins two points on a circle. From the centre O, drop a perpendicular to chord A B, meeting it at M.
$ OA = OB   →   AM = BM :: OA와 OB는 둘 다 반지름이라 같죠. 그러면 삼각형 OAB는 이등변삼각형이고, 꼭대기에서 내린 수선은 밑변을 반으로 나눕니다. // O A and O B are both radii, so triangle O A B is isosceles, and the perpendicular from its top halves the base.
$ AM^2 + OM^2 = OA^2 :: 그래서 현의 절반, 중심까지의 거리, 반지름이 직각삼각형을 만들어요. 피타고라스 정리를 쓸 수 있습니다. // So half the chord, the distance to the centre and the radius form a right triangle. Use the Pythagorean theorem.
$ AM^2 = 10^2 − 6^2 = 64   →   AM = 8 :: 반지름 10, 거리 6이면 절반은 8이에요. // With radius ten and distance six, half the chord is eight.
? 그럼 현의 길이는 8일까요? // So is the chord eight long?
$ AB = 2 × 8 = 16 :: 8은 절반이니 두 배, 16입니다. 마지막에 두 배를 하는 것을 잊지 마세요. // Eight is only half. Double it: sixteen. Do not forget.
: 중심에서 같은 거리에 있는 두 현은 길이가 같아요. 직각삼각형의 두 변이 똑같으니까요. 중심에 가까울수록 현은 길어지고, 중심을 지나면 가장 긴 현인 지름입니다. // Chords equally far from the centre are equally long. The closer to the centre, the longer, and the longest passes through it: the diameter.
$ r^2 = 8^2 + (r − 4)^2   →   r = 10 :: 접시 문제를 풀어 볼까요. 조각의 현이 16, 가운데 볼록한 높이가 4라면, 반지름 r에 대해 이런 식이 나오고 r은 10이에요. // The plate: if the piece has a chord of sixteen and bulges four high, this equation gives radius ten.
: 수선을 내리면 현이 반으로. 절반, 거리, 반지름으로 직각삼각형을 만든다. // Drop the perpendicular to halve the chord, then build the right triangle.
# 접선의 성질
: 자전거 바퀴가 땅에 닿는 곳은 딱 한 점이에요. 이렇게 원과 한 점에서만 만나는 직선이 접선, 닿는 점이 접점입니다. // A bicycle wheel touches the road at just one point. A line that meets a circle only once is a tangent.
: 바퀴의 중심에서 땅까지 가장 짧은 길은 닿는 점으로 곧장 내려간 바큇살이에요. 가장 짧은 길은 수직이죠. // From the hub, the shortest way to the road is the spoke going straight down to the point of contact. The shortest way is perpendicular.
$ OA ⊥ PA :: 그래서 접점까지 그은 반지름은 언제나 접선과 직각입니다. // So the radius to the point of contact is always at right angles to the tangent.
$ PA^2 = 13^2 − 5^2 = 144   →   PA = 12 :: 원 밖의 점 P에서 중심까지 13, 반지름이 5라면 직각삼각형이 생기죠. 접선의 길이는 12예요. OP가 빗변이라는 점을 꼭 확인하세요. // If P is thirteen from the centre and the radius is five, we have a right triangle with hypotenuse O P. The tangent is twelve.
? P에서 그을 수 있는 접선은 몇 개이고, 길이는 어떨까요? // How many tangents can you draw from P, and how do their lengths compare?
$ △PAO ≡ △PBO   →   PA = PB :: 두 개예요. 둘 다 직각이 있고, OP를 함께 쓰고, 반지름이 같으니 RHS 합동. 그래서 길이가 같습니다. 고깔모자를 공에 씌운 모습을 떠올려 보세요. // Two. Both triangles have a right angle, share O P, and have equal radii, so they are congruent. The lengths are equal, like an ice cream cone holding a scoop.
$ ∠APB + ∠AOB = 360° − 90° − 90° = 180° :: 사각형 PAOB에서 두 각이 90도니까 나머지 두 각의 합은 180도예요. // In quadrilateral P A O B two angles are 90, so the other two add to 180.
$ x + y = 5,  y + z = 6,  z + x = 7   →   x = 3,  y = 2,  z = 4 :: 삼각형에 원이 내접하면 꼭짓점마다 같은 길이의 접선이 두 개씩 나와요. 그래서 이렇게 문자 세 개로 풀 수 있습니다. // With a circle inside a triangle, each corner has two equal tangents. Name them with three letters and solve.
: 접점에서는 직각, 한 점에서 그은 두 접선은 같다. // Right angle at the point of contact, and two tangents from one point are equal.
# 원주각의 성질
: 극장에서 무대를 볼 때, 같은 원 위의 자리라면 어디에 앉아도 무대가 똑같은 각도로 보여요. 신기하죠? 원주각의 성질입니다. // In a theatre with seats on one circle, the stage fills the same angle from every seat. That is the inscribed angle property.
: 호 AB를 정하고 원 위의 다른 점 P에서 A와 B를 바라본 각이 원주각, 중심 O에서 바라본 각이 중심각이에요. // Fix an arc A B. The angle seen from a point P on the circle is an inscribed angle. The angle seen from the centre is the central angle.
$ ∠APB = {1|2} × ∠AOB :: 원주각은 언제나 중심각의 절반입니다. 왜일까요? // The inscribed angle is always half the central angle. Why?
$ OP = OA   →   ∠P = ∠A :: P에서 중심을 지나는 선을 그어 봐요. OP와 OA는 반지름이라 이등변삼각형, 두 밑각이 같습니다. // Draw a line from P through the centre. O P and O A are radii, so the triangle is isosceles with equal base angles.
: 그러면 중심 쪽의 바깥각은 밑각 두 개를 더한 것, 즉 P의 각의 두 배예요. 양쪽 모두 두 배니 전체도 두 배가 되죠. // The outer angle at the centre is the sum of those two, so twice the angle at P. It is so on both sides, so the whole is doubled as well.
$ 120° ÷ 2 = 60° :: 중심각이 120도면 원주각은 60도예요. 절반인지 두 배인지 헷갈리면, 가까운 중심에서 더 크게 보인다고 기억하세요. // A central angle of 120 gives 60. If you mix up half and double, remember that things look bigger from the closer point, the centre.
: P가 원 위에서 움직여도 중심각은 그대로니까, 같은 호에 대한 원주각은 모두 같습니다. // Move P around, and the central angle stays, so all inscribed angles on the same arc are equal.
? 그럼 호가 반원일 때, 즉 지름에 대한 원주각은 몇 도일까요? // If the arc is a half circle, what is the inscribed angle on the diameter?
$ 180° ÷ 2 = 90° :: 중심각이 180도니까 90도예요. 지름이 보이면 직각삼각형을 찾으세요. 아주 자주 쓰입니다. // The central angle is 180, so it is 90. When you see a diameter, look for a right triangle.
: 원주각은 중심각의 절반, 같은 호면 모두 같고, 지름이면 90도. // Half the central angle, equal on the same arc, and 90 on a diameter.
# 원에 내접하는 사각형
: 삼각형은 어떤 것이든 세 꼭짓점을 지나는 원을 그릴 수 있어요. 하지만 사각형은 아무거나 되지 않습니다. 네 점이 한 원에 올라가려면 특별한 조건이 필요해요. // Any triangle has a circle through its corners. Quadrilaterals are pickier: four points on one circle need a special condition.
: 원에 내접하는 사각형 ABCD에서 마주 보는 각 A와 C를 볼게요. 각 A는 한쪽 호를, 각 C는 반대쪽 호를 바라봅니다. // In such a quadrilateral, look at the opposite angles A and C. Angle A looks at one arc, and C at the other.
$ 2∠A + 2∠C = 360° :: 두 호의 중심각은 각각 원주각의 두 배이고, 두 호를 합치면 원 한 바퀴예요. // Their central angles are twice as big, and together the arcs make the full circle.
$ ∠A + ∠C = 180° :: 반으로 나누면 마주 보는 두 각의 합은 180도입니다. // Halve it: opposite angles add to 180.
$ 180° − 80° = 100° :: 한 각이 80도면 맞은편은 100도예요. 평행사변형처럼 같다고 하면 안 됩니다. // If one is 80, the opposite is 100. Do not say they are equal, as in a parallelogram.
? 한 변을 늘여서 생긴 외각은 어떤 각과 같을까요? // If you extend one side, which angle equals the exterior angle?
$ ∠DCE = 180° − ∠C = ∠A :: 외각은 180도에서 각 C를 뺀 것. 그런데 각 A도 똑같죠. 그래서 외각은 맞은편 내각과 같아요. 바로 옆의 각이 아닙니다. // The exterior angle is 180 minus C, and so is angle A. So it equals the opposite interior angle, not the one beside it.
: 거꾸로도 돼요. 마주 보는 두 각의 합이 180도면 네 점은 한 원 위에 있습니다. // It works backwards: if opposite angles add to 180, the four points lie on a circle.
: 그래서 직사각형, 정사각형, 양옆이 같은 사다리꼴은 언제나 원에 내접해요. 찌그러진 마름모는 마주 보는 각이 같을 뿐 합이 180도가 아니니 안 됩니다. // So rectangles, squares and isosceles trapezoids always fit in a circle. A slanted rhombus does not.
: 마주 보면 합이 180도, 외각은 맞은편 내각과 같다. // Opposite angles total 180, and the exterior angle equals the opposite interior one.
# 접선과 현이 이루는 각
: 원주각의 꼭짓점 P를 원을 따라 천천히 움직여서 A에 아주 가까이 가져가 보세요. 각은 계속 똑같은데, 선 하나는 점점 접선이 되어 갑니다. // Slide the vertex P of an inscribed angle slowly along the circle toward A. The angle stays the same while one of its arms turns into the tangent.
: 그래서 마지막 순간에도 각은 그대로예요. 접선과 현이 이루는 각이 원주각과 같다는 뜻입니다. // So at the last moment the angle is still the same. The angle between a tangent and a chord equals the inscribed angle.
$ ∠BAT = ∠APB :: 접선 AT와 현 AB가 이루는 각은, 그 각의 안쪽에 있는 호 AB를 바라보는 원주각과 같아요. // The angle between tangent A T and chord A B equals the inscribed angle that looks at the arc inside it.
: 지름으로 확인해 볼까요? A를 지나는 지름을 그으면 접선과 90도예요. 그리고 지름에 대한 원주각도 90도입니다. // Check with a diameter. Through A, it makes 90 with the tangent, and the inscribed angle on a diameter is 90 too.
$ 90° − x,   90° − x :: 일반적인 현이라면, 접선과의 각은 90도에서 지름과 현 사이의 각을 뺀 것이에요. 직각삼각형 속의 원주각도 90도에서 똑같은 각을 뺀 것이라 같습니다. // For any other chord, the tangent angle is 90 minus the angle between chord and diameter. The inscribed angle in the right triangle is also 90 minus that angle. So they match.
? 접선과 현이 이루는 각이 65도면, 안쪽 호를 보는 원주각은 몇 도일까요? // If the tangent and chord make 65, what is the inscribed angle on the inside arc?
$ 65° :: 그대로 65도예요. 반으로 나누지 않습니다. 반으로 나누는 것은 중심각에서 원주각으로 갈 때뿐이죠. // Just 65. Do not halve it. Halving is only for going from the centre.
$ 2 × 65° = 130° :: 만약 중심각을 물었다면 두 배인 130도입니다. // If the question asks for the central angle, it is 130.
: 가장 어려운 것은 어느 각과 짝인지 찾는 거예요. 접선과 현 사이에 갇힌 호를 색칠하고, 그 호를 맞은편에서 바라보는 각을 찾으세요. // The hard part is finding the partner. Shade the arc trapped between tangent and chord, then find the angle that looks at it from across.
: 접선과 현의 각은 그 안쪽 호의 원주각과 같다. // Tangent and chord make the same angle as the inscribed angle on the arc inside.`;
  W.g3u7 = `
# 산포도
: 두 양궁 선수의 평균 점수가 똑같이 8점이에요. 한 명은 늘 8점, 한 명은 6점과 10점을 오가요. 같은 실력이라고 할 수 있을까요? // Two archers both average eight points. One always scores eight; the other swings between six and ten. Are they the same?
: 평균은 가운데가 어디인지만 알려 줘요. 얼마나 흩어져 있는지는 산포도로 봅니다. // The mean only tells you the centre. To see how scattered the data are, we need a measure of spread.
$ 4, 6, 8:   {4 + 6 + 8|3} = 6 :: 자료 4, 6, 8로 해 봐요. 평균은 6이에요. // Take the data four, six, eight. The mean is six.
$ 4 − 6 = −2,   6 − 6 = 0,   8 − 6 = 2 :: 각 값에서 평균을 뺀 것이 편차예요. 빼기 2, 0, 2. 빼는 순서는 언제나 값 빼기 평균입니다. // A deviation is a value minus the mean: negative two, zero, two. Always in that order.
? 흩어진 정도를 알려면 편차의 평균을 구하면 될까요? // To measure the spread, could we just average the deviations?
$ −2 + 0 + 2 = 0 :: 언제나 0이 돼요. 평균은 균형을 잡는 점이라 위와 아래가 꼭 맞게 지워지거든요. 그래서 그냥 평균을 내면 아무것도 알 수 없습니다. // They always total zero, because the mean is the balance point. So that tells us nothing.
$ {(−2)^2 + 0^2 + 2^2|3} = {8|3} :: 그래서 제곱해서 부호를 없앤 다음 평균을 내요. 이것이 분산입니다. // So we square them to remove the signs, then average. That is the variance.
$ √({8|3}) :: 제곱하면 단위도 제곱이 되니, 루트를 씌워 원래 단위로 돌려놓은 것이 표준편차예요. // Squaring also squares the unit, so we take the root to get back. That is the standard deviation.
$ −3, 1, x, 4   →   x = −2 :: 편차의 합이 0이라는 성질은 모르는 편차를 찾을 때도 좋아요. 더해서 0이 되어야 하니 빼기 2입니다. // The zero total also helps to find a missing deviation. They must add to zero, so it is negative two.
: 표준편차가 작으면 평균 가까이 모여 있어 고르다는 뜻이에요. 점수가 높다는 뜻이 아닙니다. // A small standard deviation means the data are close to the mean, so consistent. It does not mean the scores are high.
# 분산 구하는 순서
: 분산은 계산이 길지만 순서대로 표를 만들면 절대 헷갈리지 않아요. 2, 4, 6, 8로 함께 해 봅시다. // The variance takes several steps, but a table keeps it tidy. Let's do two, four, six, eight.
$ {2 + 4 + 6 + 8|4} = 5 :: 첫째, 평균. 20을 4로 나누어 5. // First, the mean: twenty over four is five.
$ −3,  −1,  1,  3 :: 둘째, 편차. 값에서 5를 빼요. 더해서 0인지 확인하면 실수를 바로 잡을 수 있습니다. // Second, the deviations. Subtract five. Check that they total zero to catch mistakes.
$ 9,  1,  1,  9 :: 셋째, 제곱. 음수도 모두 양수가 되죠. // Third, square them. Every one becomes positive.
$ {9 + 1 + 1 + 9|4} = {20|4} = 5 :: 넷째, 그 평균이 분산이에요. 5입니다. // Fourth, average those. The variance is five.
$ √(5) :: 다섯째, 루트를 씌우면 표준편차 루트 5. 분산을 물었는데 여기까지 가거나, 표준편차를 물었는데 앞에서 멈추지 않도록 조심하세요. // Fifth, the root gives the standard deviation, root five. Watch which of the two is being asked for.
? 평균이 소수라서 편차가 지저분하면 다른 방법이 없을까요? // If the mean is an awkward decimal, is there another way?
$ {4 + 16 + 36 + 64|4} − 5^2 = 30 − 25 = 5 :: 있어요. 제곱의 평균에서 평균의 제곱을 빼면 됩니다. 30 빼기 25, 똑같이 5예요. // Yes. Take the mean of the squares minus the square of the mean: thirty minus twenty-five, five again.
: 순서가 중요해요. 제곱의 평균이 앞이에요. 거꾸로 빼면 음수가 되는데, 분산은 제곱의 평균이라 절대 음수가 될 수 없습니다. // Order matters: the mean of the squares comes first. A variance can never be negative.
: 평균, 편차, 제곱, 평균, 루트. 다섯 걸음을 소리 내어 말해 보세요. // Mean, deviation, square, mean, root. Say the five steps aloud.
# 자료를 똑같이 바꾸면
: 시험이 너무 어려워서 선생님이 모두에게 5점씩 더해 주셨어요. 평균과 표준편차는 어떻게 될까요? // The test was too hard, so the teacher gives everyone five extra points. What happens to the mean and the standard deviation?
: 반 친구들이 키 순서로 서 있는데 모두 똑같은 받침대에 올라섰다고 생각해 봐요. 키는 모두 높아지지만 친구들 사이의 차이는 그대로죠. // Imagine everyone stepping onto identical blocks. All get taller, but the differences between them stay.
$ 60 + 5 = 65,   8 → 8 :: 그래서 평균은 65로 오르고, 표준편차는 8 그대로예요. // So the mean rises to 65, and the standard deviation stays eight.
$ (x + 5) − (m + 5) = x − m :: 식으로도 분명해요. 값도 평균도 5씩 올라서, 빼면 편차가 똑같습니다. // Algebra agrees: both the value and the mean go up by five, so the deviation is unchanged.
? 이번에는 모든 점수를 두 배로 하면 어떻게 될까요? // Now what if every score is doubled?
$ 2x − 2m = 2(x − m) :: 편차도 두 배가 돼요. 고무줄에 점을 찍고 두 배로 늘리면 점 사이도 두 배로 벌어지는 것과 같습니다. // The deviations double as well, like dots on a rubber band stretched to twice its length.
$ 60 → 120,   8 → 16,   64 → 256 :: 평균도 두 배, 표준편차도 두 배. 그런데 분산은 제곱이라 네 배예요. 64가 256이 됩니다. // Mean doubled, standard deviation doubled. But the variance uses squares, so it is four times as large.
$ ax + b:   am + b,   |a|s :: 모두 a배 하고 b를 더하면, 평균은 똑같이 바뀌고 표준편차는 a의 절댓값배만 돼요. b는 영향이 없습니다. // Multiply by a and add b: the mean follows exactly, while the standard deviation is multiplied by the size of a. The b has no effect.
$ −2x:   2s :: 음수를 곱해도 표준편차가 음수가 되지는 않아요. 흩어진 정도니까 언제나 0 이상입니다. // Even with a negative multiplier, the standard deviation is not negative. Spread is always zero or more.
: 더하기는 평균만, 곱하기는 둘 다, 분산은 제곱배. // Adding moves only the mean; multiplying changes both; the variance changes by the square.
# 사분위수와 상자그림
: 학생들을 키 순서로 세우고 똑같은 인원으로 네 모둠으로 나눠 봐요. 모둠을 나누는 세 경계가 사분위수입니다. // Line students up by height and split them into four equal groups. The three dividing points are the quartiles.
$ 1, 3, 4, 6, 8, 9, 12   →   Q2 = 6 :: 먼저 작은 순서로 세웁니다. 일곱 개의 한가운데, 네 번째인 6이 중앙값, 제2사분위수예요. // Sort first. The middle of seven is the fourth, six. That is the median, or Q two.
$ 1, 3, 4   →   Q1 = 3 :: 6의 왼쪽 세 개에서 다시 한가운데를 찾아요. 3이 제1사분위수. 홀수 개일 때 가운데 6은 어느 쪽에도 넣지 않습니다. // In the left three, find the middle again: three is Q one. With an odd count, the median itself goes in neither half.
$ 8, 9, 12   →   Q3 = 9 :: 오른쪽도 똑같이 해서 9가 제3사분위수예요. // Do the same on the right: nine is Q three.
$ Q3 − Q1 = 9 − 3 = 6 :: 둘의 차가 사분위범위. 가운데 절반이 얼마나 퍼져 있는지 알려 줍니다. 양 끝의 튀는 값에 흔들리지 않아서 좋아요. // Their difference is the interquartile range: how spread out the middle half is. Extreme values cannot disturb it.
: 상자그림은 다섯 수로 그려요. 최솟값 1, 3, 6, 9, 최댓값 12. 3에서 9까지 상자를 그리고, 6에 선을 긋고, 양쪽으로 수염을 답니다. // A box plot uses five numbers: one, three, six, nine and twelve. Draw a box from three to nine, a line at six, and whiskers to the ends.
? 상자의 오른쪽 칸이 왼쪽 칸보다 길면, 오른쪽에 사람이 더 많다는 뜻일까요? // If the right part of the box is longer, does it hold more people?
: 아니에요. 네 구간의 인원은 모두 약 4분의 1로 같아요. 길다는 것은 드문드문 흩어져 있다는 뜻입니다. // No. Each section holds about a quarter. Longer only means more spread out.
: 여러 반의 상자그림을 나란히 놓으면 어느 반이 높고 어느 반이 고른지 한눈에 비교할 수 있어요. // Put several box plots side by side and you can see at once which group is higher and which is more consistent.
: 줄 세워 네 토막, 상자에는 가운데 절반이 들어 있다. // Sort, cut in four, and the box holds the middle half.
# 산점도
: 키가 큰 사람은 발도 클까요? 한 사람을 점 하나로, 가로에 키, 세로에 발 크기를 찍어 보면 두 양의 관계가 눈에 보여요. 이것이 산점도입니다. // Do taller people have bigger feet? Plot each person as a dot, height across and foot size up. That is a scatter plot, and the relationship appears.
$ ↗  (+) :: 점들이 오른쪽 위로 올라가면, 하나가 클 때 다른 것도 대체로 커요. 양의 상관관계입니다. // If the dots rise to the right, one tends to be large when the other is. That is positive correlation.
$ ↘  (−) :: 오른쪽 아래로 내려가면 하나가 클 때 다른 것은 대체로 작아요. 음의 상관관계. 산 위로 올라갈수록 기온이 내려가는 것처럼요. // If they fall, one tends to be small when the other is large: negative correlation, like temperature as you climb a mountain.
: 여기저기 흩어져 있거나 가로로 퍼져 있으면 상관관계가 없다고 해요. 학생의 번호와 수학 점수가 그렇겠죠. // If they are scattered everywhere, there is no correlation, like a student's locker number and maths score.
? 강한 상관관계란 가파르게 올라간다는 뜻일까요? // Does strong correlation mean the dots rise steeply?
: 아니에요. 얼마나 한 직선 가까이 모여 있는지를 말해요. 완만해도 가느다란 띠처럼 모여 있으면 강한 상관관계입니다. // No. It means how closely they hug a line. Even a gentle slope is strong if the dots form a thin band.
: 이제 아주 중요한 이야기예요. 아이스크림이 많이 팔리는 날에는 물놀이 사고도 많아요. 그럼 아이스크림이 사고를 일으킬까요? // Now something important. On days when more ice cream is sold, there are more swimming accidents. Does ice cream cause them?
: 아니죠. 더운 날씨가 둘 다 늘린 거예요. 함께 움직인다고 해서 하나가 다른 것의 원인이라고 할 수는 없습니다. // Of course not. Hot weather raises both. Moving together does not make one the cause of the other.
: 대부분의 점에서 멀리 떨어진 점이 있으면 특이한 경우이니, 왜 그런지 따로 살펴보세요. // If a dot lies far from the rest, it is unusual. Look into why.
: 위로 가면 양, 아래로 가면 음, 모일수록 강하고, 원인인지는 따로 따진다. // Up is positive, down is negative, tighter is stronger, and cause is a separate question.`;
})(typeof window !== 'undefined' ? window : globalThis);
