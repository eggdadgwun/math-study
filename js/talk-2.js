/* 중2 핵심 정리 음성 설명 대본 (1) */
(function (G) {
  const W = G.MS.talkText = G.MS.talkText || {};
  W.g2u1 = `
# 유리수의 소수 표현
: 피자 한 판을 세 명이 똑같이 나누면 한 사람 몫은 3분의 1이에요. 그런데 계산기에 1 나누기 3을 넣으면 0.333이 끝없이 나오죠. 왜 어떤 분수는 딱 끝나고, 어떤 분수는 끝나지 않을까요? // Share one pizza among three people and each gets one third. But type 1 divided by 3 into a calculator and the threes never stop. Why do some fractions end neatly while others go on forever?
$ {3|8} = 3 ÷ 8 :: 분수는 사실 나눗셈이에요. 8분의 3은 3을 8로 나누라는 뜻이죠. 그러니 분수를 소수로 바꾸려면 그냥 나누면 됩니다. // A fraction is really a division. Three eighths means three divided by eight. So to turn a fraction into a decimal, we simply divide.
$ 30 ÷ 8 = 3 … 6 || 30 ÷ 8 = 3 r 6 :: 3은 8보다 작으니 0을 하나 붙여 30으로 봅니다. 30 안에 8이 세 번 들어가고 6이 남아요. 여기서 꼭 봐야 할 것은 몫보다 나머지예요. // Three is smaller than eight, so bring down a zero and think of thirty. Eight fits three times, with six left over. Keep your eye on the remainder, more than on the answer digit.
$ 60 ÷ 8 = 7 … 4,  40 ÷ 8 = 5 … 0 || 60 ÷ 8 = 7 r 4,  40 ÷ 8 = 5 r 0 :: 나머지 6에 0을 붙여 60, 또 나누면 나머지 4. 40을 나누면 딱 떨어져서 나머지가 0이 됩니다. 나머지가 0이면 더 나눌 것이 없으니 끝이에요. // The remainder six becomes sixty, which leaves four. Then forty divides exactly, leaving zero. Once the remainder is zero there is nothing left to divide, so we stop.
$ {3|8} = 0.375 :: 그래서 8분의 3은 0.375, 끝이 있는 유한소수예요. // So three eighths is 0.375, a terminating decimal.
$ {5|6}:  50 ÷ 6 = 8 … 2,  20 ÷ 6 = 3 … 2 || {5|6}:  50 ÷ 6 = 8 r 2,  20 ÷ 6 = 3 r 2 :: 이번에는 6분의 5예요. 50을 6으로 나누면 나머지가 2, 20을 6으로 나누면 나머지가 또 2예요. 똑같은 나머지가 다시 나왔죠? // Now try five sixths. Fifty divided by six leaves two. Twenty divided by six leaves two again. Did you notice the same remainder came back?
$ {5|6} = 0.8333… :: 나머지가 같으면 그다음 계산도 똑같을 수밖에 없어요. 그래서 3이 영원히 되풀이됩니다. 이것이 순환소수예요. // If the remainder is the same, the next step must be the same too. So the three repeats forever. That is a repeating decimal.
? 6으로 나눌 때 나올 수 있는 나머지는 모두 몇 가지일까요? // When you divide by six, how many different remainders are possible?
: 0, 1, 2, 3, 4, 5, 여섯 가지뿐이에요. 0이 나오면 끝나고, 0이 안 나오면 나머지 다섯 가지 중 하나가 언젠가는 다시 나와야 해요. 자리가 다섯 개인데 여섯 명이 앉으려는 것과 같죠. // Only six: zero, one, two, three, four and five. If zero appears, it ends. If not, one of the other five must come back sooner or later, just like six people trying to sit on five chairs.
: 그래서 분수를 소수로 쓰면 반드시 끝나거나 되풀이됩니다. 다른 길은 없어요. 반대로 파이처럼 끝나지도 않고 되풀이되지도 않는 소수는 분수로 쓸 수 없고, 그래서 유리수가 아니에요. // So every fraction either ends or repeats as a decimal. There is no third way. A number like pi, which never ends and never repeats, cannot be written as a fraction of whole numbers, so it is not rational.
: 하나만 조심하세요. 끝이 없다고 모두 유리수가 아닌 것은 아니에요. 0.333처럼 되풀이되면 유리수입니다. 끝이 없는 것이 문제가 아니라, 되풀이되지 않는 것이 문제예요. // One warning. Never-ending does not mean irrational. If it repeats, like 0.333, it is rational. The trouble is not going on forever; it is going on without repeating.
# 순환마디 읽기
: 순환소수를 쓸 때 끝없이 숫자를 적을 수는 없겠죠. 그래서 되풀이되는 묶음 하나만 찾아서 표시합니다. 그 묶음이 순환마디예요. // We cannot write digits forever, so for a repeating decimal we find just one block that repeats and mark it. That block is called the repetend.
$ 1.234234234… :: 이 수를 천천히 읽어 볼까요. 소수점 아래로 이, 삼, 사, 이, 삼, 사, 이, 삼, 사. 노래 후렴처럼 같은 묶음이 돌아오죠. // Read this one slowly. After the point: two, three, four, two, three, four, two, three, four. The same block keeps coming back like a chorus.
$ 1.[234][234][234]… → 234 :: 되풀이되는 가장 짧은 묶음은 234예요. 234234도 되풀이되기는 하지만, 순환마디는 가장 짧은 것 하나로 정합니다. // The shortest block that repeats is 234. The block 234234 repeats too, but we always choose the shortest one.
: 찾을 때 규칙은 두 가지예요. 첫째, 소수점 아래에서만 봅니다. 소수점 앞의 숫자는 절대 순환마디에 넣지 않아요. 둘째, 처음 되풀이가 시작되는 곳부터 묶습니다. // There are two rules. First, look only after the decimal point; digits in front of it never belong to the block. Second, start at the first place where the repeating begins.
? 2.3737로 이어지는 수의 순환마디는 무엇일까요? // What is the repeating block of 2.3737 and so on?
$ 2.[37][37]… → 37 :: 37이에요. 2와 3을 붙여서 23이라고 하면 안 돼요. 2는 소수점 앞에 있으니까요. // It is 37. Do not say 23 by joining the two and the three, because the two sits in front of the decimal point.
$ 0.2777… → 7 :: 이런 수도 있어요. 2는 한 번만 나오고 7부터 되풀이되죠. 그러면 순환마디는 7 하나입니다. 2는 되풀이되지 않으니 빼야 해요. // Here is another kind. The two appears once and only the seven repeats. So the block is just 7. The two does not repeat, so we leave it out.
: 이제 재미있는 문제예요. 7분의 1은 0.142857이 되풀이됩니다. 순환마디가 여섯 자리죠. 소수점 아래 100번째 숫자는 무엇일까요? 백 자리를 다 쓸 필요가 없어요. // Now a fun one. One seventh repeats the six digits 142857. What is the 100th digit after the point? We do not need to write a hundred digits.
$ 100 ÷ 6 = 16 … 4 || 100 ÷ 6 = 16 r 4 :: 여섯 자리 묶음을 열여섯 번 쓰면 아흔여섯 자리, 그리고 네 자리가 더 남아요. 그러니 새 묶음의 네 번째 숫자를 보면 됩니다. // Sixteen full blocks use ninety-six digits, and four more are needed. So we look at the fourth digit of the next block.
$ 1, 4, 2, 8 → 8 :: 일, 사, 이, 팔. 네 번째는 8이에요. 먼 자리는 이렇게 나머지로 찾습니다. 나머지가 0이면 묶음의 마지막 숫자예요. // One, four, two, eight. The fourth is eight. That is how a remainder finds a digit far away. If the remainder is zero, take the last digit of the block.
: 정리할게요. 순환마디는 소수점 아래에서 처음으로 되풀이되는 가장 짧은 묶음입니다. // To sum up: the repetend is the shortest block after the decimal point, taken where the repeating first begins.
# 유한소수 판별
: 분수를 보고 나눠 보지도 않고, 끝나는지 되풀이되는지 바로 맞힐 수 있을까요? 있어요. 비밀은 분모에 있습니다. // Could you look at a fraction and know, without dividing, whether it ends or repeats? You can. The secret is in the denominator.
$ 0.35 = {35|100} :: 거꾸로 생각해 봐요. 끝이 있는 소수는 언제나 분모가 10, 100, 1000인 분수로 쓸 수 있어요. 0.35는 100분의 35죠. // Think backwards. Any decimal that ends can be written over 10, 100 or 1000. For example, 0.35 is thirty-five hundredths.
$ 10 = 2 × 5,  100 = 2^2 × 5^2 :: 그런데 10은 2 곱하기 5예요. 100도, 1000도 2와 5만 곱해서 만들어지죠. 즉 유한소수의 분모는 2와 5로만 된 수예요. // Now ten is two times five. A hundred and a thousand are also built only from twos and fives. So an ending decimal has a denominator made only of twos and fives.
$ {21|60} = {7|20} :: 60분의 21로 해 볼게요. 가장 먼저 할 일은 약분이에요. 3으로 나누면 20분의 7이 됩니다. // Let's try twenty-one sixtieths. The very first job is to reduce it. Divide by three and we get seven twentieths.
$ 20 = 2^2 × 5 :: 이제 분모 20을 소인수분해하면 2의 제곱 곱하기 5. 2와 5뿐이네요. 그러니 끝납니다. // Now factor the denominator. Twenty is two squared times five. Only twos and fives, so it ends.
$ {7|2^2 × 5} = {7 × 5|2^2 × 5^2} = {35|100} = 0.35 :: 정말 그런지 볼까요? 2는 두 개인데 5는 한 개뿐이에요. 짝을 맞추려고 위아래에 5를 하나 더 곱하면 분모가 100이 되죠. 그래서 0.35입니다. // Let's see why. There are two twos but only one five. Multiply top and bottom by one more five to pair them up, and the bottom becomes a hundred. So it is 0.35.
: 만약 분모에 3이나 7이 남아 있으면 어떨까요? 아무리 곱해도 10, 100, 1000을 만들 수 없어요. 그 안에는 3이나 7이 없으니까요. 그래서 끝나지 않고 되풀이됩니다. // What if a three or a seven is left in the denominator? No multiplying can ever turn it into 10, 100 or 1000, because those contain no three or seven. So it never ends; it repeats.
? 15분의 3은 유한소수일까요, 순환소수일까요? // Does three fifteenths end or repeat?
$ {3|15} = {1|5} = 0.2 :: 분모에 3이 있으니 순환소수라고 하기 쉬워요. 하지만 약분하면 5분의 1이죠. 3이 사라졌어요. 답은 0.2, 유한소수입니다. // It is tempting to say it repeats, because fifteen contains a three. But reduce it and you get one fifth. The three is gone. It is 0.2, so it ends.
: 이 실수가 가장 많아요. 그러니 순서를 꼭 지키세요. 먼저 약분, 그다음 분모의 소인수분해, 마지막으로 2와 5뿐인지 확인. 이 세 걸음이면 됩니다. // That is the most common mistake. So keep the order: reduce first, then factor the denominator, then check that only twos and fives remain. Three steps, and you are done.
# 순환소수를 분수로
: 끝이 없는 소수를 어떻게 분수로 바꿀까요? 꼬리가 끝이 없으니 막막하죠. 그런데 꼬리를 통째로 없애는 멋진 방법이 있어요. // How do we turn a never-ending decimal into a fraction? The tail goes on forever, so it seems hopeless. But there is a clever way to make the whole tail disappear.
$ x = 0.454545… :: 먼저 이 수에 이름을 붙여요. x라고 부를게요. 이름을 붙이면 식으로 다룰 수 있거든요. // First give the number a name. Call it x. Once it has a name, we can treat it with algebra.
$ 100x = 45.454545… :: 순환마디가 두 자리니까 100을 곱합니다. 그러면 소수점이 오른쪽으로 두 칸 움직여서 45.4545로 이어져요. // The repeating block has two digits, so multiply by a hundred. The decimal point slides two places right, giving 45.4545 and so on.
: 두 수의 소수점 아래를 비교해 보세요. 454545, 454545. 완전히 똑같죠? 끝이 없는 꼬리라서 앞의 45를 하나 떼어 내도 꼬리는 줄지 않아요. // Compare the parts after the point. 454545 and 454545. They are exactly the same. The tail is endless, so taking one 45 off the front does not make it any shorter.
$ 100x − x = 45 :: 이제 큰 것에서 작은 것을 빼요. 똑같은 꼬리끼리 빼니까 0이 되고, 45만 깨끗하게 남습니다. // Now subtract the small one from the big one. Identical tails cancel to zero, and only a clean 45 is left.
$ 99x = 45 :: 왼쪽은 x 백 개에서 한 개를 뺐으니 99개. 분모에 9가 나오는 까닭이 바로 이거예요. 100 빼기 1이라서 99입니다. // On the left, a hundred x take away one x is ninety-nine x. This is where the nines come from. A hundred minus one is ninety-nine.
$ x = {45|99} = {5|11} :: 99로 나누고 9로 약분하면 11분의 5. 끝없는 소수가 이렇게 간단한 분수였네요. // Divide by ninety-nine, then reduce by nine, and we get five elevenths. That endless decimal was such a simple fraction all along.
? 0.777로 이어지는 수는 어떤 분수일까요? // What fraction is 0.777 and so on?
$ 10x − x = 7  →  x = {7|9} :: 한 자리만 되풀이되니 10을 곱해서 빼요. 9x는 7이니 9분의 7이죠. 10분의 7이 아니에요. 10분의 7은 딱 0.7에서 끝나는 수니까요. // Only one digit repeats, so multiply by ten and subtract. Nine x equals seven, so x is seven ninths. It is not seven tenths, because seven tenths stops at exactly 0.7.
: 핵심은 한 가지예요. 꼬리가 똑같은 두 수를 만들어서 뺀다. 순환마디가 한 자리면 분모는 9, 두 자리면 99, 세 자리면 999가 됩니다. // There is one big idea: make two numbers with the same tail, then subtract. One repeating digit gives nine, two give ninety-nine, three give nine hundred ninety-nine.
# 순환하지 않는 숫자가 있을 때
: 이번에는 바로 되풀이되지 않는 수예요. 0.2777처럼 앞에 2가 한 번 나오고 그다음부터 7이 되풀이되죠. 같은 방법이 통할까요? // This time the repeating does not start right away. In 0.2777, the two appears once and then the sevens repeat. Does the same trick work?
$ x = 0.2777… :: 역시 x라고 이름을 붙이고, 꼬리가 똑같은 두 수를 만들어 볼게요. 꼬리는 777이에요. // Again, name it x, and look for two numbers with the same tail. The tail is 777 and so on.
$ 10x = 2.777… :: 10을 곱하면 2가 소수점 앞으로 나와요. 이제 소수점 아래가 777로 시작하죠. 첫 번째 수가 준비됐어요. // Multiply by ten and the two moves in front of the point. Now everything after the point is sevens. That is our first number.
$ 100x = 27.777… :: 100을 곱하면 27.777. 소수점 아래가 역시 777이에요. 두 번째 수도 준비됐습니다. // Multiply by a hundred and we get 27.777. After the point it is again all sevens. That is our second number.
$ 100x − 10x = 27 − 2 = 25 :: 이제 빼면 꼬리가 사라지고 27 빼기 2, 25가 남아요. 여기서 2를 왜 빼는지 보이죠? 되풀이되지 않는 부분이 두 번째 수에도 남아 있어서 빠지는 거예요. // Subtract, the tails vanish, and we have 27 minus 2, which is 25. Do you see why the two is subtracted? The part that does not repeat is still sitting in the smaller number.
$ 90x = 25  →  x = {25|90} = {5|18} :: 100x에서 10x를 빼면 90x. 그래서 90분의 25, 약분하면 18분의 5예요. // A hundred x minus ten x is ninety x. So x is twenty-five ninetieths, which reduces to five eighteenths.
: 이제 규칙을 말로 해 볼게요. 분자는 전체 수에서 되풀이되지 않는 수를 뺀 것. 분모는 되풀이되는 숫자 수만큼 9를 쓰고, 되풀이되지 않는 숫자 수만큼 0을 붙인 것이에요. // Now the rule in words. The top is the whole number minus the part that does not repeat. The bottom has one nine for each repeating digit, then one zero for each digit that does not repeat.
? 0.1666으로 이어지는 수에 이 규칙을 써 보세요. // Try the rule on 0.1666 and so on.
$ {16 − 1|90} = {15|90} = {1|6} :: 전체는 16, 되풀이되지 않는 수는 1이니 15. 분모는 9 하나, 0 하나로 90. 약분하면 6분의 1이에요. // The whole is 16 and the part that does not repeat is 1, so the top is 15. The bottom is one nine and one zero, ninety. Reduced, it is one sixth.
: 가장 흔한 실수는 빼는 것을 잊고 90분의 27로 쓰는 거예요. 규칙이 헷갈리면 외우려 하지 말고, 처음처럼 10배와 100배를 써서 빼 보세요. 그러면 언제나 맞는 답이 나옵니다. // The usual mistake is to forget the subtraction and write twenty-seven ninetieths. If you are unsure, do not struggle to remember the rule. Write ten times and a hundred times the number and subtract. That always works.`;
  W.g2u2 = `
# 지수법칙
: 지수법칙은 외울 것이 많아 보이지만 사실은 하나만 알면 돼요. 거듭제곱은 같은 수를 몇 번 곱했는지 세는 것이라는 점이에요. 그럼 직접 세어 볼까요? // The exponent laws look like a lot to memorize, but you need only one idea: an exponent counts how many times a number is multiplied. So let's just count.
$ a^2 × a^3 = (a × a) × (a × a × a) = a^5 :: a의 제곱은 a가 두 개, a의 세제곱은 a가 세 개. 이걸 곱하면 a가 한 줄로 다섯 개죠. 그래서 지수를 더해요. 2 더하기 3은 5. // A squared is two of them, and A cubed is three of them. Multiplied together, that is five in a row. So we add the exponents: two plus three is five.
$ (a^2)^3 = a^2 × a^2 × a^2 = a^6 :: 이번에는 a의 제곱을 통째로 세 번 곱해요. a 두 개짜리 묶음이 세 개니까 모두 여섯 개. 그래서 여기서는 지수를 곱합니다. // This time the whole block, A squared, is multiplied three times. Three bundles of two make six. So here we multiply the exponents.
$ a^5 ÷ a^2 = {a a a a a|a a} = a^3 :: 나눗셈은 분수로 써 보세요. 위에 다섯 개, 아래에 두 개. 두 개씩 약분되고 위에 세 개가 남아요. 그래서 지수를 뺍니다. // Write a division as a fraction: five on top, two below. Two pairs cancel and three stay on top. So we subtract the exponents.
? 그럼 a의 제곱을 a의 다섯제곱으로 나누면 어떻게 될까요? // Then what is A squared divided by A to the fifth?
$ a^2 ÷ a^5 = {1|a^3} :: 위의 두 개는 모두 약분되고, 아래에 세 개가 남죠. 위에는 1이 있으니 a의 세제곱분의 1이에요. 0이 되는 것이 아니에요. // Both on top cancel, and three are left at the bottom. The top becomes one, so the answer is one over A cubed. It does not become zero.
$ a^3 ÷ a^3 = 1 :: 개수가 똑같으면 모두 약분되어 1. 같은 수를 같은 수로 나누었으니 당연하죠. // If the counts are equal, everything cancels and we get one. Of course: any number divided by itself is one.
$ (ab)^3 = ab × ab × ab = a^3 b^3 :: 괄호 안이 곱이면 지수가 모두에게 나누어져요. ab를 세 번 곱하면 a도 세 개, b도 세 개니까요. // If the bracket holds a product, everyone inside gets the exponent. Three copies of A B contain three A's and three B's.
$ (2x)^3 = 8x^3 :: 그래서 2x의 세제곱은 2x³이 아니라 8x³이에요. 숫자 2도 괄호 안에 있으니 똑같이 세제곱해야 해요. 이걸 정말 많이 틀립니다. // So two x, all cubed, is eight x cubed, not two x cubed. The two is inside the bracket, so it is cubed as well. Many people miss this.
: 또 하나. 밑이 다르면 지수법칙을 쓸 수 없어요. a의 제곱 곱하기 b의 세제곱은 더 줄일 수 없습니다. 세는 대상이 다르니까요. // One more thing. If the bases are different, these laws do not apply. A squared times B cubed cannot be combined, because we are counting different things.
: 헷갈릴 때는 언제든지 풀어서 세어 보세요. 곱하면 더하고, 나누면 빼고, 거듭제곱의 거듭제곱은 곱한다. 이 말이 저절로 나올 거예요. // Whenever you are unsure, write it out and count. Multiply means add, divide means subtract, a power of a power means multiply. You will find the rules again by yourself.
# 단항식의 곱셈과 나눗셈
: 단항식은 3x 제곱처럼 숫자와 문자를 곱해서 만든 한 덩어리예요. 단항식끼리 곱하는 건 장 본 물건을 정리하는 것과 비슷해요. 숫자는 숫자끼리, x는 x끼리 모으면 됩니다. // A monomial is one chunk made by multiplying numbers and letters, like three x squared. Multiplying them is like sorting groceries: put numbers with numbers and x's with x's.
$ 3x^2 × 4x^3 y = (3 × 4) × (x^2 × x^3) × y :: 곱셈은 순서를 바꾸어도 되니까 끼리끼리 모아요. 숫자는 3과 4, x는 제곱과 세제곱, y는 혼자 있네요. // The order does not matter in multiplication, so gather like with like. Numbers three and four, x squared with x cubed, and y all by itself.
$ = 12x^5 y :: 3 곱하기 4는 12. x는 두 개와 세 개니까 다섯 개. y는 그대로 데려옵니다. 숫자는 곱하는데 지수는 더한다는 점, 섞이지 않게 하세요. // Three times four is twelve. Two x's and three x's make five. The y just comes along. Notice that the numbers are multiplied while the exponents are added. Do not mix those up.
$ 12x^3 y ÷ 4x = {12x^3 y|4x} :: 나눗셈은 분수로 바꾸면 쉬워요. 나누는 식 4x 전체가 분모로 갑니다. x만 위에 남겨 두면 안 돼요. // Division becomes easy as a fraction. The whole divisor, four x, goes to the bottom. Do not leave its x on top.
$ = 3x^2 y :: 숫자는 12 나누기 4로 3. x는 세 개 중 하나가 약분되어 두 개. 그래서 3x 제곱 y입니다. // Twelve divided by four is three. One of the three x's cancels, leaving two. So we get three x squared y.
: 나누는 식에 분수가 있을 때는 역수를 곱해요. 그런데 역수를 만들 때 조심할 것이 있습니다. // When the divisor contains a fraction, multiply by its reciprocal. But take care in making that reciprocal.
$ {2|3}x = {2x|3}  →  {3|2x} :: 3분의 2 x는 사실 3분의 2x예요. x가 분자에 붙어 있죠. 그래서 뒤집으면 2x분의 3, x도 함께 아래로 내려갑니다. // Two thirds x really means two x over three; the x belongs to the top. So when we flip it, we get three over two x. The x goes down as well.
? 6x 제곱을 3분의 2 x로 나누면 얼마일까요? // What is six x squared divided by two thirds x?
$ 6x^2 × {3|2x} = {18x^2|2x} = 9x :: 뒤집어서 곱하면 위는 18x 제곱, 아래는 2x. 숫자는 9, x는 하나 남아서 9x예요. // Flip and multiply: eighteen x squared over two x. The numbers give nine, and one x remains. The answer is nine x.
: 곱셈과 나눗셈이 섞여 있으면 왼쪽부터 차례대로 하고, 나누기 바로 뒤에 있는 식만 뒤집어요. 그 뒤에 있는 곱하기까지 뒤집으면 안 됩니다. // If multiplication and division are mixed, go from left to right, and flip only the expression right after the division sign. Do not flip the ones after a multiplication sign.
: 정리하면, 끼리끼리 모으고, 나눗셈은 분수로. 이 두 가지면 충분해요. // To sum up: sort like with like, and turn division into a fraction. That is all you need.
# 다항식의 덧셈과 뺄셈
: 사과 두 개와 귤 세 개에, 사과 네 개를 더하면 사과 여섯 개와 귤 세 개죠. 사과와 귤을 합쳐서 아홉 사귤이라고 하지는 않아요. 다항식도 똑같습니다. // Two apples and three oranges, plus four more apples, is six apples and three oranges. Nobody says nine apple-oranges. Polynomials work the same way.
$ (2x + 3y) + (4x − y) :: x는 사과, y는 귤이라고 생각해 봐요. 더하기 괄호는 그냥 열어도 됩니다. 더 가져온 물건을 풀어 놓는 것뿐이니까요. // Think of x as apples and y as oranges. A bracket after a plus sign can simply be opened. You are just unpacking what was added.
$ = 2x + 4x + 3y − y = 6x + 2y :: x끼리 모으면 2 더하기 4는 6. y끼리 모으면 3에서 1을 빼서 2. 문자와 차수가 모두 같은 항, 그것을 동류항이라고 해요. // Gather the x's: two plus four is six. Gather the y's: three take away one is two. Terms with the same letter and the same power are called like terms.
: x와 x 제곱은 어떨까요? 글자는 같지만 차수가 달라요. 길이와 넓이가 다르듯이 종류가 다르니 합칠 수 없습니다. // What about x and x squared? Same letter, but different powers. They are as different as a length and an area, so they cannot be combined.
$ (5x + 2) − (x − 3) :: 이제 중요한 뺄셈이에요. 괄호 앞의 빼기는 괄호 안 전체를 뺀다는 뜻입니다. // Now the important one, subtraction. A minus in front of a bracket means take away everything inside it.
: 지갑에서 만 원을 내야 하는데 3천 원 할인 쿠폰이 있다고 해 봐요. 내야 할 돈에서 3천 원을 뺀 만큼만 나가죠. 결국 만 원을 빼고 3천 원은 돌려받는 셈이에요. 빼기의 빼기는 더하기가 됩니다. // Say you owe ten dollars but have a coupon for three dollars off. You pay ten and get three back. Taking away a take-away turns into adding.
$ = 5x + 2 − x + 3 :: 그래서 괄호를 풀 때 안의 부호를 모두 바꿔요. x는 빼기 x로, 빼기 3은 더하기 3으로. 첫 번째 것만 바꾸면 안 돼요. // So when we open it, every sign inside changes. The x becomes minus x, and the minus three becomes plus three. Changing only the first one is not enough.
$ = 4x + 5 :: 동류항끼리 모으면 4x 더하기 5예요. // Gather like terms and we get four x plus five.
? 괄호가 여러 겹이면 어디부터 풀어야 할까요? // If brackets are nested inside each other, which should you open first?
$ 3x − [2x − (x − 4)] :: 안쪽부터예요. 선물 상자를 거꾸로 싼다고 생각하세요. 가장 안쪽의 괄호부터 풀면 부호를 덜 헷갈립니다. // Start from the inside. Working from the innermost bracket outward keeps the signs under control.
$ = 3x − (2x − x + 4) = 3x − (x + 4) = 2x − 4 :: 안쪽을 풀면 2x 빼기 x 더하기 4, 정리하면 x 더하기 4. 이것을 3x에서 빼면 2x 빼기 4입니다. 한 겹 풀 때마다 바로 정리하는 것이 비결이에요. // Inside we get two x minus x plus four, which tidies to x plus four. Take that from three x and we have two x minus four. The trick is to tidy up after each layer.
: 기억하세요. 동류항끼리만 모으고, 빼는 괄호는 안의 부호를 전부 뒤집는다. // Remember: combine only like terms, and when you subtract a bracket, flip every sign inside.
# 단항식과 다항식
: 친구 세 명에게 각각 연필 한 자루와 지우개 두 개를 주려면 무엇이 몇 개 필요할까요? 연필도 세 배, 지우개도 세 배가 필요하죠. 이것이 분배법칙이에요. // If each of three friends gets one pencil and two erasers, what do you need? Three times the pencils and three times the erasers. That is the distributive law.
$ 3(x + 2) = 3x + 6 :: 밖에 있는 3은 안에 있는 모두와 한 번씩 만나야 해요. x도 세 배, 2도 세 배. 3x 더하기 2가 아니에요. 그러면 지우개를 한 명만 받은 셈이죠. // The three outside must meet everyone inside. Three times x and three times two. It is not three x plus two; that would give erasers to only one friend.
$ 2x(3x − 5) = 2x × 3x − 2x × 5 :: 밖에 문자가 있어도 똑같아요. 2x가 3x와 한 번, 5와 한 번 만납니다. 화살표 두 개를 그린다고 생각하세요. // It is the same with a letter outside. Two x meets three x, and then meets five. Imagine drawing two arrows.
$ = 6x^2 − 10x :: 2x 곱하기 3x는 6x 제곱. x가 두 개니까 제곱이 되죠. 2x 곱하기 5는 10x. 6x 제곱과 10x는 동류항이 아니니까 여기서 끝이에요. // Two x times three x is six x squared, since there are now two x's. Two x times five is ten x. These are not like terms, so we stop here.
: 직사각형으로 생각해도 좋아요. 세로가 2x, 가로가 3x인 땅에서 가로를 5만큼 잘라 낸 넓이입니다. 전체 넓이에서 잘라 낸 넓이를 빼는 거예요. // You can picture a rectangle too. Its height is two x and its width is three x, with a strip five wide cut off. Take the area of the strip from the whole.
$ (6x^2 + 9x) ÷ 3x = {6x^2|3x} + {9x|3x} :: 나눗셈도 공평해야 해요. 분자에 있는 두 항을 모두 3x로 나눕니다. // Division must be fair as well. Both terms on top are divided by three x.
$ = 2x + 3 :: 6x 제곱을 3x로 나누면 2x, 9x를 3x로 나누면 3. 앞의 항만 나누고 뒤의 9x를 그대로 두는 실수를 조심하세요. // Six x squared over three x is two x, and nine x over three x is three. Watch out for dividing only the first term and leaving the nine x alone.
? 빼기 x에 x 빼기 4를 곱하면 어떻게 될까요? // What is negative x times the bracket x minus four?
$ −x(x − 4) = −x^2 + 4x :: 밖에 빼기가 있으면 안의 부호가 모두 바뀌어요. 빼기 x 곱하기 빼기 4는 더하기 4x입니다. // With a negative outside, every sign changes. Negative x times negative four is positive four x.
: 답이 맞는지 확인하는 쉬운 방법이 있어요. x에 2 같은 작은 수를 넣어서 처음 식과 마지막 식의 값을 비교하세요. 여기서는 양쪽 모두 4가 나옵니다. // Here is an easy check. Put a small number such as two in for x and compare the first and last expressions. Here, both sides give four.
: 밖의 식은 안의 모든 항과 만난다. 곱할 때도, 나눌 때도 똑같아요. // The outside meets every term inside, whether you multiply or divide.`;
  W.g2u3 = `
# 부등식과 해
: 놀이기구 앞에 키 120센티미터 이상이라고 쓰여 있는 것을 본 적 있죠? 딱 120만 되는 것이 아니라 121도, 150도 됩니다. 이렇게 범위를 말하는 식이 부등식이에요. // Have you seen a ride sign that says you must be at least 120 centimetres tall? Not only 120 works; 121 and 150 are fine too. An inequality is a sentence about a range like that.
$ x ≥ 120 :: 이상은 그 수를 포함해서 크다는 뜻이에요. 그래서 등호가 아래에 붙어 있습니다. 120인 친구도 탈 수 있죠. // At least means that number or more. That is why there is an equals bar under the sign. A person who is exactly 120 can ride.
$ x ≥ 5,  x ≤ 5,  x > 5,  x < 5 :: 이상과 이하에는 등호가 있고, 초과와 미만에는 없어요. 초과는 넘어야 한다, 미만은 못 미친다는 뜻이니 딱 그 수는 안 됩니다. // At least and at most include the number, so they have the bar. More than and less than do not include it, so the exact number fails.
: 부등호 방향이 헷갈리면 벌어진 쪽이 큰 수라고 생각하세요. 악어가 큰 먹이 쪽으로 입을 벌린다고 기억해도 좋아요. // If the direction confuses you, remember that the open side faces the bigger number, like a crocodile opening its mouth for the bigger meal.
? 어떤 수 x의 두 배에 3을 더하면 10 이상이다. 이 말을 식으로 바꾸면 어떻게 될까요? // Twice a number x, plus three, is at least ten. How would you write that?
$ 2x + 3 ≥ 10 :: 말의 순서대로 옮기면 돼요. x의 두 배는 2x, 3을 더하니 2x 더하기 3, 10 이상이니까 등호가 있는 큰 쪽 기호를 씁니다. // Follow the words in order. Twice x is two x, add three, and at least ten gives the sign with the bar.
$ x = 3:  2 × 3 + 3 = 9,  9 ≥ 10  ✗ :: 이 식을 참으로 만드는 수를 해라고 해요. 3을 넣으면 9. 9는 10 이상이 아니니까 3은 해가 아니에요. // A number that makes it true is called a solution. Put in three and we get nine. Nine is not at least ten, so three is not a solution.
$ x = 4:  2 × 4 + 3 = 11,  11 ≥ 10  ✓ :: 4를 넣으면 11. 맞으니까 4는 해예요. 5도, 100도 해입니다. 방정식은 보통 답이 하나지만, 부등식은 이렇게 해가 아주 많아서 범위로 말해요. // Put in four and we get eleven. That works, so four is a solution. So are five and a hundred. An equation usually has one answer, but an inequality has many, so we describe a range.
$ 5 ≥ 5  ✓ :: 이것도 맞는 식이에요. 크거나 같다는 말은 둘 중 하나만 맞아도 참이거든요. 5는 5와 같으니 참입니다. // This one is true as well. Greater than or equal to needs only one of the two to hold. Five equals five, so it is true.
: 정리할게요. 그 수가 들어가면 등호를 붙이고, 들어가지 않으면 뺀다. 그리고 해인지 궁금하면 직접 넣어 본다. // To sum up: if the number itself counts, use the bar; if not, leave it out. And to test a solution, just put it in.
# 부등식의 성질
: 시소에 두 친구가 앉아 있어요. 왼쪽이 가볍고 오른쪽이 무거워요. 둘 다 똑같은 가방을 메면 어떻게 될까요? 여전히 오른쪽이 무겁겠죠. // Two friends sit on a seesaw, the left one lighter and the right one heavier. If both put on identical backpacks, what happens? The right side is still heavier.
$ 2 < 5  →  2 + 3 < 5 + 3 :: 그래서 양쪽에 같은 수를 더하거나 빼도 방향은 그대로예요. 5와 8, 여전히 왼쪽이 작죠. // So adding or subtracting the same number on both sides keeps the direction. Five and eight: the left is still smaller.
$ 2 × 3 < 5 × 3 :: 양수를 곱해도 마찬가지예요. 6과 15. 둘 다 세 배로 커졌을 뿐, 순서는 바뀌지 않아요. // Multiplying by a positive number is the same. Six and fifteen. Both are three times bigger, but the order has not changed.
? 그런데 음수를 곱하면 어떻게 될까요? 2와 5에 각각 빼기 1을 곱해 보세요. // But what if we multiply by a negative? Try multiplying two and five by negative one.
$ −2 > −5 :: 빼기 2와 빼기 5가 돼요. 온도로 생각하면 영하 2도가 영하 5도보다 따뜻하죠. 빼기 2가 더 커요. 방향이 뒤집혔습니다. // We get negative two and negative five. Think of temperature: minus two is warmer than minus five. So negative two is greater. The direction flipped.
: 왜 뒤집힐까요? 수직선에서 음수를 곱하면 0을 거울처럼 놓고 반대편으로 넘어가요. 0에서 더 멀리 있던 5가 왼쪽으로도 더 멀리 가 버리니까 더 작은 수가 되는 거예요. // Why does it flip? On a number line, multiplying by a negative reflects everything across zero, like a mirror. Five was farther from zero, so it lands farther to the left, and that makes it smaller.
$ −2x < 6  →  x > −3 :: 나눗셈도 똑같아요. 양쪽을 빼기 2로 나누면 방향을 뒤집어요. x는 빼기 3보다 큽니다. // Division behaves the same way. Divide both sides by negative two and flip the sign. So x is greater than negative three.
$ x = 0:  −2 × 0 = 0 < 6  ✓ :: 의심스러우면 확인해 보세요. 0은 빼기 3보다 크죠. 처음 식에 넣으면 0은 6보다 작다, 맞아요. 뒤집은 것이 옳았네요. // If you doubt it, test it. Zero is greater than negative three. Put it in the first line: zero is less than six. True, so flipping was right.
: 조심할 점이 있어요. 빼기가 보인다고 무조건 뒤집는 것이 아니에요. 5를 빼는 것은 뺄셈이라 그대로입니다. 음수를 곱하거나 음수로 나눌 때만 뒤집어요. // Be careful: a minus sign alone does not mean flip. Subtracting five keeps the direction. We flip only when we multiply or divide by a negative number.
: 한 문장으로 기억하세요. 음수를 곱하거나 나눌 때만 방향이 뒤집힌다. // Remember one sentence: the direction flips only when you multiply or divide by a negative.
# 푸는 순서
: 부등식을 푸는 방법은 방정식과 거의 똑같아요. 이미 할 줄 아는 것에 마지막 확인 하나만 더하면 됩니다. // Solving an inequality is almost the same as solving an equation. You already know how; there is just one extra check at the end.
$ 3x − 4 > 5 :: 목표는 x를 혼자 남기는 거예요. x 옆에 빼기 4가 있네요. 이걸 없애려면 양쪽에 4를 더하면 되죠. // The goal is to leave x alone. There is a minus four beside it. To remove it, add four to both sides.
$ 3x > 9 :: 더하기는 방향을 바꾸지 않아요. 5 더하기 4는 9. 이항한다는 말은 바로 이렇게 양쪽에 같은 수를 더하거나 빼는 것을 줄여서 하는 거예요. // Adding never changes the direction. Five plus four is nine. Moving a term across is just a short way of adding or subtracting the same thing on both sides.
$ x > 3 :: 이제 3으로 나눠요. 3은 양수니까 방향은 그대로. 답은 x는 3보다 크다입니다. // Now divide by three. Three is positive, so the direction stays. The answer is x greater than three.
$ 5 − 2x ≥ 11 :: 이번에는 조금 달라요. x 앞에 빼기 2가 있죠. 먼저 5를 양쪽에서 뺍니다. // This one is a little different, with negative two in front of x. First subtract five from both sides.
$ −2x ≥ 6 :: 여기까지는 방향이 그대로예요. 이제 빼기 2로 나눌 차례입니다. 여기서 잠깐 멈추세요. 음수로 나누죠? // So far the direction has not changed. Next we divide by negative two. Stop here for a second. Are we dividing by a negative? Yes.
$ x ≤ −3 :: 그래서 뒤집습니다. x는 빼기 3 이하예요. 등호는 사라지지 않고 그대로 따라와요. // So we flip it. X is at most negative three. The equals bar stays with it.
? 분수가 있으면 어떻게 할까요? 2분의 x에서 1을 뺀 것이 3보다 작다. // What if there is a fraction? Half of x, minus one, is less than three.
$ {x|2} − 1 < 3  →  x − 2 < 6 :: 양쪽에 2를 곱하면 분수가 사라져요. 그런데 뒤에 있는 1에도 2를 곱해야 해요. x 빼기 1이라고 쓰는 실수가 많습니다. 모든 항에 곱하세요. // Multiply both sides by two and the fraction disappears. But the one must be multiplied by two as well. Writing x minus one is a common slip. Multiply every term.
$ x < 8 :: 2를 더하면 x는 8보다 작다. 이렇게 정리됩니다. // Add two, and x is less than eight.
: 순서를 말해 볼게요. 괄호와 분수를 먼저 정리하고, x는 왼쪽, 수는 오른쪽으로 모으고, 마지막에 나눌 때 부호를 본다. 음수면 뒤집는다. // Here is the order. Clear brackets and fractions, gather x on the left and numbers on the right, then look at the sign when you divide. If it is negative, flip.
# 수직선에 나타내기
: 부등식의 해는 수가 너무 많아서 하나씩 적을 수 없어요. 그래서 수직선에 그림으로 칠합니다. 그림에서 알아야 할 것은 딱 두 가지, 점과 방향이에요. // An inequality has too many solutions to list, so we shade them on a number line. Only two things matter in the picture: the dot and the direction.
$ x ≥ 2   ● → :: x가 2 이상이면 2도 해예요. 2가 들어가니까 점을 까맣게 칠합니다. 그리고 큰 수는 오른쪽에 있으니 오른쪽으로 선을 그어요. // If x is at least two, then two itself is a solution. It belongs, so the dot is filled in. Bigger numbers lie to the right, so the line goes right.
$ x > 2   ○ → :: 2보다 크다면 2는 빠져요. 2.1도 되고 2.0001도 되지만 2만은 안 되죠. 그래서 점의 속을 비워 둡니다. // If x is greater than two, then two itself is left out. 2.1 works and 2.0001 works, but not two. So the dot is hollow.
: 빈 점은 문 앞까지는 갈 수 있지만 문을 밟을 수는 없다는 표시예요. 등호가 있으면 속이 찬 점, 없으면 속이 빈 점. 이렇게 짝을 지어 기억하세요. // A hollow dot says you may come as close as you like, but you may not stand on it. Bar under the sign, filled dot. No bar, hollow dot.
$ x < −1   ← ○ :: 작다는 왼쪽이에요. 빼기 1에 빈 점을 찍고 왼쪽으로 긋습니다. 음수에서도 규칙은 같아요. 왼쪽으로 갈수록 작아집니다. // Less than goes left. Put a hollow dot at negative one and draw to the left. Negatives follow the same rule: farther left is smaller.
? 그림에 까만 점이 4에 있고 선이 왼쪽으로 뻗어 있다면, 어떤 부등식일까요? // Suppose there is a filled dot at four and the line runs left. Which inequality is it?
$ x ≤ 4 :: 점이 까마니까 4도 들어가고, 왼쪽이니까 작은 쪽. 그래서 x는 4 이하예요. // The dot is filled, so four belongs. The line goes left, so smaller. X is at most four.
$ 3 < x  →  x > 3 :: 함정을 하나 볼게요. 3은 x보다 작다. 기호가 왼쪽을 향한다고 왼쪽으로 그으면 틀려요. x가 뒤에 있잖아요. x를 앞으로 옮겨 읽으면 x는 3보다 크다, 그러니 오른쪽입니다. // Here is a trap. Three is less than x. The sign points left, but drawing to the left is wrong, because x is on the other side. Read it starting from x: x is greater than three. So it goes right.
: 그래서 그리기 전에 항상 x를 왼쪽에 두고 다시 쓰는 습관을 들이면 좋아요. // So before drawing, make a habit of rewriting it with x on the left.
: 마지막으로 확인법. 칠한 부분에서 아무 수나 하나 골라 처음 식에 넣어 보세요. 맞으면 방향이 옳은 거예요. // Finally, a check. Pick any number from the shaded part and put it into the original inequality. If it works, your direction is right.
# 활용
: 용돈 만 원으로 빵을 몇 개까지 살 수 있을까? 이런 고민이 바로 부등식이에요. 최대, 적어도, 넘지 않게 같은 말이 나오면 부등식을 떠올리세요. // With ten thousand won, how many buns can I buy? That everyday question is an inequality. When you see words like at most, at least or no more than, think inequality.
: 만 원이 있고, 1500원짜리 빵 여러 개와 2000원짜리 우유 한 개를 사려고 해요. 첫 단계는 모르는 것을 x로 정하는 거예요. 빵의 개수를 x라고 할게요. // You have 10,000 won. You want some buns at 1,500 won each and one milk at 2,000 won. Step one is to name the unknown. Let x be the number of buns.
$ 1500x + 2000 ≤ 10000 :: 빵값은 1500x, 우유는 2000. 이 합이 만 원을 넘으면 안 되죠. 딱 만 원은 괜찮으니 등호를 넣어요. // The buns cost 1,500 x, and the milk 2,000. The total must not go over 10,000. Exactly 10,000 is fine, so we include the bar.
$ 1500x ≤ 8000 :: 우유값 2000원을 먼저 떼어 놓으면 빵에 쓸 수 있는 돈은 8000원이에요. 식에서도 똑같이 2000을 뺀 거죠. // Set aside 2,000 for the milk, and 8,000 is left for buns. That is exactly what subtracting 2,000 means.
$ x ≤ {16|3} = 5.33… :: 1500으로 나누면 5.33 정도예요. 그럼 답이 5.33개일까요? // Divide by 1,500 and we get about 5.33. So is the answer 5.33 buns?
$ x = 5 :: 빵은 0.33개를 살 수 없죠. 개수는 자연수여야 하니 5.33을 넘지 않는 가장 큰 자연수, 5개입니다. // You cannot buy a third of a bun. The count must be a whole number, so take the largest whole number not over 5.33. That is five.
$ 1500 × 5 + 2000 = 9500,  1500 × 6 + 2000 = 11000 :: 확인해 볼까요? 5개면 9500원, 괜찮아요. 6개면 11000원, 모자라죠. 그러니 5개가 맞습니다. // Let's check. Five buns cost 9,500 in total, fine. Six cost 11,000, too much. So five is right.
? 배달비가 있는 가게와 없는 가게 중 어디가 유리한지 묻는 문제에서, 유리하다는 말은 무슨 뜻일까요? // When a problem asks which shop is the better deal, what does better mean?
: 돈이 더 적게 든다는 뜻이에요. 똑같은 것은 유리한 것이 아니니까 등호를 넣지 않아요. 싼 쪽의 식이 비싼 쪽보다 작다고 쓰면 됩니다. // It means it costs less. Costing the same is not better, so there is no bar. Write that the cheaper expression is less than the other one.
: 순서를 기억하세요. 모르는 것을 x로, 비교하는 두 양을 식으로, 풀고 나서 상황에 맞는 수인지 확인. 마지막 확인을 빼먹으면 5.33개라는 이상한 답이 나와요. // Remember the steps: name the unknown, write the two amounts you compare, solve, and check that the number makes sense. Skip the last step and you end up with 5.33 buns.`;
  W.g2u4 = `
# 미지수가 2개인 일차방정식
: 500원짜리와 100원짜리가 섞여 있는 저금통을 생각해 봐요. 모르는 것이 두 개죠. 이럴 때는 문자도 x와 y, 두 개를 씁니다. // Think of a jar holding two kinds of coins. There are two things we do not know, so we use two letters, x and y.
$ x + y = 5 :: 두 수를 더해서 5가 된다. 답이 뭘까요? 하나로 정해지지 않아요. // Two numbers add to five. What are they? There is not just one answer.
$ (1, 4), (2, 3), (3, 2), (4, 1) :: x가 1이면 y는 4, x가 2면 y는 3. 자연수만 찾아도 네 쌍이에요. 해를 이렇게 짝으로 씁니다. 앞이 x, 뒤가 y예요. // If x is one, y is four. If x is two, y is three. Even with positive whole numbers there are four pairs. We write each solution as a pair: x first, then y.
: 순서가 중요해요. 2 콤마 3과 3 콤마 2는 서로 다른 해입니다. 주소에서 동과 호수를 바꾸면 다른 집이 되는 것과 같아요. // The order matters. Two comma three and three comma two are different solutions, just as swapping the numbers in an address leads to a different house.
: 그리고 자연수라는 조건이 없으면 해는 끝이 없어요. x가 0.5면 y는 4.5, x가 빼기 1이면 y는 6. 전부 해죠. 이 점들을 그리면 곧은 직선이 됩니다. // Without the whole number condition there is no end. If x is 0.5, y is 4.5. If x is negative one, y is six. All of them work, and if you plot them they form a straight line.
$ x + y = 5,  x − y = 1 :: 그런데 단서가 하나 더 있으면 어떨까요? 합이 5이고, x가 y보다 1만큼 크다. 두 단서를 모두 만족하는 짝을 찾습니다. // What if we get a second clue? The sum is five, and x is one more than y. We need a pair that fits both clues.
? 아까 찾은 네 쌍 중에서 차가 1인 것은 무엇일까요? // Among the four pairs we found, which has x one more than y?
$ (3, 2) :: 3 콤마 2 하나뿐이에요. 단서가 두 개가 되니 답이 하나로 정해졌죠. 이렇게 두 식을 묶은 것이 연립방정식이고, 두 식을 동시에 참으로 만드는 짝이 해예요. // Only three comma two. With two clues, the answer is pinned down. Two equations taken together form a system, and its solution makes both true at once.
$ 3 + 2 = 5  ✓,  3 − 2 = 1  ✓ :: 확인할 때는 두 식에 모두 넣어 보세요. 하나만 맞으면 해가 아니에요. // When you check, put the pair into both equations. Passing only one is not enough.
? x 더하기 2y가 8일 때, 자연수 해는 무엇일까요? // For x plus two y equals eight, what are the positive whole number solutions?
$ y = 1, 2, 3  →  (6, 1), (4, 2), (2, 3) :: 계수가 큰 y에 1부터 넣는 것이 빨라요. y가 1이면 x는 6, 2면 4, 3이면 2. y가 4면 x가 0이 되어 자연수가 아니니 멈춥니다. // It is quicker to try values for y, which has the bigger coefficient. One gives six, two gives four, three gives two. With y equal to four, x is zero, which is not allowed, so we stop.
: 정리하면, 식이 하나면 해가 여러 쌍, 식이 둘이면 보통 한 쌍입니다. // To sum up: one equation has many pairs; two equations usually leave just one.
# 대입법
: 축구 시합에서 선수를 교체하죠. 대입법은 문자를 교체하는 거예요. y 대신 y와 똑같은 것을 넣어서 문자를 하나로 줄입니다. // In soccer you can substitute one player for another. Here we substitute for a letter: replace y with something equal to y, so only one letter is left.
$ y = 2x,  x + y = 9 :: 첫 번째 식이 친절하게 알려 줘요. y는 2x와 똑같다고요. 그러니 두 번째 식의 y 자리에 2x를 넣어도 됩니다. // The first equation kindly tells us that y is the same as two x. So we may put two x where y stands in the second one.
$ x + 2x = 9 :: y가 사라지고 x만 남았어요. 문자가 하나면 이미 풀 줄 아는 방정식이죠. // The y is gone and only x remains. An equation with one letter is something you already know how to solve.
$ 3x = 9  →  x = 3 :: x 하나와 두 개를 합치면 3x. x는 3입니다. 그런데 아직 끝난 게 아니에요. // One x and two x make three x, so x is three. But we are not finished yet.
$ y = 2 × 3 = 6  →  (3, 6) :: y도 구해야죠. y는 2x니까 6. 답은 3 콤마 6입니다. // We still need y. Since y is two x, it is six. The answer is three comma six.
$ x = y + 1,  3x + y = 11 :: 이번에는 넣을 것이 두 항이에요. x 자리에 y 더하기 1이 통째로 들어갑니다. // This time the thing we put in has two terms. The whole of y plus one goes where x was.
$ 3(y + 1) + y = 11 :: 꼭 괄호로 싸세요. 3배는 y에도, 1에도 해야 하니까요. 괄호가 없으면 3y 더하기 1이 되어 틀립니다. // Always wrap it in brackets, because the three multiplies both the y and the one. Without brackets you would get three y plus one, which is wrong.
$ 4y + 3 = 11  →  y = 2,  x = 3 :: 풀면 3y 더하기 3 더하기 y, 정리해서 4y 더하기 3은 11. y는 2, x는 2 더하기 1이니 3이에요. // Expanding gives three y plus three plus y, so four y plus three is eleven. Y is two, and x is two plus one, three.
? 어떤 때 대입법이 편할까요? // When is substitution the handy choice?
: 한 식이 이미 y는 무엇, 또는 x는 무엇이라고 되어 있거나, 계수가 1인 문자가 있을 때예요. 그 문자만 남기고 나머지를 옮기면 바로 넣을 수 있습니다. // When one equation already says y equals something or x equals something, or when some letter has coefficient one. Move the rest across, and it is ready to put in.
: 주의할 점. x는 y 더하기 1이라는 식으로 만든 것을 다시 같은 식에 넣으면 0은 0이 나와 아무것도 알 수 없어요. 반드시 다른 식에 넣으세요. // One caution: if you rearrange an equation and put it back into the same equation, you only get zero equals zero. Always put it into the other one.
: 괄호로 싸서 넣고, 구한 다음에는 나머지 문자도 꼭 구하기. 이 두 가지만 지키면 돼요. // Use brackets when you put it in, and do not forget to find the second letter. That is all.
# 가감법
: 햄버거와 콜라를 산 두 영수증이 있다고 해 봐요. 햄버거 하나와 콜라 하나는 7천 원, 햄버거 하나와 콜라 두 개는 9천 원. 콜라는 얼마일까요? 두 영수증의 차이를 보면 콜라 하나, 2천 원이죠. // Imagine two receipts. One burger and one cola cost 7 dollars; one burger and two colas cost 9. How much is a cola? The difference between the receipts is exactly one cola, 2 dollars.
: 방금 한 것이 바로 가감법이에요. 식끼리 통째로 더하거나 빼서 한 문자를 없애는 거죠. // You just did elimination: adding or subtracting whole equations to make one letter vanish.
$ x + y = 7,  x − y = 3 :: 이 두 식을 보면 하나는 더하기 y, 하나는 빼기 y예요. 더하면 y가 사라지겠네요. // Look at these two. One has plus y and the other minus y. If we add them, the y will disappear.
$ 2x = 10  →  x = 5 :: 왼쪽끼리 더하면 2x, 오른쪽끼리 더하면 10. x는 5예요. 같은 것끼리 더했으니 등호는 그대로 유지됩니다. // Left plus left is two x; right plus right is ten. So x is five. We added equal things to equal things, so the equation still holds.
$ y = 2 :: x에 5를 넣으면 5 더하기 y는 7, y는 2입니다. // Put five in for x: five plus y is seven, so y is two.
$ 3x + 2y = 7,  x + y = 3 :: 이번에는 더해도 빼도 바로 사라지는 것이 없어요. 그러면 우리가 맞춰 주면 됩니다. // Here nothing disappears right away, whether we add or subtract. So we make it match.
$ 2x + 2y = 6 :: 두 번째 식 전체에 2를 곱해요. y의 계수가 2로 같아졌죠. 이때 오른쪽의 3에도 2를 곱해서 6으로 만드는 것을 잊지 마세요. // Multiply the whole second equation by two. Now both have two y. Do not forget the right side: the three becomes six.
$ (3x + 2y) − (2x + 2y) = 7 − 6  →  x = 1 :: 부호가 같으니 빼면 y가 사라져요. x는 1, 그러면 y는 2입니다. // The signs are the same, so subtract and the y's vanish. X is one, and then y is two.
? 언제 더하고 언제 뺄까요? // When do we add, and when do we subtract?
: 없애려는 문자의 부호가 다르면 더하고, 같으면 뺍니다. 외우지 않아도 돼요. 2y와 빼기 2y를 0으로 만들려면 더해야 하고, 2y와 2y를 0으로 만들려면 빼야 하잖아요. // Add if the signs are different, subtract if they are the same. You need not memorize it: two y and minus two y add to zero, while two y and two y give zero only by subtracting.
: 뺄 때는 뒤의 식 전체의 부호가 바뀐다는 점, 조심하세요. 여기서 실수가 가장 많이 납니다. 자신이 없으면 뒤의 식에 빼기 1을 곱한 다음 더해도 좋아요. // When you subtract, every sign in the second equation changes. Most errors happen right there. If you are not sure, multiply that equation by negative one and add instead.
: 정리하면, 계수를 맞추고, 더하거나 빼서 하나를 없애고, 남은 하나를 구한 뒤 다시 넣는다. // In short: match the coefficients, add or subtract to remove one letter, solve for the other, then put it back.
# 복잡한 연립방정식
: 방이 어질러져 있으면 공부하기 전에 치우는 게 먼저죠. 연립방정식도 괄호, 분수, 소수가 있으면 먼저 깨끗하게 정리하고 나서 풉니다. // If your desk is messy, you tidy it before you study. With systems too, clear away brackets, fractions and decimals before you solve.
$ {x|2} + {y|3} = 3,  x − y = 1 :: 첫 번째 식에 분수가 있네요. 분모가 2와 3이니까 둘 다 나누어떨어지는 6을 곱하면 됩니다. // The first equation has fractions with denominators two and three. Six is divisible by both, so multiply by six.
$ 6 × {x|2} + 6 × {y|3} = 6 × 3 :: 모든 항에 6을 곱해요. 오른쪽의 3에도요. 저울의 양쪽을 똑같이 여섯 배로 해야 균형이 맞으니까요. // Multiply every term by six, including the three on the right. Both sides of a scale must grow equally to stay balanced.
$ 3x + 2y = 18 :: 6 나누기 2는 3, 그래서 3x. 6 나누기 3은 2, 그래서 2y. 오른쪽은 18. 분수가 모두 사라졌어요. // Six over two is three, so three x. Six over three is two, so two y. The right side is eighteen. All the fractions are gone.
$ x = y + 1  →  3(y + 1) + 2y = 18 :: 두 번째 식에서 x는 y 더하기 1이니, 대입법을 쓰면 되겠죠. // From the second equation x is y plus one, so let's use substitution.
$ 5y = 15  →  y = 3,  x = 4 :: 정리하면 5y는 15, y는 3, x는 4예요. // That gives five y equals fifteen, so y is three and x is four.
$ {4|2} + {3|3} = 2 + 1 = 3  ✓ :: 확인은 반드시 처음 식에 하세요. 정리하다가 실수했을 수도 있으니까요. 2 더하기 1은 3, 맞습니다. // Always check in the original equation, because the tidying itself might have gone wrong. Two plus one is three. Correct.
? 소수가 있으면 무엇을 곱하면 될까요? 0.2x 더하기 0.3y는 1.2입니다. // What should you multiply by if there are decimals? Say 0.2 x plus 0.3 y equals 1.2.
$ 2x + 3y = 12 :: 소수 한 자리니까 10을 곱해요. 만약 어떤 항이 두 자리, 다른 항이 한 자리라면 더 많은 쪽에 맞춰 100을 모든 항에 곱합니다. // There is one decimal place, so multiply by ten. If one term has two places and another has one, go with the longer one and multiply everything by a hundred.
: 가장 흔한 실수는 오른쪽에 있는 정수에 곱하는 것을 잊는 거예요. 분수나 소수가 없는 항이라도 예외가 아닙니다. // The most common mistake is forgetting to multiply the whole number on the right. Even terms without fractions or decimals must be multiplied.
: 괄호는 풀고, 분수는 최소공배수를, 소수는 10이나 100을 곱한다. 깨끗해지면 나머지는 늘 하던 대로예요. // Expand brackets, multiply fractions by the least common multiple, and multiply decimals by ten or a hundred. Once it is clean, the rest is familiar.
# 해가 특별한 경우
: 연립방정식의 해가 언제나 딱 한 쌍일까요? 단서가 두 개라도 쓸모없는 단서거나, 서로 싸우는 단서라면 이야기가 달라져요. // Does a system always have exactly one solution? With two clues, one might be useless, or the clues might contradict each other.
$ x + y = 2,  2x + 2y = 4 :: 첫 번째는 합이 2. 두 번째는 두 배를 한 것이 4. 어, 같은 말이네요. 첫 번째 식에 2를 곱하면 두 번째 식과 완전히 똑같아요. // The first says the sum is two. The second says double the sum is four. But that is the same statement. Multiply the first by two and you get exactly the second.
$ 0 = 0  → ∞ :: 풀어 보면 문자가 다 사라지고 0은 0만 남아요. 언제나 맞는 말이죠. 실제로는 단서가 하나뿐이니 해가 무수히 많습니다. // If you solve it, the letters vanish and you get zero equals zero, which is always true. There is really only one clue, so there are infinitely many solutions.
: 하지만 아무 수나 다 된다는 뜻은 아니에요. x 더하기 y가 2라는 조건은 지켜야 해요. 1 콤마 1은 되지만 5 콤마 5는 안 됩니다. // That does not mean any pair works. The condition x plus y equals two still holds. One comma one works, but five comma five does not.
$ x + y = 2,  2x + 2y = 5 :: 이번에는 첫 번째 식에 2를 곱하면 2x 더하기 2y는 4. 그런데 두 번째 식은 같은 것이 5라고 해요. 한 수가 4이면서 5일 수는 없죠. // Now double the first and you get four. But the second equation says that same amount is five. Nothing can be four and five at once.
$ 0 = 1  → ✗ :: 풀면 0은 1이라는 말도 안 되는 식이 나와요. 어떤 짝을 넣어도 안 되니 해가 없습니다. // Solving leads to zero equals one, which is impossible. No pair can work, so there is no solution.
? 두 식을 직선으로 그리면 이 두 경우는 어떤 모습일까요? // If you draw the two equations as lines, what would these two cases look like?
: 해는 두 직선이 만나는 점이에요. 두 직선이 완전히 겹치면 만나는 점이 무수히 많고, 평행하면 영원히 만나지 않아서 해가 없어요. 그 밖에는 딱 한 번 만납니다. // A solution is a point where the lines meet. If they lie on top of each other, they meet everywhere. If they are parallel, they never meet, so there is no solution. Otherwise they cross exactly once.
$ {1|2} = {1|2} = {2|4},  {1|2} = {1|2} ≠ {2|5} :: 빨리 알아보는 방법은 비를 비교하는 거예요. x끼리, y끼리, 상수끼리의 비가 모두 같으면 무수히 많고, 앞의 둘만 같으면 해가 없어요. // A quick test is to compare ratios. If the x, y and constant ratios are all equal, there are infinitely many. If only the first two are equal, there is none.
: 0은 0이 나왔다고 해가 0인 것은 아니에요. 이 말은 언제나 참이라는 뜻이라는 것, 꼭 기억하세요. // Zero equals zero does not mean the answer is zero. It means always true. Keep that in mind.`;
  W.g2u5 = `
# 함수와 함숫값
: 자판기를 떠올려 보세요. 단추 하나를 누르면 음료가 딱 하나 나오죠. 같은 단추를 눌렀는데 어떤 때는 콜라, 어떤 때는 사이다가 나오면 고장 난 거예요. 함수는 고장 나지 않은 자판기입니다. // Picture a vending machine. Press one button and exactly one drink comes out. If the same button sometimes gave cola and sometimes lemonade, it would be broken. A function is a machine that is not broken.
: 단추가 x, 나오는 것이 y예요. x를 정하면 y가 오직 하나로 정해질 때, y는 x의 함수라고 말합니다. // The button is x and what comes out is y. If choosing x always fixes exactly one y, we say y is a function of x.
: 예를 들어 한 개에 500원인 사탕을 x개 살 때 값은 하나로 정해지니 함수예요. 그런데 자연수 x의 약수는 어떨까요? 6의 약수는 1, 2, 3, 6, 여러 개죠. 하나로 정해지지 않으니 함수가 아니에요. // The price of x candies at 50 cents each is fixed, so it is a function. But what about the divisors of x? Six has four of them: one, two, three and six. Not a single value, so it is not a function.
: 서로 다른 단추에서 같은 음료가 나오는 것은 괜찮아요. x가 다른데 y가 같아도 함수입니다. 안 되는 것은 한 x에 y가 두 개인 경우뿐이에요. // Two different buttons may give the same drink. Different x with the same y is still a function. What is not allowed is one x with two y's.
$ f(x) = 3x − 2 :: f는 자판기의 이름이에요. 이 자판기는 들어온 수를 세 배 하고 2를 빼서 내보냅니다. // The letter f is the name of the machine. This one takes a number, triples it, then subtracts two.
$ f(4) = 3 × 4 − 2 = 10 :: f 괄호 4는 4를 넣었을 때 나오는 값이에요. x가 있던 자리에 4를 넣으면 12 빼기 2, 10이죠. f 곱하기 4가 아닙니다. // F of four means what comes out when four goes in. Put four where x was: twelve minus two, ten. It does not mean f times four.
? f 괄호 빼기 1은 얼마일까요? // What is f of negative one?
$ f(−1) = 3 × (−1) − 2 = −5 :: 음수를 넣을 때는 괄호로 싸세요. 빼기 3에서 2를 더 빼니 빼기 5입니다. // Wrap a negative in brackets when you put it in. Negative three minus two is negative five.
$ f(a) = 7  →  3a − 2 = 7  →  a = 3 :: 거꾸로 묻기도 해요. 나온 값이 7이라면 무엇을 넣었을까? 그러면 식을 7과 같다고 놓고 풀면 됩니다. 3을 넣었네요. // Sometimes the question runs backwards. If seven came out, what went in? Set the expression equal to seven and solve. It was three.
: 괄호 안은 넣은 값, 등호 뒤는 나온 값. 이 둘만 구별하면 함수 문제의 반은 끝난 거예요. // The number in the brackets goes in; the number after the equals sign comes out. Tell those two apart and half the work is done.
# 기울기
: 자전거로 언덕을 오른다고 해 봐요. 어떤 길은 완만하고 어떤 길은 가파르죠. 얼마나 가파른지를 하나의 수로 나타낸 것이 기울기예요. // Imagine cycling up a hill. Some roads are gentle and some are steep. Slope is a single number that says how steep.
$ {y의 증가량|x의 증가량} || {change in y|change in x} :: 옆으로 간 만큼에 비해 위로 얼마나 올라갔는가. 그래서 위로 간 것을 옆으로 간 것으로 나눕니다. // How far did we go up compared with how far we went across? So divide the change in y by the change in x.
$ (1, 2) → (4, 11) :: 두 점 사이를 걸어 볼게요. x는 1에서 4로 3만큼, y는 2에서 11로 9만큼 늘었어요. // Let's walk between two points. X goes from one to four, up by three. Y goes from two to eleven, up by nine.
$ {11 − 2|4 − 1} = {9|3} = 3 :: 9 나누기 3은 3. 뜻은 이래요. 옆으로 1칸 갈 때마다 위로 3칸씩 올라간다. // Nine divided by three is three. That means for every one step across, we go up three.
? 점의 순서를 바꾸어서 빼면 답이 달라질까요? // If we subtract in the other order, does the answer change?
$ {2 − 11|1 − 4} = {−9|−3} = 3 :: 위아래 모두 바꾸면 빼기 9 나누기 빼기 3, 역시 3이에요. 다만 위는 이쪽 순서, 아래는 저쪽 순서로 섞으면 부호가 틀리니 순서를 맞추세요. // If both are reversed, negative nine over negative three is still three. But if you mix the orders, the sign goes wrong, so keep them the same.
$ y = 3x + 1:  1, 4, 7, 10, … :: 식에서는 x 앞의 수가 기울기예요. x에 0, 1, 2, 3을 넣으면 1, 4, 7, 10. 3씩 커지죠? x가 1 늘 때마다 3이 한 번씩 더 더해지기 때문입니다. // In a formula, the number in front of x is the slope. For x equal to zero, one, two, three we get one, four, seven, ten. It grows by three, because each extra x adds one more three.
$ y = −2x + 5 :: 기울기가 음수면 오른쪽으로 갈수록 내려가요. 이 직선은 한 칸 갈 때마다 두 칸씩 내려갑니다. // If the slope is negative, the line goes down as you move right. This one drops two for every step.
: 얼마나 가파른지는 부호를 떼고 봐요. 빼기 5는 2보다 작은 수지만, 직선은 더 가파릅니다. 내려가는 것이 급할 뿐이죠. // For steepness, ignore the sign. Negative five is a smaller number than two, but its line is steeper. It just goes steeply down.
: 가장 흔한 실수는 분수를 뒤집어서 x를 위에 쓰는 거예요. 기울기는 높이가 위. 산은 위로 솟아 있다고 기억하세요. // The usual mistake is to flip the fraction and put x on top. In slope, the height goes on top, just as a mountain rises up.
# x절편과 y절편
: 직선이 좌표평면을 지나가면서 두 개의 축을 자르고 지나가요. 그 자른 자리가 절편입니다. 절편의 절은 자른다는 뜻이에요. // As a line crosses the plane, it cuts through the two axes. Those crossing places are the intercepts. The word is related to cutting across.
: 먼저 하나 생각해 봐요. x축 위에 있는 점들은 높이가 얼마일까요? 모두 0이에요. 그래서 x축과 만나는 점을 찾으려면 y에 0을 넣습니다. // Think first: how high is a point on the x-axis? Zero, always. So to find where a line meets the x-axis, put zero in for y.
$ y = 2x − 6,  y = 0:  0 = 2x − 6  →  x = 3 :: 이 직선에서 y에 0을 넣으면 2x는 6, x는 3. 그래서 x절편은 3입니다. // On this line, set y to zero: two x equals six, so x is three. The x-intercept is three.
$ x = 0:  y = 2 × 0 − 6 = −6 :: 반대로 y축 위의 점들은 x가 모두 0이에요. x에 0을 넣으면 y는 빼기 6. y절편은 빼기 6이죠. // On the y-axis, every point has x equal to zero. Put in zero for x and y is negative six. That is the y-intercept.
$ y = ax + b  →  b :: 눈치챘나요? x에 0을 넣으면 앞부분이 사라지고 뒤의 수만 남아요. 그래서 y절편은 계산 없이 뒤에 있는 b를 읽으면 됩니다. 부호까지 함께 읽으세요. // Did you notice? When x is zero, the first part vanishes and only the last number stays. So the y-intercept can simply be read off as b, sign included.
: 많은 친구들이 x절편이니까 x에 0을 넣어요. 거꾸로예요. x절편은 x의 값을 알고 싶은 것이니까, 다른 쪽인 y를 0으로 만드는 겁니다. // Many people put zero in for x to find the x-intercept. That is backwards. We want to know x, so it is the other one, y, that becomes zero.
$ (3, 0),  (0, −6) :: 이제 두 점이 생겼어요. 직선은 점 두 개면 정해지니까, 이 두 점을 찍고 자로 이으면 그래프가 완성됩니다. // Now we have two points. Two points fix a line, so mark them, join them with a ruler, and the graph is done.
? 이 직선과 두 축으로 둘러싸인 삼각형의 넓이는 얼마일까요? // What is the area of the triangle formed by this line and the two axes?
$ {1|2} × 3 × 6 = 9 :: 밑변은 3, 높이는 6이에요. 빼기 6은 위치고, 길이는 6이죠. 반을 곱해서 넓이는 9입니다. // The base is three and the height is six. Negative six is a position, but the length is six. Half the product is nine.
: x절편은 y에 0, y절편은 x에 0. 서로 상대방을 0으로 만든다고 기억하세요. // For the x-intercept set y to zero; for the y-intercept set x to zero. Each one makes the other zero.
# 평행이동과 a, b의 부호
: 직선을 종이에서 오려 냈다고 생각해 보세요. 돌리지 않고 위로만 쓱 밀어 올리면 어떻게 될까요? 기울어진 정도는 그대로이고 높이만 달라지죠. 이것이 평행이동이에요. // Imagine cutting a line out of paper. Slide it straight up without turning it. Its tilt stays the same and only its height changes. That is a shift.
$ y = 2x      :  0, 2, 4, 6 :: y는 2x에 0, 1, 2, 3을 넣으면 0, 2, 4, 6이에요. // For y equals two x, putting in zero, one, two and three gives zero, two, four and six.
$ y = 2x + 3:  3, 5, 7, 9 :: 2x 더하기 3은 3, 5, 7, 9. 자리마다 정확히 3씩 커졌어요. 모든 점이 똑같이 3칸씩 위로 올라간 거예요. // Two x plus three gives three, five, seven and nine. Every value is exactly three more. So every point moved up three.
: 그래서 뒤에 더해진 b가 위아래로 민 만큼이에요. 더하면 위로, 빼면 아래로. 기울기 2는 건드리지 않았으니 두 직선은 평행합니다. // So the b at the end tells how far the line moved up or down. Plus means up, minus means down. The slope two was not touched, so the lines are parallel.
? y는 3x를 아래로 4만큼 옮기면 어떤 식이 될까요? // If y equals three x moves down four, what is the new equation?
$ y = 3x − 4 :: y는 3x 빼기 4예요. 이미 뒤에 수가 있다면 거기에 더하거나 빼면 됩니다. // It is y equals three x minus four. If there is already a number at the end, just add to it or take from it.
: 이제 부호만 보고 직선의 모습을 맞혀 봐요. a는 방향이에요. 양수면 오른쪽으로 갈수록 올라가고, 음수면 내려갑니다. // Now let's picture a line from the signs alone. The letter a gives the direction. Positive climbs to the right, negative falls.
: b는 출발 높이예요. 양수면 y축의 위쪽, 음수면 아래쪽에서 만납니다. // The letter b is the starting height. Positive meets the y-axis above zero, negative below.
$ a > 0,  b < 0 :: 예를 들어 a가 양수이고 b가 음수라면, y축의 아래쪽을 지나면서 올라가는 직선이죠. 손으로 대충 그려 보세요. // For example, if a is positive and b is negative, the line crosses the y-axis below zero and climbs. Sketch it roughly by hand.
: 그리면 왼쪽 아래, 오른쪽 아래, 오른쪽 위를 지나가고, 왼쪽 위만 지나지 않아요. 제1, 제3, 제4사분면이죠. 외울 필요 없이 그려 보면 바로 보여요. // Your sketch passes through the lower left, the lower right and the upper right, and misses only the upper left. Those are quadrants one, three and four. No memorizing, just a sketch.
: 기억할 것은 두 가지. a는 오르내림, b는 y축과 만나는 높이. 그리고 밀어도 기울기는 변하지 않는다. // Two things to remember: a is up or down, b is the height on the y-axis. And sliding never changes the slope.
# 직선의 식 구하기
: 이번에는 거꾸로예요. 직선에 대한 정보를 듣고 식을 알아냅니다. y는 ax 더하기 b에서 빈칸이 a와 b 두 개니까, 정보도 두 개가 필요해요. // Now we go backwards: from facts about a line to its equation. In y equals a x plus b there are two blanks, a and b, so we need two facts.
$ y = 2x + b,  (1, 5) :: 기울기가 2이고 점 1 콤마 5를 지나는 직선이에요. 기울기를 알려 줬으니 a는 바로 2. 이제 b만 찾으면 됩니다. // The slope is two and the line passes through one comma five. The slope is given, so a is two. Only b is missing.
$ 5 = 2 × 1 + b  →  b = 3 :: 점을 지난다는 말은, 그 점을 식에 넣으면 맞는다는 뜻이에요. x에 1, y에 5를 넣으면 b는 3입니다. // Passing through a point means the point makes the equation true. Put in one for x and five for y, and b is three.
$ y = 2x + 3 :: 그래서 답은 y는 2x 더하기 3. 5를 바로 b 자리에 쓰면 안 돼요. 5는 x가 1일 때의 높이이고, b는 x가 0일 때의 높이니까요. // So the answer is y equals two x plus three. Do not write the five in place of b. Five is the height when x is one, while b is the height when x is zero.
$ (1, 1), (3, 7) :: 이번에는 두 점만 알아요. 기울기를 모르네요. 하지만 두 점이 있으면 기울기를 구할 수 있죠. // This time we know only two points and no slope. But two points are enough to find the slope.
$ a = {7 − 1|3 − 1} = {6|2} = 3 :: 위로 6, 옆으로 2. 기울기는 3이에요. // Up six and across two. The slope is three.
? 이제 b는 어떻게 구할까요? // Now how do we find b?
$ 1 = 3 × 1 + b  →  b = −2 :: 두 점 중 쉬운 것을 골라 넣어요. 1 콤마 1을 넣으면 b는 빼기 2. // Choose the easier point and put it in. With one comma one, b is negative two.
$ y = 3x − 2,  3 × 3 − 2 = 7  ✓ :: 쓰지 않은 다른 점 3 콤마 7로 확인해요. 9 빼기 2는 7, 맞습니다. 이 확인은 5초면 돼요. // Check with the point you did not use, three comma seven. Nine minus two is seven. Correct, and it takes only five seconds.
: 생활 문제도 같아요. 처음 길이가 20센티미터인 양초가 10분에 2센티미터씩 탄다면 1분에는 0.2센티미터예요. 기울기는 1분마다의 변화이니 빼기 0.2, 처음 길이 20이 b입니다. // Real life works the same way. A 20 centimetre candle that burns 2 centimetres every 10 minutes loses 0.2 each minute. Slope is the change per minute, so it is negative 0.2, and the starting length, 20, is b.
: 순서는 언제나 기울기 먼저, 그다음 한 점을 넣어 b. 이것만 기억하세요. // The order is always the same: slope first, then put in a point to find b.
# 특별한 직선
: 엘리베이터는 위아래로만 움직이고, 복도는 옆으로만 뻗어 있죠. 좌표평면에도 이렇게 똑바로 선 직선과 똑바로 누운 직선이 있어요. // An elevator moves only up and down, and a hallway runs only sideways. The plane also has lines that stand straight up and lines that lie flat.
$ x = 3:  (3, 0), (3, 1), (3, 2), (3, −5) :: x는 3이라는 식을 볼게요. y에 대한 말이 없으니 y는 무엇이든 괜찮아요. 점을 찍어 보면 모두 옆으로 3인 곳에 세로로 늘어섭니다. // Look at x equals three. It says nothing about y, so y can be anything. Plot the points and they all stack up vertically at three across.
: 그러니까 x는 3은 세로로 선 직선이에요. x축에 있는 글자라고 가로로 눕히면 틀립니다. 직접 점을 두세 개 찍어 보면 헷갈리지 않아요. // So x equals three is a vertical line. Do not lay it flat just because it says x. Plot two or three points and you will never mix it up.
$ y = −2:  (0, −2), (1, −2), (5, −2) :: 반대로 y는 빼기 2는 높이가 늘 빼기 2예요. x가 무엇이든 높이가 같으니 가로로 누운 직선이죠. // On the other hand, y equals negative two always has height negative two. Whatever x is, the height stays, so the line is flat.
? 점 3 콤마 빼기 2를 지나고 x축에 평행한 직선의 식은 무엇일까요? // What is the equation of the line through three comma negative two that is parallel to the x-axis?
$ y = −2 :: x축에 평행하면 누운 직선, 높이가 일정하다는 뜻이에요. 이 점의 높이는 빼기 2니까 y는 빼기 2입니다. // Parallel to the x-axis means flat, with constant height. This point has height negative two, so y equals negative two.
: 누운 직선은 올라가지도 내려가지도 않으니 기울기가 0이에요. 선 직선은 옆으로 간 것이 0이라 나눌 수가 없어서 기울기를 말할 수 없습니다. 그리고 한 x에 y가 무수히 많으니 함수도 아니에요. // A flat line neither rises nor falls, so its slope is zero. A vertical line goes zero across, and we cannot divide by zero, so it has no slope. One x has countless y's, so it is not a function either.
$ x + y = 5,  x − y = 1  →  (3, 2) :: 마지막으로 직선과 연립방정식의 만남이에요. 두 일차방정식을 각각 직선으로 그리면, 두 직선이 만나는 점이 두 식을 모두 만족하는 점이죠. // Finally, lines meet systems of equations. Draw each equation as a line, and the point where they cross satisfies both.
: 그래서 교점의 좌표를 구하라고 하면 그림을 정밀하게 그리지 않아도 돼요. 연립방정식을 풀면 그 답이 바로 교점입니다. // So if you are asked where two lines meet, there is no need for a perfect drawing. Solve the system, and its solution is the point.
: 정리할게요. x는 얼마는 세로, y는 얼마는 가로. 그리고 두 직선의 교점은 연립방정식의 해. // To sum up: x equals a number is vertical, y equals a number is horizontal, and the crossing point is the solution of the system.`;
})(typeof window !== 'undefined' ? window : globalThis);
