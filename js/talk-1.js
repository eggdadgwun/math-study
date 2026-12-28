/* 중1 핵심 정리 음성 설명 대본 (1) */
(function (G) {
  const W = G.MS.talkText = G.MS.talkText || {};
  W.g1u1 = `
# 소수와 합성수
: 사탕 6개는 두 줄로도, 세 줄로도 똑바로 놓을 수 있어요. 그런데 사탕 7개는 어떻게 해도 한 줄로만 놓을 수 있죠. 이렇게 나누어지지 않는 고집쟁이 수가 소수예요. // Six candies can be laid out in two rows or in three rows. But seven candies refuse: only a single row works. Stubborn numbers like that are called primes.
$ 6 = 2 × 3,   7 = 1 × 7 :: 6은 2 곱하기 3으로 쪼개져요. 7은 1 곱하기 7밖에 없습니다. // Six breaks into two times three. Seven can only be one times seven.
$ 7:  1, 7   /   6:  1, 2, 3, 6 :: 약수를 세어 보면 더 분명해요. 7의 약수는 1과 7, 딱 두 개. 6의 약수는 네 개예요. 약수가 딱 두 개면 소수, 세 개 이상이면 합성수입니다. // Count the divisors. Seven has exactly two, one and itself. Six has four. Exactly two means prime; three or more means composite.
? 그럼 1은 소수일까요? // So is one a prime?
: 아니에요. 1의 약수는 1 하나뿐이라 두 개가 안 돼요. 그래서 1은 소수도 아니고 합성수도 아닌 특별한 수입니다. // No. One has just a single divisor, itself. So it is neither prime nor composite. It stands alone.
: 왜 굳이 1을 뺄까요? 1을 소수라고 하면 6을 2 곱하기 3, 1 곱하기 2 곱하기 3, 1을 백 번 곱해도 되니 쪼개는 방법이 끝없이 많아져요. 1을 빼야 방법이 하나로 정해집니다. // Why leave it out? If one were prime, we could write six as two times three, or slip in as many ones as we like, with endless ways to break it up. Leaving it out keeps the answer unique.
$ 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 :: 30보다 작은 소수는 이 열 개예요. 짝수는 2 하나뿐이죠. 2보다 큰 짝수는 모두 2로 나누어지니까요. // These are the ten primes below thirty. Two is the only even one, because every larger even number can be divided by two.
? 51은 소수일까요? 얼핏 보면 소수 같죠. // Is fifty-one prime? It certainly looks like it.
$ 51 = 3 × 17 :: 5와 1을 더하면 6, 3의 배수예요. 그러면 51도 3으로 나누어져요. 3 곱하기 17이니 합성수입니다. 홀수라고 모두 소수가 아니니 2, 3, 5, 7로 차례대로 나눠 보세요. // Add its digits: five plus one is six, a multiple of three. So fifty-one is divisible by three. It is three times seventeen, a composite. Being odd is not enough, so test with two, three, five and seven.
: 정리하면, 약수가 딱 두 개면 소수. 1은 어느 쪽도 아니다. // To sum up: exactly two divisors means prime, and one is neither.
# 거듭제곱
: 종이를 반으로 접으면 두 겹, 또 접으면 네 겹, 또 접으면 여덟 겹. 접을 때마다 2를 한 번씩 더 곱하는 거예요. 열 번 접으면 2를 열 번이나 써야 하니 손이 아프겠죠? // Fold a sheet of paper and you get two layers, then four, then eight. Each fold multiplies by two once more. For ten folds you would have to write ten twos!
$ 2 × 2 × 2 = 2^3 :: 그래서 짧게 쓰는 방법을 만들었어요. 2를 세 번 곱했다, 2의 세제곱. 아래의 큰 2가 밑, 위에 작게 쓴 3이 지수예요. // So we have a short form: two to the power of three. The big two is the base, and the small three is the exponent.
: 밑은 무엇을 곱하는지, 지수는 몇 번 곱하는지 알려 줍니다. // The base says what is being multiplied, and the exponent says how many times.
$ 2^3 = 8,   2 × 3 = 6 :: 가장 많이 하는 실수는 2의 세제곱을 6이라고 하는 거예요. 2를 세 번 더하면 6이지만, 세 번 곱하면 8입니다. // The most common mistake is to call it six. Adding three twos gives six, but multiplying three twos gives eight.
$ 3^4 = 3 × 3 × 3 × 3 = 81 :: 3의 네제곱은 3, 9, 27, 81. 하나씩 곱해 가면 틀리지 않아요. // For three to the fourth, go step by step: three, nine, twenty-seven, eighty-one.
? 그럼 3의 네제곱과 4의 세제곱은 같을까요? // Is three to the fourth the same as four to the third?
$ 4^3 = 4 × 4 × 4 = 64 :: 4의 세제곱은 64. 81과 다르죠. 곱하기는 순서를 바꿔도 되지만, 밑과 지수는 하는 일이 달라서 바꾸면 안 돼요. // Four to the third is sixty-four, not eighty-one. You may swap numbers in a product, but the base and exponent have different jobs.
$ 2 × 5 × 2 × 5 × 2 = 2^3 × 5^2 = 200 :: 여러 수가 섞여 있으면 같은 수끼리 모아요. 2가 세 번, 5가 두 번. 그러니 2의 세제곱 곱하기 5의 제곱, 8 곱하기 25는 200입니다. // When numbers are mixed, gather the same ones. Three twos and two fives give two cubed times five squared, eight times twenty-five, two hundred.
$ ({1|2})^3 = {1|2} × {1|2} × {1|2} = {1|8} :: 분수도 똑같아요. 2분의 1을 세 번 곱하면 8분의 1. 분수 전체를 거듭제곱할 때는 꼭 괄호를 씁니다. // Fractions work too. One half multiplied three times is one eighth. Use brackets to show that the whole fraction is repeated.
: 밑은 무엇을, 지수는 몇 번. 이것만 기억하세요. // The base is what, the exponent is how many times. That is all.
# 소인수분해 하는 법
: 블록 장난감을 끝까지 분해하면 더는 나눌 수 없는 조각만 남죠. 수도 끝까지 쪼개면 소수 조각만 남아요. 이것이 소인수분해입니다. // Take a block toy completely apart and only the smallest pieces remain. Break a number down completely and only primes remain. That is prime factorization.
$ 90 ÷ 2 = 45 :: 90을 분해해 볼게요. 가장 작은 소수 2부터 시작해요. 짝수니까 나누어지죠. 45가 남습니다. // Let's take ninety apart. Start with the smallest prime, two. Ninety is even, so it divides, leaving forty-five.
$ 45 ÷ 3 = 15,   15 ÷ 3 = 5 :: 45는 홀수니까 2는 끝. 다음 소수 3으로 나누면 15, 또 3으로 나누면 5예요. // Forty-five is odd, so we are done with twos. Divide by three to get fifteen, and by three again to get five.
: 5는 소수니까 여기서 멈춥니다. 마지막에 남은 것도 조각이라는 점을 잊지 마세요. // Five is prime, so we stop. Do not forget that this last number is one of the pieces too.
$ 90 = 2 × 3 × 3 × 5 = 2 × 3^2 × 5 :: 나눈 소수들과 마지막 5를 모두 곱하면 돼요. 3이 두 번이니 3의 제곱으로 묶고, 작은 수부터 씁니다. // Multiply all the primes we used and the last five. There are two threes, so write three squared, from smallest to largest.
? 만약 90을 9 곱하기 10으로 먼저 쪼개면 답이 달라질까요? // What if we start with nine times ten instead? Would the answer change?
$ 9 × 10 = (3 × 3) × (2 × 5) :: 9는 3 곱하기 3, 10은 2 곱하기 5. 조각을 모으면 똑같아요. 어떤 길로 가도 마지막 조각은 언제나 같습니다. 수마다 자기만의 설계도가 있는 거죠. // Nine is three times three and ten is two times five. The pieces are the same! Whichever way you go, you end with the same primes. Every number has its own blueprint.
$ 12 = 4 × 3  ✗   12 = 2^2 × 3  ✓ :: 주의할 점. 4 곱하기 3은 소인수분해가 아니에요. 4가 아직 쪼개지니까요. 소수만 남을 때까지 계속해야 합니다. // Careful: four times three is not a prime factorization, because four can still be split. Keep going until only primes are left.
: 소수만 남을 때까지 쪼개고, 같은 소수는 거듭제곱으로 묶는다. 다 쓴 다음에는 다시 곱해서 처음 수가 나오는지 확인하세요. // Split until only primes remain and group equal ones as powers. Then multiply back to check.
# 약수와 약수의 개수
: 72의 약수를 하나씩 찾다 보면 꼭 한두 개를 빠뜨려요. 그런데 소인수분해를 하면 빠짐없이 찾고, 개수까지 바로 알 수 있습니다. // Hunt for the divisors of seventy-two one by one and you are sure to miss a few. With prime factorization you can find them all, and even know how many there are.
$ 72 = 2^3 × 3^2 :: 72는 2 세 개와 3 두 개로 만들어져 있어요. 약수는 이 재료 중 일부만 골라서 만든 수입니다. // Seventy-two is built from three twos and two threes. A divisor is any number made with some of those pieces.
: 2를 몇 개 쓸까요? 0개, 1개, 2개, 3개. 네 가지예요. 하나도 안 쓰는 것도 한 가지라는 점이 중요해요. // How many twos shall we use? Zero, one, two or three: four choices. Using none counts as a choice as well.
: 3은 0개, 1개, 2개로 세 가지입니다. // For threes we may use zero, one or two: three choices.
$ (3 + 1) × (2 + 1) = 12 :: 2를 고르는 네 가지마다 3을 고르는 방법이 세 가지씩. 곱하면 12개예요. 지수에 1을 더하는 까닭은 하나도 안 쓰는 경우 때문이었어요. // Each of the four choices goes with three choices, so twelve divisors. We add one to each exponent because of the option of using none.
$ 1, 2, 4, 8 / 3, 6, 12, 24 / 9, 18, 36, 72 :: 표로 써 볼까요. 1, 2, 4, 8이 첫 줄. 여기에 3을 곱하면 둘째 줄, 9를 곱하면 셋째 줄. 정확히 열두 개죠. // Write them in a table. The first row is one, two, four, eight. Multiply by three for the second row and by nine for the third. Exactly twelve.
? 5의 세제곱의 약수는 몇 개일까요? // How many divisors does five cubed have?
$ 3 + 1 = 4:   1, 5, 25, 125 :: 3 더하기 1, 네 개예요. 1, 5, 25, 125. 약수가 세 개라고 하면 1을 빠뜨린 거예요. // Three plus one, four: one, five, twenty-five and one hundred twenty-five. If you said three, you forgot the one.
: 조심하세요. 반드시 소인수분해를 먼저 끝내야 해요. 4 곱하기 9처럼 덜 쪼갠 식에 이 공식을 쓰면 틀립니다. // Be careful: finish the prime factorization first. The rule fails on a half-finished product like four times nine.
: 정리하면, 지수마다 1을 더해서 모두 곱한다. // To sum up: add one to every exponent and multiply.
# 최대공약수와 최소공배수
: 두 가지 이야기를 해 볼게요. 사탕 60개와 젤리 84개를 최대한 많은 친구에게 똑같이 나누는 것은 최대공약수. 두 버스가 동시에 출발해 다시 만나는 시간은 최소공배수예요. // Two stories. Sharing 60 candies and 84 jellies equally among as many friends as possible needs the GCD. Finding when two buses leave together again needs the LCM.
$ 60 = 2^2 × 3 × 5 || 60 = 2^2 × 3 × 5 :: 두 수를 재료로 분해해요. 60은 2 두 개, 3 하나, 5 하나. // Take both numbers apart. Sixty has two twos, one three and one five.
$ 84 = 2^2 × 3 × 7 :: 84는 2 두 개, 3 하나, 7 하나입니다. // Eighty-four has two twos, one three and one seven.
$ GCD = 2^2 × 3 = 12 :: 최대공약수는 두 수에 모두 들어 있는 재료만 골라요. 2 두 개와 3 하나. 그래서 12입니다. 5와 7은 한쪽에만 있으니 빠져요. // For the greatest common divisor, take only the pieces both have: two twos and one three, twelve. The five and the seven are in only one of them, so they are left out.
$ LCM = 2^2 × 3 × 5 × 7 = 420 :: 최소공배수는 두 수를 모두 만들 수 있을 만큼 재료를 챙겨요. 나온 재료를 전부, 많은 쪽 개수로. 그래서 420이에요. // For the least common multiple, collect enough pieces to build either number: everything that appears, using the larger count. That is four hundred twenty.
: 지수로 말하면, 최대공약수는 공통인 것의 작은 지수, 최소공배수는 모든 것의 큰 지수예요. 이름은 최대인데 작은 지수를 고르니 헷갈리죠? 둘 다 나누려면 적은 쪽에 맞춰야 하기 때문이에요. // In terms of exponents, the GCD takes the smaller ones and the LCM the larger ones. It sounds backwards, but to divide both numbers you must match the one with fewer pieces.
? 8과 9는 소수가 아닌데, 공통인 재료가 있을까요? // Eight and nine are not primes. Do they share any pieces?
$ 8 = 2^3,   9 = 3^2 :: 하나도 없어요. 이럴 때 최대공약수는 0이 아니라 1이고, 두 수를 서로소라고 해요. 수 자체가 소수일 필요는 없습니다. // None at all. Then the GCD is one, not zero, and we call them relatively prime. The numbers themselves need not be primes.
$ 12 × 420 = 60 × 84 = 5040 :: 재미있는 관계도 있어요. 최대공약수 곱하기 최소공배수는 두 수의 곱과 같습니다. 재료를 두 바구니에 나누어 담았을 뿐이니까요. // Here is a nice fact: the GCD times the LCM equals the product of the two numbers. We only sorted the same pieces into two baskets.
: 똑같이 나누기, 가장 크게는 최대공약수. 동시에 다시 만나기, 가장 작게는 최소공배수. // Sharing equally, as large as possible: GCD. Meeting again, as soon as possible: LCM.`;
  W.g1u2 = `
# 정수와 유리수
: 엘리베이터에 지하 2층은 어떻게 쓰여 있나요? B2 또는 빼기 2라고 되어 있죠. 0보다 아래를 나타내려면 음수가 필요해요. // How does an elevator show two floors below ground? Often as minus two. To describe anything below zero, we need negative numbers.
$ … −3, −2, −1, 0, 1, 2, 3 … :: 양의 정수, 0, 음의 정수를 모두 모아 정수라고 해요. 0은 양수도 음수도 아닌 기준점입니다. // The positive whole numbers, zero, and the negatives together make the integers. Zero is neither positive nor negative; it is the reference point.
: 그런데 피자 반 판은 정수로 말할 수 없어요. 그래서 정수 사이를 채우는 분수가 필요합니다. // But integers cannot describe half a pizza. We need fractions to fill the gaps.
$ {1|2},   −0.5 = −{1|2},   3 = {3|1} :: 정수를 정수로 나눈 분수로 쓸 수 있는 수를 유리수라고 해요. 물론 0으로 나누는 것은 안 됩니다. 0.5는 2분의 1이니 유리수, 3도 1분의 3으로 쓸 수 있으니 유리수예요. // A rational number is one you can write as an integer over a nonzero integer. So 0.5, one half, is rational. And three is rational too, since it is three over one.
? 그러면 정수는 유리수일까요, 아닐까요? // So are integers rational numbers?
: 모두 유리수예요. 강아지가 모두 동물인 것처럼, 정수는 유리수라는 큰 가족 안에 들어 있습니다. // All of them are. Just as every dog is an animal, every integer belongs to the larger family of rationals.
$ −{6|3} = −2 :: 겉모습에 속지 마세요. 빼기 3분의 6은 분수처럼 보이지만 계산하면 빼기 2, 정수예요. 분류하기 전에 먼저 약분합니다. // Do not be fooled by looks. Negative six thirds looks like a fraction, but it equals negative two, an integer. Simplify before you sort.
$ −3, 0, {1|2}, 4, −1.5, −{6|3} :: 이 중에서 정수는 빼기 3, 0, 4, 그리고 빼기 3분의 6까지 네 개입니다. 나머지 2분의 1과 빼기 1.5는 정수가 아닌 유리수예요. // Here the integers are negative three, zero, four, and negative six thirds. One half and negative 1.5 are rational but not integers.
: 정수는 모두 유리수. 0은 부호가 없는 기준점. 이 두 가지를 기억하세요. // Every integer is rational, and zero is the point with no sign. Remember those two.
# 절댓값과 크기 비교
: 집에서 동쪽으로 7걸음 간 친구와 서쪽으로 7걸음 간 친구는 방향은 다르지만 집에서 떨어진 거리는 같아요. 이 거리가 절댓값이에요. // One friend walks seven steps east from home, another seven steps west. The directions differ, but the distances are the same. That distance is the absolute value.
$ |7| = 7,   |−7| = 7 :: 세로 막대 두 개 사이에 수를 쓰면 0까지의 거리라는 뜻이에요. 7도 빼기 7도 거리는 7입니다. // Two upright bars mean the distance to zero. For seven and for negative seven, it is seven.
: 거리니까 절대로 음수가 될 수 없어요. 빼기 7걸음 떨어져 있다는 말은 이상하잖아요. 가장 작은 절댓값은 0입니다. // A distance can never be negative. Nobody lives minus seven steps away. The smallest absolute value is zero.
? 절댓값이 4인 수는 무엇일까요? // Which numbers have absolute value four?
$ 4,  −4 :: 4와 빼기 4, 두 개예요. 하나만 쓰면 반쪽짜리 답이 됩니다. // Four and negative four, two of them. Writing only one gives half an answer.
$ −7 < −3 < 0 < 2 :: 이제 크기를 비교해요. 수직선에서 오른쪽에 있을수록 큰 수예요. 영하 7도가 영하 3도보다 춥죠. 그래서 빼기 7이 더 작습니다. // Now compare sizes. Farther right on the number line means greater. Minus seven degrees is colder than minus three, so negative seven is smaller.
: 음수끼리는 절댓값이 클수록 0에서 왼쪽으로 멀리 가니까 오히려 작아져요. 빚이 많을수록 가난한 것과 같아요. // Among negatives, a bigger absolute value means farther to the left, so the number is smaller. The bigger the debt, the poorer you are.
$ {3|4} = {9|12},   {2|3} = {8|12}   →   −{3|4} < −{2|3} :: 분수도 같은 방법이에요. 먼저 통분해서 절댓값을 비교하면 12분의 9가 12분의 8보다 크죠. 음수니까 뒤집어서, 빼기 4분의 3이 더 작아요. // Fractions work the same way. Use a common denominator: nine twelfths is more than eight twelfths. They are negative, so it reverses, and negative three fourths is smaller.
: 절댓값은 0까지의 거리, 수직선에서는 오른쪽이 크다. 이 그림 하나면 충분해요. // Absolute value is the distance to zero, and right means greater. One picture is all you need.
# 덧셈과 뺄셈
: 양수는 용돈, 음수는 빚이라고 생각해 봐요. 더하기는 둘을 합치는 거예요. // Think of positive numbers as money you have and negative ones as debts. Adding means putting them together.
$ (−8) + (−3) = −11 :: 8천 원 빚에 3천 원 빚을 더하면 빚이 1만 1천 원. 부호가 같으면 크기를 더하고 그 부호를 그대로 붙여요. // A debt of eight plus a debt of three is a debt of eleven. With the same signs, add the sizes and keep the sign.
$ (−8) + (+3) = −5 :: 8천 원 빚이 있는데 3천 원이 생기면 빚을 갚고도 5천 원이 남죠. 부호가 다르면 큰 쪽에서 작은 쪽을 빼고, 힘이 센 쪽의 부호를 따라갑니다. 줄다리기와 같아요. // A debt of eight and three in your pocket: pay it, and you still owe five. With different signs, subtract the sizes and take the sign of the stronger side, just like a tug of war.
? 그럼 5에서 빼기 2를 빼면 어떻게 될까요? // What is five minus negative two?
: 빚 2천 원을 빼 준다, 그러니까 빚을 없애 준다는 뜻이에요. 그러면 2천 원을 번 것과 같습니다. // Taking away a debt of two is like being given two. You are better off.
$ 5 − (−2) = 5 + 2 = 7 :: 그래서 뺄셈은 빼는 수의 부호를 바꾸어서 더하면 돼요. 답은 7. // So to subtract, change the sign of the number being taken away and add. The answer is seven.
$ −4 − 6 = −4 + (−6) = −10 :: 빼기 4 빼기 6은 어떨까요? 6을 빼는 것은 빼기 6을 더하는 것. 빚에 빚을 더했으니 빼기 10이에요. 빼기 두 개가 보인다고 무조건 더하기가 되는 것이 아니에요. // What about negative four minus six? Taking away six is adding negative six. Debt plus debt gives negative ten. Two minus signs do not always make a plus.
: 빼기의 빼기가 더하기로 바뀌는 것은 두 부호가 바로 붙어 있을 때, 5 빼기 괄호 빼기 2 같은 모양일 때만이에요. // They turn into a plus only when the two signs are right next to each other, as in five minus, bracket, negative two.
$ 3 − 7 + 5 − 1 = (3 + 5) − (7 + 1) = 0 :: 수가 많으면 번 돈끼리, 쓴 돈끼리 모으세요. 번 것 8, 쓴 것 8, 그래서 0입니다. // With many numbers, gather the gains and the losses. Gains eight, losses eight, so zero.
: 뺄셈은 부호를 바꿔 더하기로, 부호가 다르면 줄다리기. 이 두 문장이면 됩니다. // Turn subtraction into adding the opposite, and treat different signs as a tug of war.
# 곱셈과 나눗셈
: 음수 곱하기 음수가 왜 양수가 될까요? 많은 사람이 외우기만 하는데, 규칙을 따라가 보면 그럴 수밖에 없다는 것을 알 수 있어요. // Why is a negative times a negative positive? Many people just memorize it, but if you follow a pattern you will see it has to be so.
$ 3 × (−2) = −6,   2 × (−2) = −4,   1 × (−2) = −2,   0 × (−2) = 0 :: 앞의 수를 3, 2, 1, 0으로 하나씩 줄여 봐요. 답은 빼기 6, 빼기 4, 빼기 2, 0. 2씩 커지고 있죠? // Lower the first number step by step: three, two, one, zero. The answers are negative six, negative four, negative two, zero. They go up by two each time.
? 앞의 수를 한 번 더 줄여서 빼기 1로 하면 다음 답은 무엇이어야 할까요? // Lower the first number once more, to negative one. What must come next?
$ (−1) × (−2) = 2 :: 0 다음에 2 커지면 2예요. 그래서 음수 곱하기 음수는 양수입니다. // Two more than zero is two. So a negative times a negative is positive.
: 방향으로 생각해도 좋아요. 음수를 곱하는 것은 뒤로 돌아 하는 것. 두 번 뒤로 돌면 처음 방향을 보게 되죠. // Think of direction: multiplying by a negative means turn around. Turn around twice and you face the way you started.
$ (−2) × (−3) × (−4) = −24 :: 그래서 음수의 개수만 세면 돼요. 세 번 돌면 뒤를 보니까 음수. 짝수 개면 양수, 홀수 개면 음수입니다. 크기는 그냥 곱해서 24. // So just count the negatives. Three turns leave you facing backwards, so it is negative. Even count, positive; odd count, negative. The size is simply twenty-four.
$ −3^2 = −9,   (−3)^2 = 9 :: 거듭제곱에서 괄호를 조심하세요. 괄호가 없으면 3만 제곱해서 빼기 9. 괄호가 있으면 빼기 3을 두 번 곱해 더하기 9예요. // Watch the brackets with powers. Without them, only the three is squared: negative nine. With them, negative three is multiplied twice: positive nine.
$ 6 ÷ (−{2|3}) = 6 × (−{3|2}) = −9 :: 나눗셈은 뒤집어 곱해요. 분수의 위아래만 뒤집고 부호는 그대로 둡니다. 6 곱하기 빼기 2분의 3은 빼기 9. // To divide, multiply by the reciprocal. Flip top and bottom, but keep the sign. Six times negative three halves is negative nine.
: 순서를 정해 두면 편해요. 먼저 음수를 세어 부호를 정하고, 그다음에 크기를 계산하기. // A good order: first count the negatives to settle the sign, then work out the size.
# 계산 순서와 분배법칙
: 2 더하기 3 곱하기 4는 20일까요, 14일까요? 사람마다 다르게 계산하면 큰일이죠. 그래서 전 세계가 같은 순서를 약속했습니다. // Is two plus three times four equal to twenty or to fourteen? If everyone did it differently, there would be chaos. So the whole world agreed on one order.
$ 2 + 3 × 4 = 2 + 12 = 14 :: 답은 14. 곱하기를 먼저 해요. 빵 두 개와, 네 개씩 든 봉지 세 개를 합친다고 생각하면 자연스럽습니다. // It is fourteen: multiply first. Think of two buns plus three bags of four. That makes it natural.
: 순서는 괄호, 거듭제곱, 곱하기와 나누기, 더하기와 빼기예요. // The order is brackets, powers, multiplication and division, then addition and subtraction.
$ 7 − 2 × (−3)^2 ÷ 6 :: 복잡해 보이지만 하나씩 하면 돼요. 가장 먼저 할 것은 빼기 3의 제곱, 9입니다. // It looks messy, but take it one step at a time. First the power: negative three squared is nine.
$ = 7 − 2 × 9 ÷ 6 = 7 − 18 ÷ 6 = 7 − 3 = 4 :: 이제 곱하기와 나누기를 왼쪽부터. 2 곱하기 9는 18, 18 나누기 6은 3. 마지막으로 7 빼기 3은 4예요. // Now multiply and divide from the left. Two times nine is eighteen, divided by six is three. Finally, seven minus three is four.
? 12 나누기 2 곱하기 3은 얼마일까요? // What is twelve divided by two times three?
$ 12 ÷ 2 × 3 = 6 × 3 = 18 :: 곱하기와 나누기는 힘이 같아서 왼쪽부터 합니다. 6 곱하기 3, 18이에요. 2 곱하기 3을 먼저 하면 2가 나와 틀려요. // Multiplication and division are equally strong, so go from the left: six times three, eighteen. Doing two times three first gives two, which is wrong.
$ 25 × 104 = 25 × 100 + 25 × 4 = 2600 :: 분배법칙은 계산을 쉽게 해 주는 도구예요. 104를 100과 4로 나누어 25를 각각 곱하면 2500 더하기 100, 암산으로 끝나죠. // The distributive law is a shortcut. Split 104 into 100 and 4, multiply each by twenty-five, and you have 2500 plus 100, all in your head.
$ 17 × 3.6 + 17 × 6.4 = 17 × 10 = 170 :: 거꾸로도 씁니다. 17이 똑같이 곱해져 있으니 묶으면 17 곱하기 10. 순식간이에요. // It works backwards as well. Seventeen appears in both, so pull it out: seventeen times ten. Done in a flash.
: 식을 보면 바로 계산하지 말고, 먼저 순서를 정하고, 묶을 것이 있는지 살펴보세요. // Before calculating, decide on the order and look for something to group.`;
  W.g1u3 = `
# 곱셈·나눗셈 기호 생략
: 수학에서는 자주 쓰는 말을 줄여 써요. 문자가 들어간 식에서는 곱하기 기호가 엑스 글자와 비슷해서 더 헷갈리죠. 그래서 아예 빼기로 약속했습니다. // Mathematicians like shortcuts. With letters around, the times sign looks just like the letter x. So everyone agreed to leave it out.
$ 3 × a = 3a,   a × 3 = 3a :: 규칙 하나. 수는 문자 앞에 써요. a 곱하기 3도 3a입니다. a3이라고 쓰지 않아요. // Rule one: the number goes in front of the letter. A times three is written three a, never a three.
$ b × a × c = abc :: 규칙 둘. 문자는 알파벳 순서로 써요. 모두가 같은 모양으로 쓰면 비교하기 쉬우니까요. // Rule two: letters go in alphabetical order, so everyone writes the same thing in the same way.
$ a × a × b = a^2 b :: 규칙 셋. 같은 문자를 여러 번 곱하면 거듭제곱으로 씁니다. aab라고 쓰지 않고 a의 제곱 b라고 해요. // Rule three: repeated letters become a power. Write a squared b, not a a b.
$ 1 × a = a,   −1 × a = −a :: 규칙 넷. 1은 쓰지 않아요. 한 개라는 것은 말하지 않아도 알 수 있죠. 다만 0.1 곱하기 a는 0.1a예요. 0.1의 1은 생략하지 않습니다. // Rule four: do not write a one. But 0.1 times a stays 0.1 a; that one must not be dropped.
$ x ÷ 5 = {x|5},   (a + b) ÷ 2 = {a + b|2} :: 나누기는 분수로 바꿔요. 괄호로 묶인 것은 통째로 분자에 올라갑니다. // Division becomes a fraction. Anything in brackets goes on top as a whole.
? 그럼 a 나누기 b 곱하기 c는 어떻게 쓸까요? // How would you write a divided by b, times c?
$ a ÷ b × c = a × {1|b} × c = {ac|b} :: 왼쪽부터 차례대로예요. 나누기 b는 b분의 1을 곱하는 것. c는 곱하는 것이니 분자로 가요. c까지 분모에 내리면 틀립니다. // Go from left to right. Dividing by b means times one over b. The c is multiplied, so it goes on top. Sending it to the bottom is a mistake.
$ b × (−3) × a × a = −3a^2 b :: 모두 모아 볼까요? 수 빼기 3을 맨 앞에, a는 두 번이니 제곱, 그다음 b. 빼기 3a 제곱 b입니다. // Put it all together: the number negative three first, then a squared, then b.
: 수, 문자 알파벳 순서, 거듭제곱, 그리고 나누기는 분수. 이 순서로 정리하세요. // Number first, letters in order, powers for repeats, and fractions for division.
# 상황을 식으로
: 외국어를 번역하듯이, 일상의 말을 수학의 말로 번역하는 연습을 해 볼게요. 비결은 바로 식을 쓰지 말고 말로 된 식을 먼저 쓰는 거예요. // Let's practise translating everyday words into maths. The secret is to write a sentence in words first, not to jump straight to symbols.
: 한 자루에 x원인 연필 5자루와 한 권에 y원인 공책 2권을 사고 만 원을 냈어요. 거스름돈은 얼마일까요? // You buy five pencils at x won each and two notebooks at y won each, and pay with 10,000 won. How much change do you get?
: 말로 하면, 거스름돈은 낸 돈 빼기 물건값이에요. 물건값은 연필값 더하기 공책값이고요. // In words: change equals money paid minus the total price, and the price is pencils plus notebooks.
$ 10000 − (5x + 2y) :: 한 자루에 x원이 다섯 자루면 5x. 공책은 2y. 묶어서 빼야 하니 괄호를 씁니다. // Five pencils at x each is five x, and the notebooks are two y. We subtract them together, so use brackets.
$ = 10000 − 5x − 2y :: 괄호를 풀면 둘 다 빼기가 돼요. 답에는 원이라는 단위도 붙여 주세요. // Open the brackets and both are subtracted. Add the unit, won, to your answer.
? 시속 60킬로미터로 x시간 달리면 몇 킬로미터를 갈까요? // At 60 kilometres an hour for x hours, how far do you go?
$ 60 × x = 60x :: 한 시간에 60킬로미터니까 x시간이면 60x. 거리는 속력 곱하기 시간이에요. 헷갈리면 x에 2를 넣어 보세요. 120킬로미터, 말이 되죠. // Sixty each hour, so sixty x. Distance is speed times time. If unsure, try x equal to two: 120 kilometres. That makes sense.
$ x × {20|100} = 0.2x :: 퍼센트는 100으로 나눈다는 뜻이에요. x의 20퍼센트는 0.2x. // Percent means out of a hundred. Twenty percent of x is 0.2 x.
$ x − 0.2x = 0.8x :: 그런데 x원에서 20퍼센트 할인한 값은 0.2x가 아니에요. 그건 깎아 준 돈이죠. 내야 할 돈은 나머지 0.8x입니다. // But the price after a 20 percent discount is not 0.2 x. That is the amount taken off. You pay the remaining 0.8 x.
: 단위도 꼭 맞추세요. 시속이면 시간을 시간 단위로, 센티미터와 미터가 섞였으면 하나로 바꾼 다음 식을 씁니다. // Match the units too. Use hours with kilometres per hour, and change centimetres and metres to one unit before you write.
: 말로 된 식, 문자 넣기, 작은 수로 확인하기. 이 세 단계를 기억하세요. // Words first, then letters, then test with a small number.
# 항, 계수, 차수
: 새로운 게임을 배울 때 카드의 이름부터 익히죠. 식에도 부분마다 이름이 있어요. 이름을 알면 설명을 알아듣기 쉬워집니다. // When you learn a new card game, you learn the names of the cards first. Parts of an expression have names too.
$ 3x − 5 :: 이 식을 더하기로 바꿔 보면 3x 더하기 빼기 5예요. 더해진 덩어리 하나하나를 항이라고 합니다. // Read this as three x plus negative five. Each chunk being added is called a term.
: 그래서 항은 3x와 빼기 5예요. 5가 아니라 빼기 5. 부호는 바로 뒤에 있는 항의 것이니 꼭 함께 데려가세요. // So the terms are three x and negative five, not five. A sign belongs to the term right after it.
: 빼기 5처럼 문자가 없는 항을 상수항이라고 해요. x가 무엇이든 변하지 않고 늘 그대로니까요. // A term with no letter, like negative five, is the constant term. It never changes, whatever x is.
: 3x에서 문자 앞에 곱해진 수 3은 계수입니다. x가 몇 개인지 알려 주는 수예요. // In three x, the number three is the coefficient. It tells you how many x's there are.
? 그럼 빼기 x의 제곱의 계수는 얼마일까요? // What is the coefficient of negative x squared?
$ −x^2 = −1 × x^2,   {x|2} = {1|2}x :: 0이 아니라 빼기 1이에요. 1은 쓰지 않기로 약속해서 숨어 있죠. 2분의 x의 계수도 숨어 있어요. 2분의 1입니다. // It is negative one, not zero. The one is hidden because we agreed not to write it. In x over two, the hidden coefficient is one half.
$ x^2 → 2,   x → 1,   −6 → 0 :: 차수는 문자를 몇 번 곱했는지예요. x의 제곱은 2, x는 1, 상수항은 문자가 없으니 0입니다. // The degree counts how many letters are multiplied. X squared has degree two, x has one, and a constant has zero.
$ −x^2 + {x|2} − 6 :: 식 전체의 차수는 가장 큰 것을 따라가요. 여기서는 2차식이죠. 다 더하는 것이 아닙니다. // The degree of the whole expression is the largest one. Here it is two. We do not add them up.
: 그리고 가장 큰 차수가 1이면 일차식이에요. x가 분모에 있는 x분의 1은 다항식이 아니니 일차식도 아닙니다. // If the largest is one, it is a linear expression. One over x, with x at the bottom, is not a polynomial, so it is not linear.
: 항은 부호까지, 계수는 숨은 1까지, 차수는 가장 큰 것. // Terms include their signs, coefficients include hidden ones, and the degree is the largest.
# 동류항끼리 계산
: 필통에 연필 4자루와 지우개 7개가 있어요. 합쳐서 연필지우개 11개라고 하지는 않죠. 같은 종류끼리만 셀 수 있습니다. // You have four pencils and seven erasers. You would not say eleven pencil-erasers. We count only things of the same kind.
: 식에서 같은 종류란 문자와 차수가 모두 같은 항이에요. 이것을 동류항이라고 부릅니다. // In algebra, the same kind means the same letter and the same power. These are like terms.
$ 4x,  −6x   /   7,  1 :: 4x와 빼기 6x는 x끼리 같고, 7과 1은 상수항끼리 같아요. 하지만 x와 x의 제곱은 차수가 다르니 다른 종류입니다. // Four x and negative six x match, and seven and one are both constants. But x and x squared have different powers, so they do not match.
$ 4x + 7 − 6x + 1 = (4 − 6)x + (7 + 1) :: 같은 것끼리 모아요. 이동할 때는 앞의 부호를 꼭 데리고 갑니다. // Bring matching ones together, and always move each term with the sign in front of it.
$ = −2x + 8 :: 4개에서 6개를 빼면 빼기 2개, 그래서 빼기 2x. 수끼리는 8. 여기서 끝이에요. 6x라고 합치면 연필지우개가 되고 말아요. // Four take away six is negative two, so negative two x. The numbers make eight. Stop here. Combining further would give you pencil-erasers.
$ 2(3x − 1) = 6x − 2 :: 괄호 앞에 수가 있으면 안에 있는 모두에게 곱해 줘요. // If there is a number before a bracket, multiply everyone inside.
? 괄호 앞에 빼기만 있으면 어떻게 할까요? // What if there is only a minus sign before it?
$ −(2x − 5) = −2x + 5 :: 빼기 1을 곱한다는 뜻이에요. 그래서 안의 부호가 모두 바뀝니다. 뒤에 있는 5의 부호까지 바꾸는 것을 잊지 마세요. // It means times negative one, so every sign inside flips. Do not forget the second one.
$ (5x + 3) − (2x − 5) = 5x + 3 − 2x + 5 = 3x + 8 :: 직접 해 볼까요. 괄호를 풀고, 모으고, 계산하면 3x 더하기 8입니다. // Try it: open the brackets, gather, and calculate. Three x plus eight.
: 확인하고 싶으면 x에 1을 넣어 보세요. 처음 식은 8 빼기 빼기 3으로 11, 마지막 식도 11. 같으니 맞았습니다. // To check, let x be one. The first line gives eight minus negative three, eleven. The last also gives eleven. It matches.
# 바르게 계산한 식 구하기
: 덧셈을 해야 하는데 실수로 뺄셈을 했어요. 이미 틀린 답만 남아 있다면 바른 답을 찾을 수 있을까요? 탐정처럼 거꾸로 추적하면 됩니다. // Someone added when they should have subtracted, and only the wrong answer is left. Can we find the right one? Yes, by working backwards like a detective.
: 문제예요. 어떤 식에서 3x 빼기 2를 빼야 하는데, 잘못해서 더했더니 5x 더하기 1이 되었습니다. // The case: from some expression, you should subtract three x minus two. By mistake it was added, and the result was five x plus one.
$ A + (3x − 2) = 5x + 1 :: 모르는 어떤 식을 A라고 할게요. 그리고 일어난 일을 그대로 써요. 틀린 계산이라도 실제로 한 일이니까요. // Call the unknown expression A, and write down what really happened, even though it was a mistake.
$ A = 5x + 1 − (3x − 2) :: 더해서 나온 것이니 되돌리려면 빼면 되죠. 괄호를 꼭 써 주세요. // It was added, so undo it by subtracting. Be sure to use brackets.
$ A = 5x + 1 − 3x + 2 = 2x + 3 :: 부호를 바꾸며 풀면 A는 2x 더하기 3. 이제 원래의 식을 찾았어요. // Change the signs as you open them. A is two x plus three. We have found the original.
? 그럼 이것이 답일까요? // Is this the answer?
: 아직이에요. 문제는 바르게 계산한 결과를 물었죠. A를 구하고 멈추는 실수가 정말 많아요. // Not yet. The question asks for the correct result. Many people stop at A.
$ (2x + 3) − (3x − 2) = −x + 5 :: 이제 원래 하려던 대로 뺍니다. 2x 더하기 3 빼기 3x 더하기 2, 빼기 x 더하기 5예요. // Now do what was intended: subtract. Two x plus three minus three x plus two gives negative x plus five.
: 확인도 해 봐요. A에 3x 빼기 2를 더하면 5x 더하기 1, 문제의 틀린 답과 똑같죠. 그러면 A는 맞게 찾은 거예요. // Check: A plus three x minus two is five x plus one, exactly the wrong answer in the story. So A is right.
: 틀린 계산을 그대로 쓰고, 되돌려서 A를 찾고, 바르게 다시. 세 단계를 끝까지 가야 합니다. // Write the wrong step, undo it to find A, then do it properly. Go all the way through.`;
  W.g1u4 = `
# 방정식과 항등식
: 내가 생각한 수에 2를 더하면 5가 돼. 무슨 수일까? 이런 수수께끼를 식으로 쓴 것이 방정식이에요. // I am thinking of a number. Add two and you get five. What is it? A riddle like this, written in symbols, is an equation.
$ x + 2 = 5 :: x에 3을 넣으면 맞고, 4를 넣으면 틀리죠. 이렇게 x의 값에 따라 참이 되기도 거짓이 되기도 하는 등식이 방정식입니다. // Three makes it true, and four makes it false. An equality that is true for some values and false for others is an equation.
: 참이 되게 하는 값을 해 또는 근이라고 해요. 이 방정식의 해는 3입니다. 방정식을 푼다는 말은 이 값을 찾는다는 뜻이에요. // The value that makes it true is the solution, or root. Here it is three. Solving means finding that value.
$ 2(x + 1) = 2x + 2 :: 그런데 이 식은 좀 이상해요. 1을 넣으면 4는 4, 10을 넣으면 22는 22. 무엇을 넣어도 맞아요. // But this one is odd. Put in one: four equals four. Put in ten: twenty-two equals twenty-two. Everything works.
: 왼쪽을 풀어 보면 오른쪽과 똑같으니 당연하죠. 이렇게 언제나 참인 등식을 항등식이라고 해요. 항상 같다는 뜻입니다. // Open the left side and it is identical to the right. An equality that is always true is called an identity.
? 3x 빼기 2는 x. 이것은 방정식일까요, 항등식일까요? // Three x minus two equals x. Is it an equation or an identity?
$ x = 1:  3 − 2 = 1 ✓     x = 2:  6 − 2 = 4 ✗ :: 1을 넣으면 맞는데 2를 넣으면 4와 2라서 틀려요. 하나라도 틀리는 값이 있으니 방정식입니다. // One works: it gives one on both sides. Two fails: four against two. Since some value fails, it is an equation.
: 조심하세요. 한두 개 맞았다고 항등식이라고 하면 안 돼요. 확실히 알려면 양쪽을 정리해서 똑같은 식인지 보아야 합니다. // Be careful: one or two successes do not make an identity. To be sure, simplify both sides and see if they are the same.
$ ax + 3 = 5x + b   →   a = 5,  b = 3 :: 항등식이 되려면 양쪽의 모양이 똑같아야 해요. 그래서 x의 계수끼리 같고, 상수항끼리 같습니다. // For an identity, both sides must match exactly: equal coefficients of x and equal constants.
: 어떤 값에서만 참이면 방정식, 언제나 참이면 항등식. // True for some values, an equation. True for all, an identity.
# 등식의 성질
: 양팔저울이 평평하게 균형을 잡고 있어요. 한쪽에만 사과를 올리면 기울어지죠. 균형을 지키려면 양쪽에 똑같이 해 주어야 합니다. 등호가 바로 저울이에요. // A balance scale sits level. Put an apple on one side only and it tips. To keep it level, do the same to both sides. An equals sign is a balance.
$ a = b   →   a + c = b + c,   a − c = b − c :: 양쪽에 같은 수를 더해도, 빼도 균형은 그대로예요. // Add the same to both sides, or subtract the same, and it stays level.
$ a × c = b × c,   {a|c} = {b|c}  (c ≠ 0) :: 같은 수를 곱하거나 나누어도 마찬가지입니다. 단, 0으로 나누는 것만은 안 돼요. // Multiplying or dividing both sides by the same number is fine too, except for dividing by zero.
? 왜 0은 안 될까요? // Why not zero?
$ 0 × 1 = 0 × 2 :: 0 곱하기 1과 0 곱하기 2는 둘 다 0으로 같아요. 그런데 양쪽을 0으로 나눠도 된다면 1과 2가 같다는 이상한 결론이 나오죠. 그래서 금지입니다. // Zero times one equals zero times two. If we could divide by zero, we would conclude that one equals two! So it is forbidden.
: 이제 이 성질로 방정식을 풀어 봐요. 목표는 언제나 저울 한쪽에 x만 남기는 거예요. // Now let's use this to solve. The goal is always to leave x alone on one side.
$ x − 4 = 9   →   x − 4 + 4 = 9 + 4   →   x = 13 :: x에서 4를 뺀 상태니까 양쪽에 4를 더해 주면 됩니다. x는 13. // Four has been taken from x, so add four to both sides. X is thirteen.
$ {x|3} = 5   →   {x|3} × 3 = 5 × 3   →   x = 15 :: 3으로 나뉘어 있으면 양쪽에 3을 곱해요. x는 15. 언제나 일어난 일을 반대로 되돌리는 거예요. // It has been divided by three, so multiply both sides by three. X is fifteen. We always undo what was done.
: 한쪽만 바꾸면 저울이 기울어져요. 양쪽에 똑같이, 이 말만 기억하면 방정식은 틀리지 않습니다. // Change only one side and the scale tips. Do the same to both sides, and you cannot go wrong.
# 이항
: 양쪽에 같은 수를 더하고 빼는 과정을 매번 쓰면 길어지죠. 이것을 줄여 쓰는 방법이 이항이에요. // Writing the same addition on both sides every time gets long. Moving a term across is the short way.
$ x − 5 = 3   →   x − 5 + 5 = 3 + 5 :: 빼기 5를 없애려고 양쪽에 5를 더했어요. 왼쪽의 빼기 5와 더하기 5는 사라집니다. // To remove the minus five, we add five to both sides. On the left, minus five and plus five cancel.
$ x = 3 + 5 = 8 :: 처음과 끝만 보면, 왼쪽에 있던 빼기 5가 오른쪽으로 건너가면서 더하기 5가 된 것처럼 보이죠. 그래서 건너가면 부호가 바뀐다고 하는 거예요. // Look at just the first and last lines: the minus five seems to cross over and become plus five. That is why we say the sign changes when a term crosses.
: 마술이 아니라 양쪽에 똑같이 더한 것을 줄여 쓴 것뿐입니다. // It is not magic, only a shortened form of adding the same to both sides.
$ 5x − 8 = 2x + 7 :: x가 양쪽에 다 있네요. x가 있는 항은 왼쪽으로, 수는 오른쪽으로 모아요. // Here x is on both sides. Bring the x terms to the left and the numbers to the right.
$ 5x − 2x = 7 + 8   →   3x = 15 :: 2x는 건너가서 빼기 2x, 빼기 8은 건너가서 더하기 8. 정리하면 3x는 15예요. // Two x crosses and becomes minus two x. Minus eight crosses and becomes plus eight. So three x equals fifteen.
? 이제 3을 옮기면 빼기 3이 될까요? // Now if we move the three, does it become minus three?
$ x = {15|3} = 5 :: 아니에요. 3은 더해진 것이 아니라 x에 곱해져 있죠. 곱한 것을 되돌리려면 나눠야 해요. x는 5입니다. // No. The three is not added; it is multiplied. To undo that, divide. X is five.
$ 5 × 5 − 8 = 17,   2 × 5 + 7 = 17 :: 확인하면 양쪽 모두 17. 정답이에요. // Check: both sides are seventeen. Correct.
: 더해진 항은 부호를 바꿔 옮기고, 곱해진 수는 나눈다. 둘을 구별하는 것이 핵심입니다. // Added terms cross with a changed sign; multiplied numbers are divided away. Telling them apart is the key.
# 푸는 순서
: 요리할 때 재료 손질을 먼저 하듯이, 복잡한 방정식도 손질부터 하면 쉬워져요. 순서를 하나씩 익혀 봅시다. // In cooking you prepare the ingredients first. Messy equations are the same: tidy up, then solve.
$ 2(3x − 1) = 4x + 8 :: 먼저 괄호가 보이네요. 분배법칙으로 풀어 줍니다. // First there is a bracket. Open it with the distributive law.
$ 6x − 2 = 4x + 8 :: 2를 3x에도, 빼기 1에도 곱해요. 그래서 빼기 2가 됩니다. // Two multiplies the three x and also the negative one, giving minus two.
$ 6x − 4x = 8 + 2   →   2x = 10   →   x = 5 :: x는 왼쪽, 수는 오른쪽. 2x는 10, 2로 나누면 5예요. // X terms left, numbers right. Two x is ten, so x is five.
$ {x|2} − {x|3} = 1 :: 분수가 있으면 괄호보다 먼저 없애는 것이 편해요. 분모 2와 3의 최소공배수 6을 양쪽에 곱합니다. // If there are fractions, clear them first. Multiply both sides by six, the least common multiple of two and three.
$ 3x − 2x = 6   →   x = 6 :: 모든 항에 곱해야 해요. 오른쪽의 1도 6이 되죠. 여기에 곱하는 것을 잊는 실수가 가장 많습니다. // Multiply every term. The one on the right becomes six. Forgetting that is the most common error.
? 0.3x 더하기 0.5는 1.4에서는 무엇을 곱하면 좋을까요? // For 0.3 x plus 0.5 equals 1.4, what would you multiply by?
$ 3x + 5 = 14   →   3x = 9   →   x = 3 :: 10을 곱하면 소수가 사라져요. 3x 더하기 5는 14, x는 3입니다. // Ten clears the decimals. Three x plus five is fourteen, so x is three.
: 마지막은 확인이에요. 구한 값을 처음 식에 넣어서 양쪽이 같은지 보세요. 여기까지 해야 완성입니다. // Finish with a check: put the value into the original equation and see that both sides agree.
: 정수로 만들기, 괄호 풀기, 이항, 나누기, 확인. 이 다섯 걸음이에요. // Clear fractions, open brackets, move terms, divide, check. Five steps.
# 활용 문제의 식
: 문장으로 된 문제는 길어서 겁이 나죠. 하지만 하는 일은 늘 같아요. 같은 양을 두 가지 방법으로 말하고, 등호로 잇는 것입니다. // Word problems look scary because they are long. But the job is always the same: say one quantity in two ways and join them with an equals sign.
: 연속하는 세 홀수의 합이 57이에요. 가장 큰 수는 무엇일까요? // Three consecutive odd numbers add to fifty-seven. What is the largest?
$ x − 2,  x,  x + 2 :: 홀수는 2씩 커지니까 가운데를 x라고 하면 앞은 x 빼기 2, 뒤는 x 더하기 2예요. 가운데를 x로 놓는 것이 요령입니다. // Odd numbers go up by two. Call the middle one x, and the others are x minus two and x plus two. Choosing the middle is a handy trick.
$ (x − 2) + x + (x + 2) = 57   →   3x = 57   →   x = 19 :: 더하면 빼기 2와 더하기 2가 사라져서 3x만 남아요. x는 19. // Adding, the minus two and plus two cancel, leaving three x. So x is nineteen.
? 그럼 답은 19일까요? // So is the answer nineteen?
$ 19 + 2 = 21 :: 물어본 것은 가장 큰 수였죠. 21입니다. 17, 19, 21을 더하면 57, 맞아요. 마지막에 무엇을 물었는지 꼭 다시 읽으세요. // The question asked for the largest, so twenty-one. Seventeen, nineteen and twenty-one add to fifty-seven. Always reread the question at the end.
: 사탕을 나누어 주는 문제는 어떨까요? 한 명에게 4개씩 주면 3개가 남고, 5개씩 주면 2개가 모자란다. 학생은 몇 명일까요? // How about sharing candies? Four each leaves three over; five each is two short. How many students are there?
$ 4x + 3 = 5x − 2   →   x = 5 :: 학생을 x명이라고 하면, 사탕의 수를 두 가지로 쓸 수 있어요. 4x 더하기 3, 그리고 5x 빼기 2. 같은 사탕이니 등호로 이어요. 5명이고 사탕은 23개입니다. // Let there be x students. The number of candies is four x plus three, and also five x minus two. Same candies, so set them equal. Five students and twenty-three candies.
$ {x|3} + {x|6} = 2   →   x = 4 :: 갈 때는 시속 3킬로미터, 올 때는 시속 6킬로미터로 모두 2시간이 걸렸다면, 시간은 거리 나누기 속력이니까 이렇게 쓰죠. 한쪽 길은 4킬로미터예요. // Walk out at three kilometres an hour, back at six, two hours in total. Time is distance over speed, so this is the equation. One way is four kilometres.
: 구하는 것을 x로, 같은 양을 두 가지로, 풀고 나서 질문에 맞게 답하기. // Name the unknown, write one quantity in two ways, solve, and answer what was asked.`;
  W.g1u5 = `
# 좌표평면
: 영화관에서 자리를 찾을 때 몇 번째 줄, 몇 번 자리, 이렇게 두 가지를 알아야 하죠. 평면 위의 점도 수 두 개면 정확히 찾을 수 있어요. // To find your seat in a cinema you need two facts: the row and the number. A point on a plane is found with two numbers as well.
: 가로로 놓인 수직선을 x축, 세로로 놓인 수직선을 y축이라고 해요. 둘이 만나는 곳이 원점, 0 콤마 0입니다. // The horizontal number line is the x-axis and the vertical one is the y-axis. They cross at the origin, zero comma zero.
$ (4, −1) :: 앞의 수는 옆으로, 뒤의 수는 위아래로 가라는 뜻이에요. 원점에서 오른쪽으로 4, 아래로 1. 거기가 이 점입니다. // The first number says how far sideways, the second how far up or down. From the origin go right four, then down one.
: 순서가 바뀌면 완전히 다른 곳이에요. 건물에 먼저 들어간 다음 엘리베이터를 탄다고 기억하세요. 옆으로 먼저, 위아래는 나중. // Swap them and you land somewhere else. Remember: walk into the building first, then take the elevator.
: 두 축은 평면을 네 방으로 나눠요. 오른쪽 위가 제1사분면, 거기서 시계 반대 방향으로 제2, 제3, 제4사분면입니다. // The axes divide the plane into four rooms, called quadrants. The upper right is the first, and we count counterclockwise.
$ (+, +),  (−, +),  (−, −),  (+, −) :: 부호만 보면 방을 알 수 있어요. 둘 다 양수면 1, 앞만 음수면 2, 둘 다 음수면 3, 뒤만 음수면 4. // The signs tell you the room. Both positive, one. First negative, two. Both negative, three. Second negative, four.
? 그럼 0 콤마 3은 몇 사분면일까요? // Which quadrant is zero comma three in?
$ (0, 3) :: 어느 방도 아니에요. 옆으로 0이니 y축 위에 있죠. 벽 위에 서 있는 셈이에요. 축 위의 점은 사분면에 속하지 않습니다. // None of them. It moved zero sideways, so it sits on the y-axis, right on the wall. Points on an axis belong to no quadrant.
: 그래서 x축 위의 점은 높이가 0이니 y좌표가 0, y축 위의 점은 x좌표가 0이에요. // So a point on the x-axis has height zero, and a point on the y-axis has x equal to zero.
: 옆으로 먼저, 위아래는 나중. 부호를 보면 방을 안다. // Sideways first, then up or down, and the signs tell you the room.
# 대칭인 점
: 거울 앞에 서면 나와 똑같은 모습이 반대쪽에 보이죠. 점도 축을 거울로 삼아 비춰 볼 수 있어요. // Stand before a mirror and your twin appears on the other side. We can reflect points too, using an axis as the mirror.
$ (3, 2) → (3, −2) :: 호수에 비친 산처럼 x축을 거울로 삼아 볼게요. 위에 있던 것이 아래로 가니 높이 2가 빼기 2가 되고, 옆 위치 3은 그대로입니다. // Use the x-axis as a mirror, like a mountain reflected in a lake. Up becomes down, so height two becomes negative two, while the sideways position stays three.
: 그래서 x축에 대해 대칭이면 y의 부호가 바뀌어요. x축이라는 말에 x를 바꾸면 안 됩니다. 이름이 들어간 것은 그대로 둔다고 기억하세요. // So reflecting in the x-axis changes the sign of y. Do not change x just because of its name. The one that is named stays the same.
$ (3, 2) → (−3, 2) :: y축을 거울로 하면 오른쪽 것이 왼쪽으로 가요. x의 부호만 바뀌고 높이는 그대로예요. // With the y-axis as the mirror, right becomes left. Only x changes sign.
$ (3, 2) → (−3, −2) :: 원점에 대한 대칭은 두 번 비추는 것과 같아요. 원점을 지나 똑같은 거리만큼 반대편으로 가니 둘 다 부호가 바뀝니다. // Symmetry about the origin is like reflecting twice. You pass through the origin to the opposite side, so both signs change.
? 점 빼기 4 콤마 7을 x축에 대해 대칭이동하면 어디일까요? // Where does negative four comma seven go when reflected in the x-axis?
$ (−4, 7) → (−4, −7) :: x는 그대로 빼기 4, y만 바뀌어 빼기 7. 이미 음수인 수도 바뀌지 않는 쪽이면 그대로 둬야 해요. // X stays negative four, and y becomes negative seven. A number that is already negative stays that way unless it is the one that changes.
: 두 점이 y축에 대해 대칭이라면 높이가 같고 x는 부호만 반대라는 뜻이에요. // If two points mirror each other in the y-axis, their heights are equal and their x values are opposites.
$ (a, 5),  (−2, b)   →   a = 2,  b = 5 :: 그러니 a는 빼기 2의 반대인 2, b는 높이가 같아야 하니 5입니다. // So a is the opposite of negative two, which is two, and b must equal the same height, five.
: 헷갈리면 종이에 찍어 보세요. 거울 그림을 떠올리면 외울 필요가 없어요. // If you are unsure, plot it. Picture the mirror and there is nothing to memorize.
# 정비례
: 한 자루에 500원인 연필을 사면 두 자루에 1000원, 세 자루에 1500원이에요. 개수가 두 배, 세 배가 되면 값도 똑같이 두 배, 세 배. 이런 관계가 정비례입니다. // If one pencil costs 500 won, two cost 1000 and three cost 1500. Double the number and the price doubles; triple it and the price triples. That is direct proportion.
$ {500|1} = {1000|2} = {1500|3} = 500 :: 값을 개수로 나누면 언제나 500이에요. y 나누기 x가 변하지 않는 것, 이것이 정비례의 표시입니다. // Divide price by number and you always get 500. A constant y over x is the mark of direct proportion.
$ y = ax :: 그 변하지 않는 수를 a라고 하면, y는 a 곱하기 x. 정비례의 식은 언제나 이 모양이에요. // Call that constant a, and y equals a times x. The formula always looks like this.
? 기본요금이 3000원이고 1킬로미터마다 1000원씩 더 내는 택시 요금은 거리에 정비례할까요? // A taxi charges 3000 won to start plus 1000 for each kilometre. Is the fare directly proportional to distance?
$ 4000,  5000 :: 1킬로미터면 4000원, 2킬로미터면 5000원. 거리는 두 배인데 요금은 두 배가 아니죠. 함께 커진다고 모두 정비례는 아니에요. // One kilometre costs 4000 and two cost 5000. The distance doubled, but the fare did not. Growing together is not enough.
$ −6 = a × 4   →   a = −{3|2} :: 문제를 풀어 볼게요. y가 x에 정비례하고 x가 4일 때 y는 빼기 6. 식에 넣으면 a는 빼기 2분의 3이에요. // Let's solve one. Y is proportional to x, and when x is four, y is negative six. So a is negative three halves.
$ y = −{3|2} × (−10) = 15 :: 이제 x가 빼기 10이면 y는 15. a만 찾으면 무엇이든 구할 수 있어요. // Now if x is negative ten, y is fifteen. Once you have a, you can find anything.
: 그래프는 언제나 원점을 지나는 직선이에요. 0개를 사면 0원이니까요. a가 양수면 오른쪽 위로, 음수면 오른쪽 아래로 갑니다. // Its graph is always a straight line through the origin, because zero pencils cost zero. Positive a rises to the right; negative a falls.
: 나누어서 일정하면 정비례, 원점을 지나는 직선. // If dividing gives a constant, it is direct proportion, a line through the origin.
# 반비례
: 피자 한 판이 12조각이에요. 두 명이 먹으면 6조각씩, 세 명이면 4조각씩, 네 명이면 3조각씩. 사람이 늘수록 내 몫은 줄어들죠. // A pizza has twelve slices. Two people get six each, three get four, four get three. The more people, the smaller your share.
$ 2 × 6 = 3 × 4 = 4 × 3 = 12 :: 그런데 사람 수와 몫을 곱하면 언제나 12예요. 피자의 크기가 정해져 있으니까요. 곱이 일정한 것이 반비례의 표시입니다. // But people times share is always twelve, because the pizza is fixed. A constant product is the mark of inverse proportion.
$ xy = a   →   y = {a|x} :: 곱이 a로 일정하니 y는 x분의 a예요. x가 두 배면 y는 절반, 세 배면 3분의 1이 됩니다. // The product is a, so y equals a over x. Double x and y halves; triple x and y becomes a third.
: 줄어든다고 모두 반비례는 아니에요. 양초가 1분에 1센티미터씩 짧아지는 것은 줄어들지만 곱이 일정하지 않으니 반비례가 아닙니다. // Not everything that shrinks is inverse proportion. A candle losing one centimetre a minute shrinks, but the product is not constant.
$ −3 × 8 = −24   →   y = −{24|x} :: x가 빼기 3일 때 y가 8이라면, 곱해서 a는 빼기 24. 바로 식이 나와요. // If y is eight when x is negative three, multiply: a is negative twenty-four. There is the formula.
? x가 6이면 y는 얼마일까요? // What is y when x is six?
$ 6 × y = −24   →   y = −4 :: 곱이 빼기 24가 되어야 하니 빼기 4입니다. // The product must be negative twenty-four, so y is negative four.
: 그래프는 매끄럽게 휘어진 곡선 두 개예요. x가 아주 커져도 y는 0에 가까워질 뿐 0이 되지는 않아요. 피자를 백만 명이 나눠도 가루 하나는 받잖아요. // The graph is a pair of smooth curves. Even for a huge x, y only gets close to zero, never reaching it. Share a pizza with a million people and each still gets a crumb.
: 그리고 x에 0은 넣을 수 없어요. 0으로 나눌 수 없으니까요. 그래서 곡선은 축에 닿지 않고, 점들을 자로 이어도 안 됩니다. // And x can never be zero, since we cannot divide by zero. So the curves never touch the axes. Do not join the points with a ruler.
: 곱해서 일정하면 반비례, 축에 닿지 않는 두 곡선. // If multiplying gives a constant, it is inverse proportion: two curves that never touch the axes.
# 그래프 해석하기
: 그래프는 그림으로 된 이야기예요. 말이 하나도 없어도, 읽는 법만 알면 무슨 일이 있었는지 알 수 있습니다. // A graph is a story told in a picture. Without a single word, it can tell you what happened, if you know how to read it.
: 가장 먼저 할 일은 두 축의 이름을 읽는 거예요. 가로가 시간이고 세로가 집에서 떨어진 거리라고 해 볼게요. // First, read the names of the axes. Suppose the horizontal axis is time and the vertical one is distance from home.
$ ↗ :: 오른쪽 위로 올라가면 시간이 지날수록 거리가 늘어난다, 집에서 멀어지고 있다는 뜻이에요. // Rising to the right means the distance grows with time: you are moving away from home.
$ → :: 평평하면 시간은 가는데 거리가 그대로예요. 어딘가에 멈춰 있는 거죠. 평평한 길을 걷는다는 뜻이 아니에요. // Flat means time passes but the distance does not change. You are staying somewhere. It does not mean walking on a flat road.
$ ↘ :: 내려가면 거리가 줄어드니 집으로 돌아오고 있어요. 언덕을 내려가는 것이 아닙니다. 그래프는 길의 모양이 아니라 양의 변화를 그린 거예요. // Falling means the distance shrinks, so you are coming home. It is not going downhill. A graph shows how an amount changes, not the shape of the road.
? 두 부분이 모두 올라가는데 한쪽이 더 가파르다면 무슨 뜻일까요? // Two parts both rise, but one is steeper. What does that mean?
: 같은 시간에 더 멀리 갔다는 뜻이니 더 빨리 움직인 거예요. 걷다가 뛰었을 수도 있겠죠. // More distance in the same time, so you moved faster. Perhaps you started to run.
$ 600 m ÷ 20 min = 30 m/min || 600 m ÷ 20 min = 30 m/min :: 빠르기를 구하려면 칸을 세어 실제 값으로 바꿔요. 20분 동안 600미터를 돌아왔다면 1분에 30미터입니다. 한 칸이 얼마인지 먼저 확인하는 것이 중요해요. // For the speed, turn the squares into real values. If you came back 600 metres in 20 minutes, that is 30 metres per minute. Check first what one square stands for.
: 물통에 물을 채우는 문제도 같아요. 그릇이 좁은 곳은 물이 빨리 차올라 가파르고, 넓은 곳은 천천히 차서 완만해요. // Filling a container works the same way. Where it is narrow, the level rises fast and the graph is steep; where it is wide, it rises slowly.
: 축을 읽고, 오르내림을 보고, 가파른 정도로 빠르기를 읽는다. 이 순서면 어떤 그래프든 이야기로 바꿀 수 있어요. // Read the axes, look for rises and falls, then use the steepness for speed. In that order, any graph becomes a story.`;
})(typeof window !== 'undefined' ? window : globalThis);
