/* 고1 핵심 정리 음성 설명 대본 */
(function (G) {
  const W = G.MS.talkText = G.MS.talkText || {};
  W.h1u1 = `
# 다항식의 덧셈과 곱셈
: 서랍을 정리할 때 양말은 양말끼리, 셔츠는 셔츠끼리 모으죠. 다항식도 차수가 높은 것부터 줄을 세우면 같은 것끼리 모으기 쉬워요. // Tidying drawers, you put socks with socks and shirts with shirts. Order a polynomial from the highest power down, and like terms are easy to match.
$ (x + 2)^3 = (x + 2)(x + 2)^2 :: 오늘의 주인공은 세제곱이에요. 외우기 전에 한 번 직접 곱해 봅시다. 하나를 떼어 놓고 제곱부터 풀어요. // Today's star is the cube. Before memorizing, multiply it once. Set one factor aside and square the rest.
$ (a + b)(a^2 + 2ab + b^2) :: 문자로 해 볼게요. a를 세 항에 곱하고, b를 세 항에 곱합니다. // With letters: multiply a by all three terms, then b by all three.
$ a^3 + 2a^2 b + ab^2   +   a^2 b + 2ab^2 + b^3 :: a가 만든 것과 b가 만든 것을 늘어놓았어요. a 제곱 b는 두 개와 한 개, 합쳐서 세 개. a b 제곱도 세 개가 됩니다. // Here is what a made and what b made. Two a squared b plus one more is three; likewise three a b squared.
$ (a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3 :: 그래서 계수가 1, 3, 3, 1이에요. 3은 하늘에서 떨어진 수가 아니라 세 괄호 중 어디에서 b를 고를지, 그 방법이 세 가지라는 뜻입니다. // So the coefficients are one, three, three, one. The three counts the ways to choose which bracket gives the b.
$ (x + 2)^3 = x^3 + 6x^2 + 12x + 8 :: b에 2를 넣어 봐요. 3 곱하기 2는 6, 3 곱하기 4는 12, 2의 세제곱은 8. // Put in two for b: three times two is six, three times four is twelve, and two cubed is eight.
? a 더하기 b의 세제곱은 a 세제곱 더하기 b 세제곱일까요? // Is the cube of a plus b just a cubed plus b cubed?
$ (1 + 1)^3 = 8,   1 + 1 = 2 :: 1과 1을 넣으면 8과 2. 전혀 다르죠. 가운데 두 항을 빠뜨리면 안 됩니다. // Try one and one: eight against two. The middle terms cannot be dropped.
$ a^3 + b^3 = (a + b)^3 − 3ab(a + b) :: 이 식을 거꾸로 쓰면, 두 수의 합과 곱만 알아도 세제곱의 합을 구할 수 있어요. // Turned around, it gives the sum of cubes from only the sum and product.
$ a + b = 3,  ab = 1   →   27 − 9 = 18 :: 합이 3, 곱이 1이면 27에서 9를 빼서 18. a와 b를 몰라도 답이 나옵니다. // With sum three and product one, twenty-seven minus nine is eighteen, without ever finding a or b.
: 세제곱의 계수는 1, 3, 3, 1. 합과 곱만 있으면 나머지는 따라온다. // The cube goes one, three, three, one, and sum and product give the rest.
# 다항식의 나눗셈
: 17을 5로 나누면 몫이 3이고 나머지가 2죠. 다항식도 초등학교 때 하던 세로 나눗셈과 똑같이 나눌 수 있어요. // Seventeen divided by five is three, remainder two. Polynomials can be divided with the same long division you learned as a child.
$ 17 = 5 × 3 + 2 :: 나누어지는 수는 나누는 수 곱하기 몫 더하기 나머지. 이 모양이 전부입니다. // The number equals divisor times quotient plus remainder. That is the whole pattern.
$ x^2 + 5x + 8   ÷   (x + 2) :: x 제곱을 만들려면 x 더하기 2에 무엇을 곱해야 할까요? 맨 앞만 보면 됩니다. x예요. // What times x plus two gives x squared? Look only at the leading terms: x.
$ x(x + 2) = x^2 + 2x   →   3x + 8 :: 곱해서 빼면 3x 더하기 8이 남아요. 뺄 때 두 항을 모두 빼는 것을 잊지 마세요. // Multiply and subtract: three x plus eight remains. Remember to subtract both terms.
$ 3(x + 2) = 3x + 6   →   2 :: 이번에는 3을 곱하고 빼요. 2가 남습니다. // Now use three, subtract, and two is left.
? 2를 더 나눌 수 있을까요? // Can we keep dividing the two?
: 없어요. 나머지의 차수가 나누는 식보다 낮아지면 멈춥니다. 수에서 나머지가 나누는 수보다 작아야 하는 것과 같아요. // No. Stop once the remainder has a lower degree than the divisor, just as a numerical remainder must be smaller than the divisor.
$ x^2 + 5x + 8 = (x + 2)(x + 3) + 2 :: 몫은 x 더하기 3, 나머지는 2. 전개해서 처음 식이 나오면 맞은 거예요. // The quotient is x plus three and the remainder is two. Expand to check.
$ x^3 + 0x^2 − 2x + 1 :: 중간에 빠진 차수가 있으면 0을 써서 자리를 비워 두세요. 자리가 밀리는 실수를 막아 줍니다. // If a power is missing, write a zero to hold its place, so columns do not slip.
$ ax + b :: 이차식으로 나눈 나머지는 일차 이하니까 ax 더하기 b로 놓아요. 상수라고 정해 버리면 안 됩니다. // Dividing by a quadratic, the remainder has degree at most one, so write a x plus b. Do not assume it is a constant.
: 나누어지는 식은 나누는 식 곱하기 몫 더하기 나머지, 그리고 나머지의 차수는 더 낮다. // Dividend equals divisor times quotient plus remainder, and the remainder has the lower degree.
# 항등식과 미정계수
: 어떤 x를 넣어도 언제나 참인 등식이 항등식이에요. 이름표만 다를 뿐 양쪽이 사실은 같은 식이라는 뜻이죠. // An identity is true for every x. The two sides are really the same expression wearing different labels.
$ 3x + 5 = a(x + 1) + b :: 이것이 항등식일 때 a와 b를 찾아볼까요? 방법이 두 가지 있습니다. // If this is an identity, what are a and b? There are two ways.
$ 3x + 5 = ax + (a + b) :: 첫째는 계수 비교. 오른쪽을 풀어서 정리하면, x의 계수는 a, 상수항은 a 더하기 b예요. // First, compare coefficients. Expanded, the right side has x coefficient a and constant a plus b.
$ a = 3,   a + b = 5   →   b = 2 :: 양쪽이 같은 식이니 a는 3, 3 더하기 b가 5니까 b는 2입니다. // The sides must match, so a is three, and three plus b is five, so b is two.
$ x = −1:   2 = b :: 둘째는 수 대입. 어떤 x를 넣어도 참이니, 괄호가 0이 되는 빼기 1을 골라요. 그러면 a가 사라져 b가 바로 2예요. // Second, substitute. Any x works, so choose negative one, which makes the bracket zero. A disappears and b is two at once.
? 왜 하필 빼기 1을 넣었을까요? // Why negative one of all numbers?
: 모르는 것이 여러 개일 때 하나를 사라지게 하면 쉬워지니까요. 괄호를 0으로 만드는 수가 가장 좋은 수입니다. // Because making an unknown vanish simplifies things. The best number is one that makes a bracket zero.
$ x = 0:   5 = a + 2   →   a = 3 :: 다음은 0을 넣어 계산하기 쉽게. a는 3이에요. 두 방법의 답이 같죠. // Next use zero for easy sums. A is three. Both ways agree.
$ (k + 1)x + (2 − k)y − 3 = 0   →   k(x − y) + (x + 2y − 3) = 0 :: "k의 값에 관계없이"라는 말이 나오면 k에 대한 항등식이에요. k로 묶고, 묶인 것과 나머지를 모두 0으로 놓습니다. // The words "for every value of k" mean an identity in k. Group by k and set both parts equal to zero.
: 전개가 간단하면 계수 비교, 괄호로 묶여 있으면 수 대입이 편해요. // Compare coefficients if expanding is easy; substitute if the brackets are already factored.
: 모든 x에서 참이면 계수가 같고, 아무 x나 넣어도 된다. // True for all x means equal coefficients, and you may put in any x you like.
# 나머지정리와 인수정리
: 긴 나눗셈을 하지 않고 나머지만 알 수 있다면 얼마나 좋을까요? 수 하나만 넣으면 됩니다. // Wouldn't it be nice to get the remainder without long division? Just put in one number.
$ f(x) = (x − a)Q(x) + R :: x 빼기 a로 나누면 이렇게 써요. 일차식으로 나누니 나머지는 상수 R입니다. // Dividing by x minus a looks like this. The divisor is linear, so the remainder is a constant R.
$ f(a) = 0 × Q(a) + R = R :: x에 a를 넣으면 앞이 0이 되어 몫이 통째로 사라져요. 남는 것은 나머지뿐. 이것이 나머지정리입니다. // Put in a, and the first part becomes zero. The whole quotient disappears and only the remainder is left. That is the remainder theorem.
$ f(x) = x^3 − 2x + 4,   f(2) = 8 − 4 + 4 = 8 :: x 빼기 2로 나눈 나머지는 2를 넣어서 8이에요. // For division by x minus two, put in two: the remainder is eight.
? x 더하기 3으로 나눈다면 무엇을 넣어야 할까요? // What do we put in when dividing by x plus three?
$ x + 3 = 0   →   x = −3 :: 3이 아니라 빼기 3이에요. 나누는 식을 0으로 만드는 수를 넣는 거니까요. // Negative three, not three. We use the number that makes the divisor zero.
$ 2x − 1 = 0   →   x = {1|2} :: 2x 빼기 1이면 2분의 1입니다. // For two x minus one, it is one half.
$ f(a) = 0   ↔   f(x) = (x − a)Q(x) :: 나머지가 0이면 나누어떨어진다는 뜻이니 x 빼기 a가 인수예요. 이것이 인수정리입니다. // A zero remainder means it divides evenly, so x minus a is a factor. That is the factor theorem.
$ f(1) = 3,  f(2) = 5;   ax + b   →   a + b = 3,  2a + b = 5   →   2x + 1 :: 이차식으로 나눈 나머지는 ax 더하기 b로 놓고 두 번 넣어요. 1을 넣어 3, 2를 넣어 5면 나머지는 2x 더하기 1입니다. // For a quadratic divisor, let the remainder be a x plus b and substitute twice. Three at one and five at two gives two x plus one.
: 나누는 식을 0으로 만드는 수를 넣으면 나머지, 그 값이 0이면 인수. // Put in what makes the divisor zero to get the remainder; if that is zero, you have a factor.
# 조립제법과 인수분해
: 삼차식은 합과 곱으로 바로 찾기 어려워요. 하지만 인수 하나만 찾으면 이차식으로 줄어들고, 그다음은 우리가 잘하는 일이죠. // Cubics are hard to factor at a glance. But find a single factor and it shrinks to a quadratic, which we can already do.
$ f(x) = x^3 − 6x^2 + 11x − 6 :: 어떤 수를 넣어야 0이 될까요? 아무 수나 넣지 말고 상수항 6의 약수만 넣어 보세요. // Which number makes it zero? Do not guess wildly; try only divisors of the constant, six.
: 인수가 x 빼기 a라면 마지막에 a를 곱해서 상수항이 만들어지니까, a는 상수항을 나누는 수일 수밖에 없어요. // If x minus a is a factor, then a takes part in the product that makes the constant, so it must divide it.
$ f(1) = 1 − 6 + 11 − 6 = 0 :: 1을 넣으니 0! x 빼기 1이 인수입니다. // One gives zero! So x minus one is a factor.
$ 1  −6  11  −6   /   1,  1 − 6 = −5,  −5 + 11 = 6,  6 − 6 = 0 :: 이제 조립제법. 계수만 적고, 첫 수 1을 내려요. 1을 곱해 다음에 더하면 빼기 5, 또 곱해서 더하면 6, 마지막은 0. // Now synthetic division. Write the coefficients and bring down the one. Multiply by one and add: negative five, then six, then zero.
$ x^2 − 5x + 6 :: 앞의 세 수 1, 빼기 5, 6이 몫의 계수, 마지막 0이 나머지예요. 차수는 하나 낮아집니다. // The first three numbers are the quotient's coefficients, and the last is the remainder. The degree drops by one.
$ (x − 1)(x − 2)(x − 3) :: 몫을 다시 인수분해하면 끝. 전개해서 상수항이 빼기 6인지만 봐도 좋은 확인이 됩니다. // Factor the quotient and you are done. A quick check: the constants multiply to negative six.
? x 세제곱 빼기 7x 더하기 6처럼 제곱항이 없으면 어떻게 쓸까요? // What if there is no squared term, as in x cubed minus seven x plus six?
$ 1  0  −7  6 :: 빈자리에 0을 꼭 적어요. 빼먹으면 모든 자리가 밀립니다. // Write a zero in the gap. Leave it out and every column shifts.
$ x^4 − 5x^2 + 4 = (x^2 − 1)(x^2 − 4) :: x 제곱이 통째로 되풀이되면 한 문자로 보고 먼저 묶어요. 그런 다음 제곱의 차로 끝까지 나눕니다. // If x squared repeats as a block, treat it as one letter first. Then finish with differences of squares.
: 상수항의 약수로 0을 찾고, 조립제법으로 차수를 낮추고, 끝까지 나눈다. // Find a zero among the divisors, lower the degree, and keep going to the end.`;
  W.h1u2 = `
# 복소수의 계산
: 옛날 사람들은 빼기 1의 제곱근을 말도 안 된다며 상상의 수라고 불렀어요. 그런데 없어서 불편하니 새로 만들었습니다. 음수도 처음에는 그렇게 만들어졌죠. // People once mocked the square root of negative one as imaginary. But doing without it was awkward, so they created it, just as negative numbers were once created.
$ i^2 = −1 :: i는 제곱하면 빼기 1이 되는 수예요. 이 약속 하나가 전부입니다. // I is the number whose square is negative one. That one rule is all you need.
$ (3 + 2i) + (1 − 5i) = 4 − 3i :: 더할 때는 문자처럼 다뤄요. 실수끼리 4, i끼리 빼기 3i. // To add, treat it like a letter: real parts make four, and the i parts make negative three i.
$ (2 + i)(3 − 2i) = 6 − 4i + 3i − 2i^2 :: 곱할 때도 분배법칙으로 네 번 곱합니다. // To multiply, distribute as usual, four products.
$ = 6 − i + 2 = 8 − i :: 여기서 i 제곱을 빼기 1로 바꿔요. 빼기 2에 빼기 1을 곱하니 더하기 2. 그래서 8 빼기 i입니다. // Replace i squared by negative one. Negative two times negative one is plus two, so eight minus i.
? i를 백 번 곱하면 얼마일까요? // What is i to the hundredth power?
$ i,  −1,  −i,  1,  i,  … :: 하나씩 곱해 보면 i, 빼기 1, 빼기 i, 1, 다시 i. 네 박자로 되풀이돼요. // Step by step: i, negative one, negative i, one, and i again. It repeats every four.
$ i^100 = (i^4)^25 = 1,   i^23 = i^3 = −i :: 100은 4로 나누어떨어지니 1. 23은 4로 나눈 나머지가 3이니 i의 세제곱과 같은 빼기 i예요. // A hundred divides by four, so one. Twenty-three leaves three, so it equals i cubed, negative i.
$ √(−2) × √(−3) = √(2)i × √(3)i = −√(6) :: 음수에 루트가 있으면 먼저 i로 바꾸세요. 바꾸지 않고 안에서 곱하면 루트 6이 나와 부호가 틀립니다. // With roots of negatives, change to i first. Multiplying inside straight away gives root six, with the wrong sign.
: i 제곱은 빼기 1, 나머지는 문자처럼, 거듭제곱은 네 박자. // I squared is negative one, treat the rest as a letter, and powers go in fours.
# 켤레복소수
: 양말처럼 짝을 이루는 두 수가 있어요. a 더하기 bi와 a 빼기 bi. 허수부분의 부호만 다른 이 짝을 켤레라고 합니다. // Some numbers come in pairs like socks: a plus b i and a minus b i. They differ only in the sign of the imaginary part and are called conjugates.
$ (3 + 4i) + (3 − 4i) = 6 :: 짝을 더하면 i가 지워져 실수가 돼요. // Add the pair and the i's cancel. The result is real.
$ (3 + 4i)(3 − 4i) = 9 − 16i^2 = 9 + 16 = 25 :: 곱해도 실수예요. 합과 차의 곱이고, i 제곱이 빼기 1이라 빼기가 더하기로 바뀝니다. // Multiply them and it is real as well. It is sum times difference, and i squared turns the minus into plus.
$ (a + bi)(a − bi) = a^2 + b^2 :: 그래서 언제나 a 제곱 더하기 b 제곱. 9 빼기 16이라고 하면 틀려요. // So it is always a squared plus b squared. Nine minus sixteen would be wrong.
? 이 성질을 어디에 쓸까요? // What is this good for?
$ {5|2 + i} :: 분모에 i가 있는 나눗셈이에요. 루트가 있는 분모를 유리화한 것처럼, 짝을 곱해 i를 없앱니다. // Dividing when there is an i at the bottom. Just as we rationalized roots, multiply by the partner.
$ {5(2 − i)|(2 + i)(2 − i)} = {5(2 − i)|5} = 2 − i :: 위아래에 2 빼기 i를 곱하면 분모는 4 더하기 1, 5. 약분하면 2 빼기 i예요. // Multiply top and bottom by two minus i. The bottom is four plus one, five, and it reduces to two minus i.
$ 3   →   3,     4i   →   −4i :: 실수의 켤레는 자기 자신, 4i의 켤레는 빼기 4i예요. 실수부분의 부호는 절대로 바꾸지 않습니다. // A real number is its own conjugate, and the conjugate of four i is negative four i. Never change the sign of the real part.
$ x^2 − 4x + 5 = 0   →   2 ± i :: 계수가 실수인 이차방정식의 허근도 언제나 켤레로 나와요. 플러스 마이너스가 짝을 만들기 때문이죠. // Complex roots of a quadratic with real coefficients always come as such a pair, because of the plus or minus.
: 더하면 2a, 곱하면 a 제곱 더하기 b 제곱, 분모의 i를 없앨 때 쓴다. // Sum two a, product a squared plus b squared, and use it to clear i from a denominator.
# 판별식
: 방정식을 풀기 전에 근이 어떤 수인지 미리 알려 주는 수가 있어요. 의사가 청진기로 먼저 들어 보듯, 판별식으로 먼저 들어 봅시다. // One number tells you what kind of roots to expect before you solve. Like a doctor with a stethoscope, listen with the discriminant first.
$ x = {−b ± √(D)|2a},   D = b^2 − 4ac :: 근의 공식에서 루트 안에 있는 부분을 D라고 불러요. // D is the part under the root in the quadratic formula.
$ D > 0 :: D가 양수면 서로 다른 실근 두 개. // Positive D: two different real roots.
$ D = 0 :: 0이면 두 근이 겹쳐서 중근. // Zero: the two merge into a double root.
$ D < 0 :: 음수면 이제는 근이 없다고 하지 않아요. 복소수를 배웠으니 서로 다른 허근 두 개라고 합니다. // Negative: we no longer say "no roots". With complex numbers, there are two different imaginary roots.
$ x^2 − 3x + 5 = 0:   9 − 20 = −11 < 0 :: 이 방정식은 9 빼기 20, 빼기 11. 그러니 허근 두 개예요. // Here nine minus twenty is negative eleven, so two imaginary roots.
? 실근을 가질 조건은 D가 0보다 큰 것일까요? // Is the condition for real roots D greater than zero?
$ D ≥ 0 :: 0도 포함해야 해요. 중근도 실근이니까요. "서로 다른"이라는 말이 있을 때만 0을 뺍니다. // Zero must be included, since a double root is real. Leave it out only if the question says "different".
$ x^2 − 4x + k = 0:   16 − 4k ≥ 0   →   k ≤ 4 :: 이 방정식이 실근을 가지려면 k는 4 이하예요. // For this one to have real roots, k is at most four.
$ kx^2 + 2x + 1 = 0,   k ≠ 0 :: x 제곱의 계수에 문자가 있으면 조심하세요. 0이면 이차방정식이 아니니 0이 아니라는 조건도 함께 써야 합니다. // If the leading coefficient has a letter, be careful. At zero it is not quadratic, so state that it is not zero.
: 실근은 0 이상, 중근은 0, 허근은 음수. // Real: zero or more. Double: zero. Imaginary: negative.
# 근과 계수의 관계
: 두 사람의 나이를 각각 몰라도 합과 곱만 알 때가 있죠. 이차방정식은 근을 풀지 않아도 합과 곱을 바로 알려 줘요. // Sometimes you know the sum and product of two ages but not the ages. A quadratic tells you both about its roots without solving.
$ (x − α)(x − β) = x^2 − (α + β)x + αβ :: 까닭은 간단해요. 두 근이 알파와 베타면 이렇게 인수분해되고, 펼치면 합과 곱이 계수에 나타나죠. // The reason is simple. With roots alpha and beta it factors like this, and expanding shows the sum and product as coefficients.
$ x^2 + {b|a}x + {c|a} = 0 :: 일반적인 방정식은 a로 나누어 앞을 1로 만든 다음 비교합니다. // For a general one, divide by a first, then compare.
$ α + β = −{b|a},   αβ = {c|a} :: 합은 빼기 a분의 b, 곱은 a분의 c. 합에만 빼기가 붙어요. // The sum is negative b over a, and the product is c over a. Only the sum gets the minus.
$ 2x^2 − 6x + 3 = 0:   3,  {3|2} :: 합은 빼기 2분의 빼기 6이니 3, 곱은 2분의 3이에요. // Here the sum is three and the product is three halves.
? 근의 제곱의 합, 알파 제곱 더하기 베타 제곱은 어떻게 구할까요? // How do we get alpha squared plus beta squared?
$ (α + β)^2 − 2αβ = 9 − 3 = 6 :: 합의 제곱에서 곱의 두 배를 빼요. 9 빼기 3은 6. 지저분한 근을 구할 필요가 없습니다. // Square the sum and take away twice the product: six. No need for messy roots.
$ {1|α} + {1|β} = {α + β|αβ} = 3 ÷ {3|2} = 2 :: 역수의 합도 통분하면 합 나누기 곱, 2가 돼요. // The sum of reciprocals, over a common denominator, is sum over product: two.
$ 2, 5   →   x^2 − 7x + 10 = 0 :: 거꾸로 두 근이 2와 5인 방정식은, 합 7에 빼기를 붙이고 곱 10을 써서 만듭니다. 여기서 부호를 자주 틀려요. // Backwards, for roots two and five: minus the sum, seven, and plus the product, ten. Signs often go wrong here.
: 합은 빼기 a분의 b, 곱은 a분의 c, 식을 만들 때도 합에 빼기. // Sum: negative b over a. Product: c over a. Building an equation, the sum takes the minus.
# 이차함수와 방정식
: 방정식을 푸는 것과 그래프가 만나는 곳을 찾는 것은 사실 같은 일이에요. 하나는 글로 쓴 이야기, 하나는 그림으로 그린 이야기죠. // Solving an equation and finding where graphs meet are the same task: one told in symbols, the other in pictures.
$ x^2 − 1 = 0   →   x = ±1 :: 포물선 x 제곱 빼기 1이 x축과 만나는 곳에서는 높이가 0이죠. 그러니 방정식의 근 1과 빼기 1이 바로 만나는 점의 x좌표예요. // Where the parabola meets the x-axis its height is zero. So the roots, one and negative one, are the crossing points.
$ x^2 − 1 = x + 1 :: 직선과 만나는 곳은 어떨까요? 만나는 점에서는 두 높이가 같으니 두 식을 같다고 놓아요. // What about a line? Where they meet, the heights are equal, so set the two formulas equal.
$ x^2 − x − 2 = 0   →   (x − 2)(x + 1) = 0 :: 한쪽으로 모아 풀면 2와 빼기 1. // Gather to one side and solve: two and negative one.
$ (2, 3),   (−1, 0) :: 교점을 물었으면 y좌표도 구해야 해요. 직선에 넣으면 쉽게 나옵니다. // If asked for the points, find y too. The line is easier to use.
? 포물선과 직선이 접할 때는 근이 몇 개일까요? // When a line touches the parabola, how many roots are there?
$ D = 0 :: 만나는 점이 하나로 합쳐졌으니 중근, 판별식이 0이에요. 양수면 두 점, 음수면 만나지 않습니다. // The two points merge, so a double root and a zero discriminant. Positive means two points; negative means none.
$ x^2 = 2x + k   →   x^2 − 2x − k = 0,   4 + 4k = 0   →   k = −1 :: 포물선과 직선이 접하는 k를 구해 볼까요? 반드시 두 식을 합친 방정식의 판별식을 써야 해요. k는 빼기 1입니다. // Find k so that they touch. Use the discriminant of the combined equation: k is negative one.
: 포물선만의 판별식을 쓰면 x축과의 관계가 되어 버려요. 무엇과 만나는지를 먼저 보세요. // The parabola's own discriminant only describes the x-axis. First ask what it is meeting.
: 만나는 점은 합친 방정식의 근, 접하면 판별식이 0. // Meeting points are roots of the combined equation; touching means a zero discriminant.
# 이차부등식
: 바닷가의 모래 바닥이 그릇 모양이라고 상상해 봐요. 수면이 x축이라면, 물에 잠긴 곳은 어디고 물 밖으로 나온 곳은 어디일까요? // Imagine a bowl-shaped sea floor, with the water level as the x-axis. Where is it under water, and where is it above?
$ x^2 − x − 6 < 0 :: 0보다 작은 곳, 그러니까 물에 잠긴 곳을 찾는 문제예요. // Less than zero means the part under water.
$ (x − 3)(x + 2) = 0   →   x = −2, 3 :: 먼저 물가를 찾습니다. 방정식으로 풀면 빼기 2와 3이에요. // First find the shoreline: negative two and three.
$ −2 < x < 3 :: 그릇의 가운데가 잠기니 두 근 사이가 답입니다. // The middle of the bowl is under water, so the answer is between the roots.
$ x^2 − x − 6 > 0   →   x < −2  또는  x > 3 || x^2 − x − 6 > 0   →   x < −2  or  x > 3 :: 0보다 크면 물 밖이니 양쪽 바깥이에요. 떨어진 두 곳이라 "또는"으로 잇고, 한 줄로 합쳐 쓰면 안 됩니다. // Greater than zero is above water: the two outer parts. They are separate, so join them with "or", not in one chain.
? 0을 넣어서 확인해 볼까요? // Shall we test with zero?
$ 0 − 0 − 6 = −6 < 0 ✓ :: 0은 두 근 사이에 있고 값은 빼기 6, 정말 음수예요. 헷갈리면 이렇게 수 하나를 넣어 보세요. // Zero is between the roots and gives negative six, truly negative. When unsure, test a number.
$ −x^2 + 4 > 0   →   x^2 − 4 < 0   →   −2 < x < 2 :: x 제곱 앞이 음수면 먼저 빼기 1을 곱해 그릇 모양으로 바꿔요. 이때 부등호도 뒤집습니다. // If x squared has a minus, multiply by negative one to make a bowl, and flip the inequality.
$ (x − 1)^2 > 0   →   x ≠ 1 :: 그릇의 바닥이 물가에 딱 닿는 경우도 있어요. 제곱은 1에서만 0이니 1을 뺀 모든 수가 답입니다. // Sometimes the bowl just touches the surface. The square is zero only at one, so every other number works.
: 앞을 양수로 만들고, 0보다 작으면 사이, 크면 바깥. // Make the leading sign positive; less than zero is between, greater is outside.`;
  W.h1u3 = `
# 합의 법칙과 곱의 법칙
: 점심으로 밥 세 종류나 면 두 종류 중 하나를 먹는다면 몇 가지일까요? 그런데 밥 하나와 음료 하나를 함께 고른다면? 같은 수라도 더할 때와 곱할 때가 달라요. // Choose one lunch from three rice dishes or two noodle dishes: how many ways? And if you take one dish and one drink? Same numbers, but sometimes you add and sometimes you multiply.
$ 3 + 2 = 5 :: 밥 아니면 면, 하나만 고르니 더해서 다섯 가지예요. "또는"은 더하기. // Rice or noodles, just one, so add: five ways. "Or" means add.
$ 3 × 2 = 6 :: 밥 세 종류마다 음료가 두 종류씩 따라오면 곱해서 여섯 가지. "그리고 이어서"는 곱하기입니다. // If each of three dishes comes with two drinks, multiply: six. "And then" means multiply.
: 구별하는 질문은 하나예요. 하나를 고르고 끝났나요, 아니면 아직 더 골라야 하나요? 끝났으면 더하고, 남았으면 곱하세요. // Ask one question: after this choice, am I finished or is there more to choose? Finished, add. More to come, multiply.
$ 30 ÷ 3 = 10,   30 ÷ 5 = 6 :: 1부터 30까지에서 3의 배수 또는 5의 배수를 세어 봐요. 3의 배수는 10개, 5의 배수는 6개. // Count multiples of three or five from one to thirty. Ten multiples of three and six of five.
? 그럼 16개일까요? // So is it sixteen?
$ 10 + 6 − 2 = 14 :: 15와 30은 양쪽에서 두 번 세었어요. 겹친 두 개를 빼서 14개입니다. 더하기 전에 겹치는 것이 있는지 꼭 보세요. // Fifteen and thirty were counted twice. Subtract those two: fourteen. Check for overlap before adding.
$ 72 = 2^3 × 3^2   →   4 × 3 = 12 :: 약수의 개수도 곱의 법칙이에요. 2를 몇 개 쓸지 네 가지, 이어서 3을 몇 개 쓸지 세 가지. // Counting divisors uses multiplication too: four choices for the twos and then three for the threes.
$ A→B→C: 2 × 3 = 6,    A→C: 2     →   6 + 2 = 8 :: 둘을 섞는 문제도 많아요. A에서 B를 거쳐 C로 가는 길은 2 곱하기 3, 바로 가는 길은 2. 두 방법 중 하나니까 더해서 8입니다. // Many problems mix both. Via B there are two times three routes, and two direct ones. Either way, so add: eight.
: 경우를 나누면 더하고, 이어지면 곱하고, 겹치면 뺀다. // Separate cases, add. Steps in a row, multiply. Overlap, subtract.
# 순열
: 달리기 선수 다섯 명 중에서 1등과 2등이 나오는 방법은 몇 가지일까요? 같은 두 사람이라도 누가 1등인지가 중요하죠. 이렇게 순서가 있는 고르기가 순열이에요. // Five runners: how many ways for first and second place? Even with the same two people, who came first matters. Choosing with order is a permutation.
$ 5 × 4 = 20 :: 1등 자리에는 다섯 명, 그다음 2등 자리에는 남은 네 명. 곱해서 20가지입니다. // Five choices for first, then four left for second. Twenty.
$ 5P2 = 5 × 4 :: 이것을 5P2라고 써요. 5부터 시작해서 하나씩 줄이며 두 개를 곱하라는 뜻이죠. // We write it five P two: start at five, go down by one each time, and multiply two numbers.
$ 7P3 = 7 × 6 × 5 = 210 :: 7P3이면 세 개를 곱해요. 7에서 3까지 내려가는 것이 아니라 세 개입니다. // Seven P three multiplies three numbers. Not down to three, but three of them.
? 다섯 명을 모두 한 줄로 세우면 몇 가지일까요? // How many ways to line up all five?
$ 5! = 5 × 4 × 3 × 2 × 1 = 120 :: 끝까지 곱해서 120. 느낌표를 붙여 5 팩토리얼이라고 읽어요. // Multiply all the way down: 120. It is written with an exclamation mark, five factorial.
$ nPr = {n!|(n − r)!} :: 팩토리얼로 쓰면 이렇게 돼요. 전체를 줄 세운 다음 필요 없는 뒷부분을 나누어 지우는 겁니다. // With factorials: line up everyone, then divide away the part you do not need.
$ 0! = 1 :: 0 팩토리얼은 1이에요. 아무도 없는 줄을 세우는 방법은 아무것도 안 하는 한 가지뿐이라고 생각하면 됩니다. // Zero factorial is one. There is exactly one way to arrange nobody: do nothing.
$ 0, 1, 2, 3   →   3 × 3 × 2 = 18 :: 0부터 3까지로 세 자리 수를 만들 때는 백의 자리에 0이 올 수 없어요. 제한이 있는 자리부터 먼저 채우는 것이 요령입니다. // Making three-digit numbers from zero to three, the first digit cannot be zero. Fill the restricted place first.
: 순서가 있으면 순열, n부터 하나씩 줄이며 r개를 곱한다. // If order matters, multiply r numbers going down from n.
# 이웃하거나 이웃하지 않는 배열
: 사진을 찍는데 단짝 두 명은 꼭 붙어 서겠다고 하고, 다툰 두 명은 절대 옆에 서지 않겠대요. 몇 가지로 세울 수 있을까요? // In a photo, two best friends insist on standing together, while two who quarrelled refuse to be neighbours. How many arrangements?
$ [AB], C, D, E   →   4! = 24 :: 단짝 A와 B는 끈으로 묶어서 한 사람처럼 생각해요. 그러면 네 덩어리를 줄 세우는 방법, 24가지. // Tie the friends A and B together as one person. Four blocks can line up in twenty-four ways.
? 여기서 끝일까요? // Is that all?
$ 24 × 2! = 48 :: 묶음 안에서 AB로 설 수도, BA로 설 수도 있죠. 2를 곱해 48가지예요. 이 마지막 곱셈을 정말 많이 잊어버립니다. // Inside the block they can stand as A B or B A. Times two is forty-eight. Many people forget this step.
: 이제 다툰 두 사람. 묶는 것이 아니라 끼워 넣는 방법을 씁니다. // Now the two who quarrelled. This time, use gaps.
$ C, D, E   →   3! = 6 :: 먼저 상관없는 세 명을 세워요. 6가지. // First line up the other three: six ways.
$ ∨ C ∨ D ∨ E ∨   →   4 :: 그 사이사이와 양 끝에 빈자리가 네 곳 생기죠. 양 끝을 빠뜨리지 마세요. // Between them and at the ends there are four gaps. Do not forget the ends.
$ 6 × 4P2 = 6 × 12 = 72 :: 네 곳 중 두 곳에 A와 B를 순서 있게 넣으면 12가지, 곱해서 72입니다. // Put A and B in two of the four gaps, in order: twelve ways. The product is seventy-two.
$ 120 − 48 = 72  ✓ :: 두 명일 때는 전체 120에서 이웃하는 48을 빼도 72. 똑같이 나오니 맞았어요. // With only two people, total 120 minus the 48 together also gives seventy-two. It checks.
: 이웃은 묶고 안의 순서를 곱하고, 안 이웃은 다른 사람부터 세우고 사이에 끼운다. // Together: tie them and multiply the inside order. Apart: seat the others, then use the gaps.
# 조합
: 일곱 명 중에서 청소 당번 두 명을 뽑아요. 나와 친구가 뽑힌 것과 친구와 내가 뽑힌 것은 똑같죠. 순서가 없는 고르기가 조합이에요. // Pick two of seven people for cleaning. You and a friend is the same as a friend and you. Choosing without order is a combination.
$ 7P2 = 7 × 6 = 42 :: 일단 순서를 생각하고 뽑으면 42가지예요. // With order, there are forty-two.
$ AB,  BA :: 그런데 같은 두 명이 AB와 BA로 두 번씩 세어졌어요. // But each pair was counted twice, as A B and B A.
$ 7C2 = {42|2} = 21 :: 그래서 2로 나누어 21가지입니다. // So divide by two: twenty-one.
? 세 명을 뽑을 때도 2로 나눌까요? // For three people, do we still divide by two?
$ 7C3 = {7 × 6 × 5|3!} = {210|6} = 35 :: 아니에요. 세 명은 여섯 가지로 줄을 설 수 있으니 3 팩토리얼, 6으로 나눠요. 35가지입니다. // No. Three people can line up in six ways, so divide by three factorial: thirty-five.
$ nCr = {nPr|r!} :: 이것이 조합의 공식이에요. 순서가 만든 중복을 지우는 나눗셈이죠. // That is the formula: a division that removes repeats caused by order.
$ 10C8 = 10C2 = 45 :: 재미있는 지름길. 열 명 중 여덟 명을 뽑는 것은 빠질 두 명을 고르는 것과 같아요. 그래서 45. // A nice shortcut: choosing eight of ten is the same as choosing the two who stay out. Forty-five.
$ 5C2 × 4C1 = 10 × 4 = 40 :: 남학생 다섯 중 둘과 여학생 넷 중 하나를 이어서 뽑으면 곱합니다. // Two of five boys and then one of four girls: multiply.
: 회장과 부회장처럼 자리가 다르면 순열, 그냥 두 명이면 조합. 자리를 바꾸면 달라지는지 물어보세요. // Different roles, like president and vice president, permutation. Just two people, combination. Ask whether swapping changes anything.
# 적어도
: "적어도 한 명"이라는 말은 한 명, 두 명, 세 명, 모두를 뜻해요. 하나씩 세면 길어지죠. 거꾸로 세면 한 번에 끝납니다. // "At least one" means one, two, three, or all. Counting each takes long. Count backwards and one step is enough.
: 남학생 네 명과 여학생 세 명 중 두 명을 뽑을 때, 여학생이 적어도 한 명인 경우를 세어 볼까요? // From four boys and three girls, choose two. In how many ways is there at least one girl?
$ 7C2 = 21 :: 전체는 일곱 명 중 두 명, 21가지. // In total, two of seven: twenty-one.
? 적어도 한 명이 여학생의 반대는 무엇일까요? // What is the opposite of at least one girl?
$ 4C2 = 6 :: 여학생이 한 명도 없는 것, 그러니까 두 명 모두 남학생. 6가지예요. "모두 여학생"이 반대가 아니라는 점을 조심하세요. // No girls at all, so two boys: six ways. Careful, the opposite is not "all girls".
$ 21 − 6 = 15 :: 전체에서 빼면 15가지입니다. // Subtract from the total: fifteen.
$ 4 × 3 + 3C2 = 12 + 3 = 15  ✓ :: 직접 세어도 한 명인 경우 12, 두 명인 경우 3, 합쳐서 15. 같죠? // Counting directly: twelve with one girl, three with two, fifteen again.
$ 3C1 × 6C1 = 18  ✗ :: 흔한 실수가 있어요. 먼저 여학생 한 명을 고르고 나머지 여섯 명 중 한 명을 고르는 거예요. 그러면 여학생 두 명인 경우를 두 번 세게 됩니다. // A common mistake: pick one girl, then one of the remaining six. Pairs of girls are then counted twice.
: 동전 다섯 개를 던져 적어도 하나가 앞면인 경우도 똑같아요. // It is the same with tossing five coins and getting at least one head.
$ 2^5 − 1 = 31 :: 전체 32가지에서 모두 뒷면인 한 가지를 빼면 31입니다. // Thirty-two in all, minus the single case of all tails, is thirty-one.
: "적어도"가 보이면 전체에서 "하나도 없음"을 뺀다. // When you see "at least one", take "none" away from the total.`;
  W.h1u4 = `
# 행렬의 뜻
: 가게 두 곳의 사과, 배, 귤 재고를 표로 적어 봐요. 가로는 가게, 세로는 과일. 이 표에서 글자를 지우고 수만 남기면 행렬이에요. // List the apples, pears and oranges in two shops as a table: shops across, fruit down. Remove the labels, keep the numbers, and you have a matrix.
$ A = ⟦3,1,4;0,5,2⟧ :: 가로줄을 행, 세로줄을 열이라고 해요. 이 행렬은 행이 두 개, 열이 세 개니까 2 곱하기 3 행렬입니다. // Horizontal lines are rows and vertical lines are columns. This has two rows and three columns: a two by three matrix.
: 순서는 언제나 행이 먼저, 열이 나중이에요. 극장에서 줄을 먼저 찾고 자리를 찾는 것과 같아요. // Rows always come first, columns second, like finding your row in a theatre and then your seat.
$ a₂₁ = 0 :: a 이일은 둘째 행의 첫째 열. 두 번째 줄로 내려가서 첫 번째 칸이니 0이에요. 이십일이라고 읽지 않습니다. // A two one means second row, first column: zero. It is not twenty-one.
? 그럼 a 일이는 얼마일까요? // What is a one two?
$ a₁₂ = 1 :: 첫째 행의 둘째 열, 1입니다. 두 수를 바꾸면 전혀 다른 자리예요. // First row, second column: one. Swap the numbers and you are somewhere else.
$ ⟦x+1,3;2,y⟧ = ⟦5,3;2,7⟧ :: 두 행렬이 같다는 것은 크기가 같고 모든 자리의 수가 하나하나 같다는 뜻이에요. // Two matrices are equal only if they have the same size and match in every position.
$ x = 4,   y = 7 :: 같은 자리끼리 비교하면 x 더하기 1이 5니까 x는 4, y는 7. 행렬 하나의 등식이 방정식 여러 개인 셈이죠. // Compare positions: x is four and y is seven. One matrix equation is really several equations.
$ a_(ij) = i + j   →   ⟦2,3;3,4⟧ :: 성분을 식으로 줄 때도 있어요. 행의 번호와 열의 번호를 더하라고 하면 자리마다 넣어 보면 됩니다. // Sometimes entries come from a rule. If it says add the row and column numbers, just fill in each place.
: 수가 똑같아도 모양이 다르면 다른 행렬이에요. 행 먼저, 열 나중. // Same numbers in a different shape make a different matrix. Rows first, columns second.
# 덧셈, 뺄셈, 실수배
: 월요일 판매표와 화요일 판매표를 합치려면 어떻게 하나요? 같은 칸끼리 더하죠. 사과는 사과끼리, 배는 배끼리. 행렬의 덧셈도 그것뿐이에요. // To combine Monday's and Tuesday's sales tables, add matching cells: apples with apples, pears with pears. That is all matrix addition is.
$ ⟦1,2;3,4⟧ + ⟦5,0;-1,2⟧ = ⟦6,2;2,6⟧ :: 같은 자리끼리 더하면 1과 5는 6, 2와 0은 2, 3과 빼기 1은 2, 4와 2는 6. // Add matching places: six, two, two and six.
? 2 곱하기 3 행렬과 3 곱하기 2 행렬도 더할 수 있을까요? // Can you add a two by three and a three by two?
: 안 돼요. 짝이 없는 칸이 생기니까요. 크기가 꼭 같아야 합니다. // No. Some cells would have no partner. The sizes must be the same.
$ 2⟦1,-3;0,4⟧ = ⟦2,-6;0,8⟧ :: 실수배는 모든 칸에 똑같이 곱해요. 판매량이 모두 두 배가 됐다고 생각하면 되죠. 첫 줄에만 곱하는 실수를 조심하세요. // A scalar multiplies every cell, as if all sales doubled. Do not multiply only the first row.
$ 3A − 2A = A,   2(A + B) = 2A + 2B :: 그래서 문자식처럼 계산할 수 있어요. 먼저 식을 간단히 하고, 마지막에 수를 넣는 것이 편합니다. // So you can calculate as with letters. Simplify first and put in the numbers last.
$ A + 2X = B   →   X = {1|2}(B − A) :: 행렬 X를 구하는 방정식도 똑같이 풀어요. 옮기고 2로 나누면 됩니다. // Equations for a matrix X are solved the same way: move, then halve.
$ A = ⟦1,2;0,3⟧,  B = ⟦5,4;2,1⟧   →   X = {1|2}⟦4,2;2,-2⟧ = ⟦2,1;1,-1⟧ :: 수를 넣어 볼까요. B에서 A를 빼면 4, 2, 2, 빼기 2. 절반씩 하면 2, 1, 1, 빼기 1이에요. // With numbers: B minus A gives four, two, two and negative two. Half of that is two, one, one and negative one.
$ A + X = B,   X = ⟦2,1;1,-1⟧ ✗ :: 풀고 나면 원래 식에 넣어 확인하세요. A에 X의 두 배를 더해야 B가 됩니다. // Check in the original equation: A plus twice X should be B, not A plus X.
: 같은 자리끼리 더하고 빼고, 실수배는 모든 자리에. // Add and subtract matching places, and a scalar multiplies them all.
# 곱셈
: 사과 2개와 배 3개를 샀어요. 사과는 천 원, 배는 2천 원. 전부 얼마인가요? 이 계산이 바로 행렬의 곱셈입니다. // You buy two apples and three pears, at one and two thousand won. The total? That calculation is matrix multiplication.
$ ⟦2,3⟧⟦1;2⟧ = 2 × 1 + 3 × 2 = 8 :: 앞의 가로줄은 개수, 뒤의 세로줄은 값. 짝끼리 곱해서 더하면 8천 원이에요. // The row holds the amounts and the column holds the prices. Multiply partners and add: eight thousand.
: 그래서 행렬의 곱셈은 언제나 앞의 행과 뒤의 열이 만나요. 같은 자리끼리 곱하는 것이 아닙니다. // So it is always a row of the first with a column of the second, not matching positions.
$ ⟦1,2;3,4⟧⟦5,6;7,8⟧ :: 큰 것도 똑같아요. 왼쪽 손가락은 가로로, 오른쪽 손가락은 세로로 움직이며 계산해 봅시다. // Bigger ones work the same. Move your left finger across and your right finger down.
$ 1 × 5 + 2 × 7 = 19,   1 × 6 + 2 × 8 = 22 :: 첫째 행과 첫째 열이 만나 19, 첫째 행과 둘째 열이 만나 22. // First row with first column, nineteen; first row with second column, twenty-two.
$ 3 × 5 + 4 × 7 = 43,   3 × 6 + 4 × 8 = 50 :: 둘째 행으로 내려가서 43과 50이에요. // Down to the second row: forty-three and fifty.
$ = ⟦19,22;43,50⟧ :: 어느 행과 어느 열이 만났는지가 바로 답이 들어갈 자리입니다. // The row and column that met tell you where the answer goes.
? 2 곱하기 3 행렬과 2 곱하기 3 행렬은 곱할 수 있을까요? // Can you multiply a two by three by another two by three?
$ (2 × 3)(3 × 4)   →   2 × 4 :: 안 돼요. 앞의 열의 수와 뒤의 행의 수가 같아야 짝이 맞습니다. 2 곱하기 3과 3 곱하기 4는 가운데 3이 같으니 되고, 결과는 바깥의 2 곱하기 4예요. // No. The first one's columns must match the second one's rows. With two by three and three by four, the inner threes match, and the result is the outer two by four.
: 앞의 행과 뒤의 열. 가운데 수가 같으면 곱하고, 바깥 수가 결과의 크기. // Row by column. Inner numbers match, outer numbers give the size.
# 곱셈의 성질
: 양말을 신고 신발을 신는 것과, 신발을 신고 양말을 신는 것은 다르죠. 행렬의 곱셈도 순서를 바꾸면 결과가 달라질 수 있어요. // Socks then shoes is not the same as shoes then socks. Matrix products can change when you swap the order.
$ A = ⟦0,1;0,0⟧,   B = ⟦1,0;0,0⟧ :: 간단한 두 행렬로 확인해 봅시다. // Let's check with two simple matrices.
$ AB = ⟦0,0;0,0⟧,   BA = ⟦0,1;0,0⟧ :: AB는 모두 0인데 BA는 1이 남아요. 정말 다르죠. // A B is all zeros, but B A has a one left. Truly different.
$ A ≠ O,  B ≠ O,  AB = O :: 놀라운 것이 또 있어요. 둘 다 영행렬이 아닌데 곱은 영행렬입니다. 수에서는 절대 없는 일이죠. // Another surprise: neither is the zero matrix, yet their product is. That never happens with numbers.
? 그럼 AB가 AC와 같으면 B와 C가 같다고 할 수 있을까요? // So if A B equals A C, must B equal C?
: 없어요. 수처럼 A로 나눌 수가 없습니다. 이것이 가장 많이 하는 실수예요. // No. You cannot divide by A as with numbers. This is the most common mistake.
$ (A + B)^2 = A^2 + AB + BA + B^2 :: 곱셈 공식도 조심하세요. AB와 BA가 다르면 2AB로 합칠 수 없어서 네 항을 그대로 둬야 합니다. // Watch special products too. If A B and B A differ, you cannot write two A B, so keep all four terms.
$ (A + E)^2 = A^2 + 2A + E :: 하지만 단위행렬 E와는 순서를 바꿔도 되니 이때는 공식을 쓸 수 있어요. // But the identity E swaps freely with everything, so there the formula works.
$ (AB)C = A(BC),   A(B + C) = AB + AC :: 괄호를 옮기는 결합법칙과 분배법칙은 그대로 됩니다. 순서만 지키면 돼요. // You may move brackets and distribute as usual, as long as the order stays.
: 괄호는 옮겨도 되지만 자리는 바꾸지 않는다. // Move the brackets, but never swap the places.
# 단위행렬과 영행렬
: 수에서 1을 곱하면 그대로고 0을 더하면 그대로죠. 행렬에도 이런 역할을 하는 것이 있어요. // Multiplying by one or adding zero changes nothing. Matrices have their own versions.
$ E = ⟦1,0;0,1⟧ :: 1의 역할은 단위행렬 E. 왼쪽 위에서 오른쪽 아래로 1이 놓이고 나머지는 0이에요. 모두 1인 행렬이 아닙니다. // The role of one is played by the identity E, with ones on the main diagonal and zeros elsewhere. It is not all ones.
$ ⟦1,0;0,1⟧⟦2,5;3,7⟧ = ⟦2,5;3,7⟧ :: 곱해 보면 첫째 행 1, 0은 위쪽만 골라내고, 둘째 행 0, 1은 아래쪽만 골라내니 그대로 나와요. // The row one, zero picks out the top row, and zero, one picks out the bottom, so nothing changes.
$ O = ⟦0,0;0,0⟧ :: 0의 역할은 영행렬 O. 더하면 그대로, 곱하면 모두 0입니다. // The role of zero is the zero matrix O. Adding it changes nothing; multiplying gives all zeros.
$ A = ⟦1,1;0,1⟧   →   A^2 = ⟦1,2;0,1⟧,   A^3 = ⟦1,3;0,1⟧ :: 이제 거듭제곱의 규칙을 찾아봐요. 두 번 곱하면 오른쪽 위가 2, 세 번 곱하면 3이 됩니다. // Now look for a pattern in powers. Twice gives two in the corner; three times gives three.
? 그럼 A의 100제곱은 무엇일까요? // So what is A to the hundredth?
$ A^100 = ⟦1,100;0,1⟧ :: 오른쪽 위만 100이 되겠죠. 백 번 곱할 필요가 없어요. // Only the corner changes, to one hundred. No need to multiply a hundred times.
$ A^2 = ⟦1,1;0,1⟧ ✗ :: 각 칸을 제곱하는 것은 거듭제곱이 아니에요. 반드시 행과 열로 곱해야 합니다. // Squaring each cell is not a matrix power. You must multiply rows by columns.
$ B^2 = −E   →   B^4 = E :: 거듭제곱하다가 E나 빼기 E가 나오면 반가운 신호예요. 네 번마다 처음으로 돌아오니, 큰 지수도 나머지만 보면 됩니다. // If a power gives E or negative E, be glad. Here it returns every four steps, so for large powers just look at the remainder.
: E는 1, O는 0. 거듭제곱은 작은 것부터 해 보고 규칙을 찾는다. // E is one, O is zero, and for powers try small cases and look for the pattern.`;
  W.h1u5 = `
# 거리와 내분점
: 지도 위 두 집 사이의 직선거리는 어떻게 잴까요? 동서로 얼마, 남북으로 얼마 떨어졌는지만 알면 피타고라스 정리가 답해 줍니다. // How do you find the straight distance between two houses on a map? Know how far east and how far north, and the Pythagorean theorem does the rest.
$ (1, 2),  (5, 5):   4,  3 :: 가로로 4, 세로로 3 떨어져 있어요. // Four across and three up.
$ √(4^2 + 3^2) = 5 :: 직각삼각형의 빗변이니 거리는 5. 거리 공식은 피타고라스 정리에 좌표를 넣은 것뿐이에요. // It is the hypotenuse, so five. The distance formula is just that theorem with coordinates.
: 빼는 순서는 상관없어요. 제곱하면 부호가 사라지니까요. // The order of subtraction does not matter, because squaring removes the sign.
$ A(1),  B(6),   2 : 3 :: 이제 선분 AB를 2 대 3으로 나누는 점이에요. 길이 5를 다섯 토막으로 나누면 A에서 두 토막 간 곳, 3입니다. // Now divide A B in the ratio two to three. Cut the length of five into five parts and go two from A: three.
$ {2 × 6 + 3 × 1|2 + 3} = {15|5} = 3 :: 공식은 비를 반대쪽 점에 곱해요. A 쪽 비 2는 B에, B 쪽 비 3은 A에. // The formula multiplies each ratio number by the far point: two goes with B, and three goes with A.
? 왜 반대쪽에 곱할까요? // Why the far point?
: 점이 A에 가까울수록 A의 영향이 커야 하죠. A에서 2, B에서 3 떨어져 있으면 A에 더 가까우니, 큰 수 3이 A에 붙는 거예요. 시소의 균형과 같습니다. // The closer the point is to A, the more A should count. At two from A and three from B, it is nearer A, so the larger three belongs to A, like balancing a seesaw.
$ {x₁ + x₂|2} :: 중점은 1 대 1이니 두 좌표의 평균이에요. // The midpoint is one to one, so simply the average.
$ (1, 2), (6, 12), 2 : 3   →   (3, 6) :: 평면에서는 x와 y를 따로따로 똑같이 하면 됩니다. // On a plane, do x and y separately in the same way.
: 거리는 피타고라스, 내분점은 비를 엇갈려 곱하고 더한 다음 나누기. // Distance by Pythagoras; for division points, cross-multiply, add, and divide.
# 삼각형의 무게중심
: 종이로 만든 삼각형을 손가락 하나 위에 올려 균형을 잡을 수 있을까요? 딱 한 점에서 됩니다. 그 점이 무게중심이에요. // Can you balance a paper triangle on one fingertip? Yes, at exactly one point: the centroid.
: 꼭짓점과 맞은편 변의 중점을 이은 선이 중선이고, 중선 세 개가 만나는 점이 무게중심입니다. // A median joins a corner to the midpoint of the opposite side, and the three medians meet at the centroid.
$ 2 : 1 :: 무게중심은 중선을 꼭짓점 쪽부터 2 대 1로 나눠요. // It divides each median two to one, measured from the corner.
$ M = {x₂ + x₃|2} :: 좌표로 구해 봅시다. B와 C의 중점은 둘을 더해 2로 나눈 것. // Find its coordinates. The midpoint of B and C is their average.
$ {2 × M + 1 × x₁|3} = {x₁ + x₂ + x₃|3} :: A와 그 중점을 2 대 1로 나누면, 2가 약분되면서 세 좌표의 합을 3으로 나눈 것이 남아요. // Divide from A to that midpoint two to one. The twos cancel, leaving the sum of three coordinates over three.
$ (0, 0), (6, 0), (3, 9)   →   (3, 3) :: x는 0, 6, 3의 평균 3, y는 0, 0, 9의 평균 3. 세 점의 평균이라 외우기 쉽죠. // X averages zero, six and three; y averages zero, zero and nine. Three comma three.
? 세 점 중 하나를 모를 때도 구할 수 있을까요? // Can you find a missing corner?
$ {1 + 4 + x|3} = 2   →   x = 1 :: 네. 무게중심의 x가 2라면 세 수의 합은 6이어야 해요. 그러니 x는 1입니다. // Yes. If the centroid's x is two, the three must total six, so x is one.
: 많이 하는 실수는 3 대신 2로 나누는 거예요. 점이 세 개니까 3으로 나눕니다. // A common slip is to divide by two. There are three points, so divide by three.
: 각 변의 중점을 이어 만든 삼각형도 무게중심이 똑같아요. 평균의 평균은 변하지 않기 때문이죠. // The triangle made from the midpoints of the sides has the same centroid, because averaging again changes nothing.
: 무게중심은 세 꼭짓점의 평균. // The centroid is the average of the three corners.
# 직선의 방정식
: 비탈길을 설명하려면 어디에서 시작하는지와 얼마나 가파른지만 말하면 돼요. 직선도 한 점과 기울기만 있으면 하나로 정해집니다. // To describe a slope, say where it starts and how steep it is. A line is fixed by one point and its slope.
$ {y − y₁|x − x₁} = m   →   y − y₁ = m(x − x₁) :: 직선 위에서는 어느 두 점으로 재도 기울기가 같죠. 그 말을 식으로 쓰고 분모를 곱하면 공식이 됩니다. // Between any two points on a line, the slope is the same. Write that down, clear the fraction, and you have the formula.
$ (2, 3),  m = 4:   y − 3 = 4(x − 2)   →   y = 4x − 5 :: 점과 기울기를 넣고 정리하면 y는 4x 빼기 5. 2를 넣어 3이 나오면 맞았어요. // Substitute and tidy: y equals four x minus five. Check that two gives three.
$ (1, 2), (3, 8):   m = {8 − 2|3 − 1} = 3 :: 두 점을 알려 주면 기울기를 먼저 구하고 똑같이 하면 됩니다. // Given two points, find the slope first and do the same.
$ ∥:   m = m′ :: 평행한 두 직선은 가파른 정도가 같으니 기울기가 같아요. 단, y절편까지 같으면 겹친 직선입니다. // Parallel lines are equally steep, so equal slopes. If the intercepts match too, they are the same line.
? 수직인 두 직선의 기울기는 어떤 사이일까요? // How are the slopes of perpendicular lines related?
$ {2|1}   →   −{1|2} :: 오른쪽 1에 위로 2인 직선을 90도 돌리면, 왼쪽 2에 위로 1이 돼요. 뒤집히고 부호도 바뀌었죠. // Turn a line that goes right one, up two by 90 degrees and it goes left two, up one. It is flipped and the sign has changed.
$ 2 × (−{1|2}) = −1 :: 그래서 두 기울기를 곱하면 빼기 1이에요. 부호만 바꾸거나 뒤집기만 하면 안 됩니다. // So their product is negative one. Changing only the sign, or only flipping, is not enough.
$ x = 3 :: 세로로 선 직선은 기울기를 정할 수 없어서 x는 3처럼 따로 씁니다. // A vertical line has no slope, so write it as x equals three.
: 한 점과 기울기면 충분. 평행은 같고, 수직은 곱해서 빼기 1. // A point and a slope are enough. Parallel, equal; perpendicular, product negative one.
# 점과 직선 사이의 거리
: 집에서 큰길까지 거리는 비스듬한 길이 아니라 똑바로 가는 가장 짧은 길이에요. 수선의 길이죠. 그런데 매번 수선의 발을 구하려면 힘듭니다. // The distance from your house to the road is the straight shortest way: the perpendicular. But finding its foot each time is hard work.
$ d = {∣ax₁ + by₁ + c∣|√(a^2 + b^2)} :: 그래서 이 공식을 써요. 점을 식에 넣은 값의 크기를, 계수로 만든 길이로 나눕니다. // So we use this formula: the size of the value at the point, divided by the length made from the coefficients.
: 까닭을 짧게 볼까요? a 콤마 b는 직선에 수직인 방향이에요. 그 방향으로 걸어가면 식의 값이 1미터에 루트 a 제곱 더하기 b 제곱씩 변합니다. // Why? The direction a comma b is perpendicular to the line. Walking that way, the value changes by the root of a squared plus b squared for each unit.
: 직선 위에서는 값이 0이니, 지금의 값을 1미터에 변하는 양으로 나누면 몇 미터인지 나오죠. // On the line the value is zero, so dividing the present value by the change per unit gives the distance.
$ (0, 0),  3x + 4y − 10 = 0:   {∣−10∣|√(9 + 16)} = {10|5} = 2 :: 원점에서 이 직선까지는 10 나누기 5, 2예요. // From the origin to this line: ten over five, two.
? 직선이 y는 2x 더하기 5처럼 되어 있으면 어떻게 할까요? // What if the line is written as y equals two x plus five?
$ 2x − y + 5 = 0 :: 먼저 한쪽을 0으로 만들어요. 이걸 하지 않고 넣으면 부호가 엉망이 됩니다. // First make one side zero. Skip this and the signs go wrong.
$ (1, 2):   {∣2 − 2 + 5∣|√(5)} = {5|√(5)} = √(5) :: 1 콤마 2를 넣으면 루트 5분의 5, 유리화해서 루트 5입니다. // Putting in one comma two gives five over root five, which is root five.
$ 3x + 4y − 10 = 0,   3x + 4y + 5 = 0:   {15|5} = 3 :: 평행한 두 직선 사이의 거리는 한 직선 위의 점을 아무거나 골라 재면 돼요. 상수항의 차 15를 5로 나눠 3이에요. // For parallel lines, measure from any point on one. The constants differ by fifteen, over five is three.
: 거리니까 절댓값을 잊지 마세요. 음수 거리는 없습니다. // It is a distance, so remember the absolute value. No negative distances.
: 한쪽을 0으로, 점을 넣어 절댓값, 계수의 길이로 나누기. // One side zero, substitute, absolute value, divide by the length of the coefficients.
# 원과 직선
: 컴퍼스로 원을 그릴 때 바늘과 연필 사이의 거리는 늘 같죠. 이 문장을 식으로 옮기면 원의 방정식이에요. // When you draw a circle, the gap between needle and pencil never changes. Turn that sentence into algebra and you have the equation of a circle.
$ √((x − a)^2 + (y − b)^2) = r :: 중심 a 콤마 b에서 점까지의 거리가 r. // The distance from the centre a comma b is r.
$ (x − a)^2 + (y − b)^2 = r^2 :: 양쪽을 제곱하면 완성이에요. 오른쪽은 반지름이 아니라 반지름의 제곱입니다. // Square both sides. The right side is the radius squared, not the radius.
$ (2, −1),  3   →   (x − 2)^2 + (y + 1)^2 = 9 :: 중심이 2 콤마 빼기 1이면 y 쪽은 빼기의 빼기라 더하기 1이 돼요. // With centre two comma negative one, the y part becomes plus one.
$ x^2 + y^2 − 6x + 4y − 3 = 0   →   (x − 3)^2 + (y + 2)^2 = 16 :: 풀어져 있으면 x끼리, y끼리 완전제곱식을 만들어요. 9와 4를 양쪽에 더해 16, 반지름은 4입니다. // If it is expanded, complete the square for x and for y. Adding nine and four gives sixteen, so the radius is four.
? 직선이 원과 만나는지 쉽게 알 수 있을까요? // Is there an easy way to see whether a line meets the circle?
$ d < r,   d = r,   d > r :: 중심에서 직선까지의 거리 d를 반지름과 비교해요. 작으면 두 점에서 만나고, 같으면 접하고, 크면 만나지 않습니다. // Compare the distance d from the centre with the radius. Smaller, two points; equal, tangent; larger, none.
$ x^2 + y^2 = 4,   y = x + k:   {∣k∣|√(2)} = 2   →   k = ±2√(2) :: 접하는 k를 구해 볼까요? 거리를 2로 놓으면 k는 플러스 마이너스 2루트 2. 위와 아래에서 한 번씩 접하니 두 개예요. // For tangency, set the distance to two: k is plus or minus two root two, one from above and one from below.
$ 2√(r^2 − d^2) :: 두 점에서 만날 때 잘린 현의 길이는 직각삼각형으로 구해요. 절반을 구해서 두 배 하면 됩니다. // For the chord, use the right triangle: find half and double it.
: 연립해서 판별식을 써도 되지만, 거리로 비교하는 편이 훨씬 빨라요. // You could combine and use the discriminant, but comparing distances is much quicker.
: 원은 중심과 반지름, 직선과의 관계는 d와 r의 비교. // A circle is its centre and radius; with a line, compare d and r.
# 도형의 이동
: 점을 오른쪽으로 3 옮기면 x에 3을 더해요. 그런데 도형의 식에서는 x에서 3을 뺍니다. 왜 반대일까요? // Move a point right by three and you add three to x. But in an equation you subtract three. Why the opposite?
$ (1, 2)   →   (1 + 3, 2 − 1) = (4, 1) :: 점은 말 그대로 더하면 됩니다. // For a point, just add.
$ x′ = x + 3   →   x = x′ − 3 :: 식은 원래 자리의 점이 만족하는 조건이에요. 옮긴 뒤의 점에서 원래 자리로 돌아가려면 3을 빼야 하죠. 그래서 x 대신 x 빼기 3을 넣습니다. // An equation is a condition on the original points. To go from the new point back to the old, subtract three. So replace x by x minus three.
$ x^2 + y^2 = 4   →   (x − 3)^2 + (y + 1)^2 = 4 :: 원을 오른쪽 3, 아래 1로 옮기면 중심이 3 콤마 빼기 1. 식과 딱 맞죠? // Move the circle right three and down one: the centre is three comma negative one, just as the equation says.
: 옮겨도 크기는 변하지 않으니 반지름은 그대로 2예요. // Sliding does not change its size, so the radius is still two.
? 직선 y는 x에 대해 뒤집으면 점 3 콤마 5는 어디로 갈까요? // Reflected in the line y equals x, where does three comma five go?
$ (3, 5)   →   (5, 3) :: x와 y가 자리를 바꿔 5 콤마 3이에요. 식에서도 x와 y를 바꾸면 됩니다. // X and y trade places: five comma three. In an equation, swap x and y as well.
$ (x, y) → (x, −y),  (−x, y),  (−x, −y) :: x축 대칭은 y의 부호, y축 대칭은 x의 부호, 원점 대칭은 둘 다 바꿔요. // The x-axis flips the sign of y, the y-axis flips x, and the origin flips both.
$ y = 2x + 1   →   −y = 2x + 1   →   y = −2x − 1 :: 식을 x축에 대해 뒤집을 때는 y 자리에 빼기 y를 넣고 정리합니다. // To reflect an equation in the x-axis, put negative y for y and tidy up.
: 옮기기와 뒤집기를 함께 할 때는 순서대로 하나씩 하세요. 순서가 바뀌면 결과가 달라질 수 있어요. // When sliding and reflecting together, go one at a time in order. Changing the order can change the result.
: 점은 더하고, 식은 뺀다. 대칭은 부호나 자리를 바꾼다. // Add for points, subtract in equations, and reflect by changing signs or places.`;
  W.h1u6 = `
# 집합과 원소
: "키가 큰 학생"을 모아 보라고 하면 사람마다 다르게 모을 거예요. 하지만 "키가 170센티미터 이상인 학생"은 누가 해도 같죠. 이렇게 기준이 분명해야 집합입니다. // Ask people to gather the tall students and everyone gathers differently. Students 170 centimetres or taller is clear to all. A set needs a clear rule.
$ A = {2, 3, 5, 7} :: 10보다 작은 소수의 모임은 기준이 분명하니 집합이에요. 원소는 2, 3, 5, 7입니다. // The primes below ten form a set: two, three, five and seven.
: 순서는 상관없고, 같은 것을 두 번 쓰지 않아요. // Order does not matter, and nothing is listed twice.
$ 3 ∈ A,   4 ∉ A :: 3은 A에 속한다, 4는 속하지 않는다. 원소와 집합 사이에는 이 기호를 씁니다. // Three belongs to A; four does not. This symbol links an element with a set.
$ B ⊂ A :: 2와 3만 모은 집합 B는 A 안에 통째로 들어 있어요. 이럴 때 부분집합이라고 하고, 집합과 집합 사이의 기호를 씁니다. // The set B with only two and three lies entirely inside A. It is a subset, and this symbol links a set with a set.
? 원소가 하나도 없는 모임도 집합일까요? // Is a collection with no elements a set?
$ ∅ :: 네, 공집합이에요. 빈 상자도 상자니까요. 공집합은 모든 집합의 부분집합입니다. // Yes, the empty set. An empty box is still a box. It is a subset of every set.
$ n(∅) = 0,   n({0}) = 1 :: 0만 들어 있는 집합은 공집합이 아니에요. 0이라는 물건이 하나 들어 있으니까요. // A set containing only zero is not empty. It holds one thing: zero.
$ A ⊂ B,  B ⊂ A   →   A = B :: 두 집합이 같다는 것을 보이려면 서로 상대 안에 들어 있음을 보이면 됩니다. // To show that two sets are equal, show that each lies inside the other.
: 원소는 속한다, 집합은 포함된다. 두 기호를 섞어 쓰지 않는 것이 첫걸음이에요. // Elements belong, sets are contained. Keeping the two symbols apart is the first step.
# 부분집합의 개수
: 피자 토핑이 네 가지 있어요. 원하는 대로 골라 올리면 몇 가지 피자를 만들 수 있을까요? 아무것도 안 올린 피자도 괜찮아요. // There are four pizza toppings. How many pizzas can you make, choosing freely? A plain one counts too.
: 토핑마다 물어보면 돼요. 올릴까, 말까? 대답은 두 가지씩입니다. // Ask about each topping: on or off? Two answers each time.
$ 2 × 2 × 2 × 2 = 2^4 = 16 :: 네 번 물으니 2를 네 번 곱해서 16가지. 부분집합의 개수도 이것과 똑같아요. // Four questions, so two multiplied four times: sixteen. Subsets work exactly like this.
$ 2^n :: 원소가 n개면 2의 n제곱. n의 제곱이나 2 곱하기 n이 아닙니다. // With n elements, two to the power n. Not n squared, and not two n.
$ 16 − 1 = 15 :: 진부분집합은 자기 자신을 뺀 것이니 하나 적은 15개예요. // Proper subsets leave out the set itself, so one fewer: fifteen.
? 치즈는 반드시 올리고 양파는 절대 안 올린다면 몇 가지일까요? // If cheese must be on and onion must be off, how many are there?
$ 2^(4 − 1 − 1) = 2^2 = 4 :: 이미 정해진 두 가지는 물어볼 필요가 없죠. 남은 두 가지만 물으니 4가지입니다. // Those two are already decided. Ask only about the remaining two: four.
: 그래서 반드시 들어가는 것이든 절대 안 들어가는 것이든, 정해진 원소는 똑같이 지수에서 빼면 돼요. // Whether an element must be in or must be out, it is decided, so subtract it from the exponent.
$ {1, 2} ⊂ X ⊂ {1, 2, 3, 4, 5}   →   2^3 = 8 :: 이렇게 두 집합 사이에 끼인 X의 개수도 같은 문제예요. 1과 2는 꼭 들어가고 나머지 셋만 고르니 8개. // Counting X between two sets is the same problem. One and two are in; choose from the other three: eight.
$ 2^4 − 2^2 = 12 :: "적어도 하나의 홀수를 포함"처럼 나오면 전체에서 홀수가 하나도 없는 것을 빼요. 1에서 4까지라면 16 빼기 4, 12개입니다. // For "at least one odd number", subtract those with none. From one to four, sixteen minus four is twelve.
: 원소마다 넣거나 빼거나 두 가지. 정해진 것은 빼고 센다. // In or out, two choices each. Leave out the ones already decided.
# 집합의 연산
: 축구부와 농구부가 있어요. 둘 중 하나라도 하는 학생, 둘 다 하는 학생, 둘 다 안 하는 학생. 겹친 두 원으로 그리면 한눈에 보입니다. // Think of a soccer club and a basketball club: students in either, in both, in neither. Two overlapping circles show it all.
$ A ∩ B = {3, 4} :: A가 1, 2, 3, 4이고 B가 3, 4, 5면, 둘 다에 있는 3과 4가 교집합이에요. "그리고"입니다. // If A is one to four and B is three to five, the intersection is three and four. It means "and".
$ A ∪ B = {1, 2, 3, 4, 5} :: 하나라도 들어 있으면 합집합. "또는"이에요. 3과 4는 한 번만 씁니다. // The union takes anything in at least one. It means "or". Write three and four just once.
$ n(A ∪ B) = 4 + 3 − 2 = 5 :: 개수는 그냥 더하면 7인데, 겹친 두 명을 두 번 세었으니 한 번 빼서 5예요. // Adding gives seven, but the two in both were counted twice. Subtract them once: five.
$ A − B = {1, 2} :: 차집합은 A에는 있고 B에는 없는 것. A에서 교집합만 덜어 내면 됩니다. // The difference keeps what is in A but not in B.
? 축구부 또는 농구부가 아닌 학생은 어떤 학생일까요? // Who is not in "soccer or basketball"?
$ (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ :: 축구부도 아니고 농구부도 아닌 학생이죠. 부정하면 "또는"이 "그리고"로 바뀌어요. 드모르간의 법칙입니다. // Those not in soccer and not in basketball. Negating turns "or" into "and". That is De Morgan's law.
$ (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ :: 거꾸로 "그리고"를 부정하면 "또는"이 돼요. 둘 다 하는 것이 아니라면 적어도 하나는 안 하는 거니까요. // Negate "and" and you get "or". Not doing both means missing at least one.
$ 30 − (18 + 15 − 8) = 5 :: 30명 중 축구 18명, 농구 15명, 둘 다 8명이면 아무것도 안 하는 학생은 5명이에요. // Of thirty students, eighteen play soccer, fifteen basketball and eight both. Then five play neither.
: 헷갈리면 벤 다이어그램에 가운데 겹친 곳부터 수를 적으세요. // When unsure, draw the circles and fill in the overlap first.
# 명제와 조건
: "이 노래는 좋다"는 사람마다 다르죠. 하지만 "2는 짝수다"는 누가 봐도 참. 참인지 거짓인지 분명히 정할 수 있는 문장이 명제예요. // "This song is good" depends on the person. "Two is even" is true for everyone. A sentence that is clearly true or false is a statement.
$ 3 > 5 :: 이것도 명제예요. 거짓인 명제죠. 거짓이라고 명제가 아닌 것이 아닙니다. // This is a statement too, a false one. Being false does not disqualify it.
$ x > 3 :: 이것은 x에 따라 참도 거짓도 되니 조건이에요. 참이 되게 하는 x를 모두 모은 것이 진리집합입니다. // This depends on x, so it is a condition. All the x's that make it true form its truth set.
$ p → q :: "x가 4의 배수이면 2의 배수이다." p이면 q이다의 모양이에요. 참일까요? // "If x is a multiple of four, then it is a multiple of two." The form is, if p then q. Is it true?
$ P = {4, 8, 12, …} ⊂ Q = {2, 4, 6, 8, …} :: 4의 배수는 모두 2의 배수 안에 들어 있으니 참입니다. P가 Q 안에 있으면 참이에요. // Every multiple of four lies among the multiples of two, so it is true. P inside Q means true.
? 거꾸로 "2의 배수이면 4의 배수이다"는 어떨까요? // What about "if a multiple of two, then a multiple of four"?
$ 6 :: 6은 2의 배수인데 4의 배수가 아니죠. 이런 예 하나, 반례만 있으면 바로 거짓이에요. 백 개가 맞아도 소용없습니다. // Six is a multiple of two but not of four. One such counterexample makes it false, even if a hundred others work.
: 반례는 p는 만족하고 q는 만족하지 않는 것이어야 해요. 5는 2의 배수가 아니니 반례가 될 수 없습니다. // A counterexample must satisfy p but fail q. Five is not even a multiple of two, so it does not count.
$ ~(모든 x) = 어떤 x ~ || ~(all x) = some x not :: "모든 학생이 안경을 쓴다"의 부정은 "아무도 안 쓴다"가 아니라 "어떤 학생은 안 쓴다"예요. 한 명만 있어도 깨지니까요. // The negation of "all students wear glasses" is not "none do" but "some student does not". A single one breaks it.
: P가 Q 안에 있으면 참, 반례 하나면 거짓. // P inside Q is true; one counterexample makes it false.
# 역, 대우, 필요충분조건
: "서울에 살면 한국에 산다." 참이죠. 뒤집은 "한국에 살면 서울에 산다"는요? 부산에 사는 사람이 있으니 거짓이에요. // "If you live in Seoul, you live in Korea." True. Turn it around: "If you live in Korea, you live in Seoul"? False; think of Busan.
$ p → q,     q → p :: 이렇게 앞뒤를 바꾼 것이 역이에요. 원래가 참이어도 역은 참일 수도, 거짓일 수도 있습니다. // Swapping the parts gives the converse. Even if the original is true, it may or may not be.
$ ~q → ~p :: 바꾸고 둘 다 부정하면 대우예요. "한국에 살지 않으면 서울에 살지 않는다." 이건 당연히 참이죠. // Swap and negate both, and you have the contrapositive: "If not in Korea, then not in Seoul." Clearly true.
: 대우는 원래 명제와 언제나 참, 거짓이 같아요. 작은 원이 큰 원 안에 있으면, 큰 원 밖은 모두 작은 원 밖이니까요. // It always agrees with the original. If a small circle lies inside a big one, everything outside the big is outside the small.
? "비가 오면 땅이 젖는다"의 대우는 무엇일까요? // What is the contrapositive of "if it rains, the ground gets wet"?
: "땅이 젖지 않았으면 비가 오지 않았다"예요. "비가 안 오면 땅이 안 젖는다"는 대우가 아닙니다. 물을 뿌렸을 수도 있잖아요. // "If the ground is not wet, it did not rain." Not "if no rain, then not wet"; someone may have used a hose.
$ n^2:  짝수 → n: 짝수 || n^2 even → n even :: 바로 증명하기 어려우면 대우를 증명해요. "n이 홀수면 n 제곱도 홀수"는 아주 쉽거든요. // When a direct proof is hard, prove the contrapositive. "If n is odd, n squared is odd" is easy.
$ p → q :: 이제 충분과 필요. 화살을 쏘는 쪽 p가 충분조건, 맞는 쪽 q가 필요조건입니다. // Now sufficient and necessary. The one shooting the arrow, p, is sufficient; the one hit, q, is necessary.
: 서울에 사는 것은 한국에 산다고 하기에 충분하고, 한국에 사는 것은 서울에 살기 위해 꼭 필요하죠. // Living in Seoul is enough to live in Korea; living in Korea is required in order to live in Seoul.
$ p ↔ q :: 화살이 양쪽으로 다 가면 필요충분조건, 사실상 같은 말이에요. // Arrows both ways: necessary and sufficient. They mean the same thing.
: 대우는 늘 함께 가고, 역은 따로 확인한다. 쏘면 충분, 맞으면 필요. // The contrapositive always agrees; check the converse. Shooting is sufficient, being hit is necessary.
# 절대부등식
: 어떤 수를 넣어도 언제나 참인 부등식이 있어요. 등식의 항등식과 같은 거죠. 이런 것을 절대부등식이라고 합니다. // Some inequalities are true whatever you put in, just as identities are for equations. They are called absolute inequalities.
$ (a − b)^2 ≥ 0 :: 거의 모두 이 한 가지에서 나와요. 실수를 제곱하면 절대로 음수가 되지 않는다. // Nearly all come from one fact: the square of a real number is never negative.
$ a^2 − 2ab + b^2 ≥ 0   →   a^2 + b^2 ≥ 2ab :: 펼쳐서 옮기면 첫 번째 부등식이 태어납니다. 등호는 a와 b가 같을 때예요. // Expand and rearrange: our first one. Equality holds when a equals b.
$ (√(a) − √(b))^2 ≥ 0   →   a + b ≥ 2√(ab) :: a와 b가 양수면 루트를 씌운 것으로도 똑같이 할 수 있어요. // For positive a and b, do the same with their roots.
$ {a + b|2} ≥ √(ab) :: 2로 나누면 산술평균이 기하평균보다 크거나 같다는 유명한 식입니다. // Divide by two: the arithmetic mean is at least the geometric mean.
: 곱이 정해지면 합의 최솟값을, 합이 정해지면 곱의 최댓값을 알려 주는 도구예요. // With a fixed product it gives the smallest sum; with a fixed sum, the largest product.
? x가 양수일 때 x 더하기 x분의 9의 최솟값은 얼마일까요? // For positive x, what is the smallest value of x plus nine over x?
$ x + {9|x} ≥ 2√(x × {9|x}) = 2√(9) = 6 :: 두 수를 곱하면 x가 사라져 9. 그래서 2 곱하기 3, 최솟값은 6이에요. // Their product is nine, since x cancels. So two times three: six.
$ x = {9|x}   →   x = 3 :: 정말 6이 되는지 꼭 확인하세요. 두 수가 같을 때, x가 3일 때 6이 됩니다. // Always check it is reached. The two are equal when x is three, and the value is six.
: 조건도 잊으면 안 돼요. 양수가 아니면 쓸 수 없습니다. x가 빼기 1이면 값이 빼기 10이니 6보다 작죠. // Mind the condition: only for positives. At negative one the value is negative ten, below six.
: 모든 것은 제곱이 0 이상이라는 데서. 양수인지, 등호가 되는지 확인. // It all comes from squares being at least zero. Check positivity and when equality holds.`;
  W.h1u7 = `
# 함수의 종류
: 자판기를 생각해 봐요. 버튼 하나를 누르면 음료가 딱 하나 나옵니다. 함수도 x 하나에 y가 딱 하나 정해지는 기계예요. // Think of a vending machine: press one button and exactly one drink comes out. A function gives exactly one y for each x.
: 버튼 두 개에서 같은 콜라가 나와도 괜찮아요. 하지만 한 버튼에서 두 가지가 나오면 고장이죠. // Two buttons may both give cola; that is fine. But one button giving two things is broken.
$ x^2 + y^2 = 1 :: 그래프에 세로선을 그어 두 번 만나면 함수가 아니에요. 원은 그래서 함수가 아닙니다. // If a vertical line meets the graph twice, it is not a function. So a circle is not.
$ 정의역, 공역, 치역 || domain, codomain, range :: 넣을 수 있는 x의 모임이 정의역, 나올 수 있다고 정한 모임이 공역, 실제로 나온 값의 모임이 치역이에요. // The allowed inputs are the domain, the declared outputs the codomain, and the outputs that really occur the range.
: 버튼마다 다른 음료가 나오면 일대일함수. 거기에 안 나오는 음료가 하나도 없으면 일대일대응입니다. // If every button gives a different drink, it is one-to-one. If no drink is left out as well, it is a one-to-one correspondence.
? y는 x 제곱은 일대일함수일까요? // Is y equals x squared one-to-one?
$ (−2)^2 = 4,   2^2 = 4 :: 아니에요. 빼기 2와 2가 똑같이 4를 내놓죠. 가로선을 그으면 두 번 만납니다. // No. Negative two and two both give four. A horizontal line hits it twice.
$ x ≥ 0 :: 하지만 정의역을 0 이상으로 줄이면 일대일이 돼요. 식이 같아도 정의역에 따라 달라집니다. // But restrict the domain to zero or more and it becomes one-to-one. The domain matters, not only the formula.
$ f(x) = x,   f(x) = 3 :: 넣은 것이 그대로 나오면 항등함수, 무엇을 넣어도 같은 것이 나오면 상수함수예요. // If the input comes straight out, it is the identity function. If the output is always the same, it is a constant function.
: 세로선 한 번이면 함수, 가로선도 한 번이면 일대일. // Once with vertical lines, a function; once with horizontal lines too, one-to-one.
# 합성함수
: 빨래는 세탁기에 넣고, 나온 것을 건조기에 넣어요. 기계 두 대를 이어 붙인 것처럼 함수도 이어 붙일 수 있습니다. // Laundry goes into the washer, and what comes out goes into the dryer. Functions can be joined like that too.
$ (g∘f)(x) = g(f(x)) :: g 합성 f는 f를 먼저, 그 결과를 g에 넣어요. 왼쪽부터 읽지만 일은 오른쪽부터 합니다. x에 가까운 것이 먼저예요. // In g of f, do f first and feed the result to g. We read from the left but work from the right: the one nearest x goes first.
$ f(x) = 2x + 1,   g(x) = x^2 :: 두 기계예요. f는 두 배 하고 1 더하기, g는 제곱하기. // Two machines: f doubles and adds one; g squares.
$ (f∘g)(3) = f(9) = 19 :: f 합성 g에 3을 넣으면, 먼저 제곱해서 9, 그다음 두 배 더하기 1로 19입니다. // F of g at three: square to get nine, then double and add one, nineteen.
? 순서를 바꾸면 어떻게 될까요? // What if we swap the order?
$ (g∘f)(3) = g(7) = 49 :: 먼저 7, 그다음 제곱해서 49. 완전히 다르죠. 건조부터 하고 세탁하면 안 되는 것과 같아요. // First seven, then squared: forty-nine. Totally different, like drying before washing.
$ (g∘f)(x) = (2x + 1)^2 = 4x^2 + 4x + 1 :: 식을 구할 때는 g의 x 자리에 f의 식을 통째로 넣어요. 괄호를 꼭 쓰세요. // For a formula, put the whole of f where g has x. Use brackets.
$ f(h(x)) = 6x + 5   →   2h(x) + 1 = 6x + 5   →   h(x) = 3x + 2 :: 안에 있는 함수를 모를 때도 풀 수 있어요. f의 규칙에 h를 넣고 정리하면 됩니다. // You can find an unknown inner function too: apply f's rule to h and solve.
$ (h∘g)∘f = h∘(g∘f) :: 세 개를 이을 때 순서만 지키면 어디를 먼저 묶어도 결과는 같아요. // Joining three, you may group any two first, as long as the order stays.
: 안쪽부터 차례로, 순서를 바꾸면 달라진다. // Work from the inside out, and the order matters.
# 역함수
: 암호를 만들었으면 푸는 방법도 있어야겠죠? 함수가 한 일을 거꾸로 되돌리는 함수가 역함수예요. // If you can encode a message, you need a way to decode it. The inverse function undoes what a function did.
$ x → 2x → 2x − 6 :: 두 배 하고 6을 빼는 함수를 되돌려 봅시다. 신발 끈을 풀 때처럼 거꾸로, 6을 더하고 2로 나눠요. // Undo "double, then subtract six". Go backwards: add six, then halve.
$ y = 2x − 6   →   x = {1|2}y + 3 :: 식으로 하면 x에 대해 푸는 거예요. // In algebra, solve for x.
$ y = {1|2}x + 3 :: 그리고 넣는 값을 x라고 쓰는 습관에 맞춰 x와 y의 이름을 바꾸면 완성입니다. // Then, since we like to call the input x, swap the names. Done.
? 모든 함수에 역함수가 있을까요? // Does every function have an inverse?
: 아니에요. 두 버튼에서 똑같은 콜라가 나왔다면, 콜라만 보고 어느 버튼인지 알 수 없죠. 일대일대응이어야 되돌릴 수 있습니다. // No. If two buttons both give cola, the cola does not tell you which was pressed. It must be a one-to-one correspondence.
$ f(3) = 7   ↔   f⁻¹(7) = 3 :: 역함수의 값만 묻는다면 식을 구하지 않아도 돼요. 넣은 것과 나온 것을 맞바꾸면 됩니다. // If you only need a value, skip the formula: just swap input and output.
$ f⁻¹(4):   2x − 6 = 4   →   x = 5 :: 그래서 역함수에 4를 넣은 값은 원래 함수가 4가 되는 x, 5예요. // So the inverse at four is the x that makes f equal to four: five.
$ f⁻¹(x) ≠ {1|f(x)} :: 조심하세요. 위에 작게 쓴 빼기 1은 역수가 아니라 되돌린다는 표시입니다. // Careful: that small negative one means undoing, not a reciprocal.
: 점 a 콤마 b가 b 콤마 a가 되니 그래프는 직선 y는 x를 거울로 대칭이에요. // Each point a comma b becomes b comma a, so the graphs mirror each other in the line y equals x.
: x에 대해 풀고, 이름을 바꾸고, 거울은 y는 x. // Solve for x, swap the names, and the mirror is y equals x.
# 유리함수
: 반비례 그래프를 기억하나요? 축에 가까이 가지만 절대 닿지 않는 두 곡선. 이 그래프를 옆으로 위로 옮긴 것이 유리함수예요. // Remember inverse proportion, with two curves that approach the axes but never touch? Slide that graph and you have rational functions.
$ y = {k|x} :: 끝없이 가까워지는 직선을 점근선이라고 하고, 여기서는 두 축이 점근선입니다. // A line that a curve gets endlessly close to is an asymptote. Here they are the two axes.
$ y = {2|x − 1} + 3 :: 오른쪽으로 1, 위로 3 옮기면 점근선도 함께 옮겨 가요. x는 1, y는 3. // Move it right one and up three and the asymptotes move too: x equals one and y equals three.
: x가 1이면 분모가 0이 되어 값이 없으니 거기에 닿을 수 없고, 분수는 절대 0이 되지 않으니 y는 3이 될 수 없어요. // At one the denominator is zero, so there is no value. And the fraction is never zero, so y is never three.
$ y = {2x + 1|x − 1} :: 그런데 이런 모양이면 점근선이 바로 안 보이죠. 표준형으로 고쳐 봅시다. // But in this form the asymptotes are hidden. Rewrite it.
$ 2x + 1 = 2(x − 1) + 3 :: 분자 안에 분모와 똑같은 덩어리를 만들어요. 2 곱하기 x 빼기 1은 2x 빼기 2니까, 1이 되려면 3을 더해야 합니다. // Build a copy of the denominator in the numerator. Two times x minus one is two x minus two, so add three to make one.
$ = {3|x − 1} + 2 :: 나누면 2는 밖으로 나오고 3만 남아요. 점근선은 x는 1, y는 2입니다. // Divide: the two comes out and three stays. The asymptotes are x equals one and y equals two.
? k가 음수면 그래프는 어디에 있을까요? // If k is negative, where do the curves lie?
: 두 점근선을 새로운 축으로 보면 왼쪽 위와 오른쪽 아래예요. 양수면 오른쪽 위와 왼쪽 아래고요. // Treat the asymptotes as new axes: upper left and lower right. For positive k, upper right and lower left.
$ x ≠ 1,   y ≠ 2 :: 정의역은 1을 뺀 모든 실수, 치역은 2를 뺀 모든 실수입니다. // The domain is every real except one, and the range every real except two.
: 나누어서 표준형으로 고치면 점근선이 보인다. // Divide into standard form and the asymptotes appear.
# 무리함수
: 루트 안에는 음수가 들어갈 수 없죠. 그래서 무리함수의 그래프는 어딘가에서 갑자기 시작해요. 그 시작점만 찾으면 반은 끝난 겁니다. // Nothing negative may go under a root. So the graph of a root function starts suddenly at some point. Find it and you are halfway done.
$ y = √(x):   (0, 0), (1, 1), (4, 2), (9, 3) :: 원점에서 출발해 천천히 올라가요. 1에서 1, 4에서 2, 9에서 3. 갈수록 완만해집니다. // It leaves the origin and climbs slowly: one at one, two at four, three at nine, getting flatter.
: 포물선을 옆으로 눕힌 것의 위쪽 절반이에요. 제곱의 역함수니까요. // It is the upper half of a parabola lying on its side, being the inverse of squaring.
$ y = √(x − 2) + 1   →   (2, 1) :: 오른쪽으로 2, 위로 1 옮기면 시작점은 2 콤마 1. 루트 안이 0이 되는 x를 찾으면 됩니다. // Move right two and up one: it starts at two comma one. Find the x that makes the inside zero.
$ x ≥ 2,   y ≥ 1 :: 루트 안이 0 이상이어야 하니 x는 2 이상. 루트 값도 0 이상이니 y는 1 이상이에요. // The inside must be at least zero, so x is at least two. The root is at least zero, so y is at least one.
? y는 빼기 루트 x면 어느 쪽으로 갈까요? // Which way does negative root x go?
$ −√(x) ↘,   √(−x) ↖ :: 앞에 빼기가 있으면 아래로, 안의 x에 빼기가 있으면 왼쪽으로 뒤집혀요. // A minus in front flips it down; a minus on the x inside flips it left.
$ √(2x − 6) = √(2(x − 3)) :: 안에 2x 빼기 6이 있으면 2로 묶어서 보세요. 시작점의 x는 6이 아니라 3입니다. // With two x minus six inside, factor out the two. It starts at three, not six.
$ √(x + 2) = x   →   x + 2 = x^2   →   x = 2, −1 :: 방정식을 풀 때는 양쪽을 제곱해요. 2와 빼기 1이 나옵니다. // To solve equations, square both sides. We get two and negative one.
$ √(1) = 1 ≠ −1 ✗ :: 그런데 빼기 1을 넣으면 왼쪽은 1, 오른쪽은 빼기 1. 틀리죠. 제곱하면 가짜 근이 생길 수 있으니 꼭 넣어서 확인하세요. 답은 2뿐입니다. // But negative one gives one on the left and negative one on the right. Squaring can create false roots, so always check. Only two works.
: 안은 0 이상, 시작점과 방향만 알면 그린다. // Keep the inside at zero or more; the starting point and direction give the graph.`;
})(typeof window !== 'undefined' ? window : globalThis);
