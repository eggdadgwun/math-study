/* 중3 심화 카드. 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.deepText;

  W.g3u1 = `
# 4000년 전 점토판의 √(2) // The √(2) on a 4000-year-old clay tablet
@ nl; 1.3;1.52;0.05; c1.41421 c1.5 o1.33333; n1.33333:{4|3}; n1.5:{3|2}; n1.41421:√(2) :: {3|2} 과 {4|3} 의 한가운데가 √(2)에 아주 가깝다 // Halfway between {3|2} and {4|3} is very close to √(2)
k 3,4
~ 옛 바빌로니아 사람들은 √(2)를 소수점 아래 다섯 자리까지 알고 있었어요. 계산기도 소수도 없이 어떻게 했을까요? // The ancient Babylonians knew √(2) to five decimal places. With no calculator and no decimals, how did they do it?
? {3|2} 에서 시작해 분수만으로 √(2)에 가까운 수를 구하고, 얼마나 가까운지 제곱해서 확인하세요. // Start from {3|2} and use only fractions to get close to √(2). Square your answer to see how close it is.
- 넓이가 2인 직사각형의 한 변이 {3|2} 이면 다른 변은 2 ÷ {3|2} 이다 // If a rectangle of area 2 has one side {3|2}, the other is 2 ÷ {3|2}
- √(2)는 두 변 사이에 있으니 평균을 낸다 // √(2) lies between the two sides, so take their average
- 새 값으로 한 번 더 한다 // Do it again with the new value
> 2 ÷ {3|2} = {4|3} :: 다른 변 // The other side
> ({3|2} + {4|3}) ÷ 2 = {17|12} :: 두 변의 평균 // The average of the sides
> ({17|12})^2 = {289|144} = 2 + {1|144} :: 벌써 아주 가깝다 // Already very close
> ({17|12} + {24|17}) ÷ 2 = {577|408} :: 한 번 더. 2 ÷ {17|12} = {24|17} // Once more: 2 ÷ {17|12} = {24|17}
^ {577|408} = 1.4142156…이고 √(2) = 1.4142135…예요. 다섯 자리까지 같아요. // {577|408} = 1.4142156… and √(2) = 1.4142135…. They agree to five places.
? 같은 방법으로 2에서 시작해 √(3)에 가까운 분수를 두 번 구하세요. // Use the same method twice, starting from 2, to approximate √(3).
> (2 + {3|2}) ÷ 2 = {7|4}
> ({7|4} + {12|7}) ÷ 2 = {97|56} :: 약 1.73214. √(3)은 1.73205… // About 1.73214, while √(3) is 1.73205…
? 이렇게 구한 분수가 √(2)와 정확히 같아질 수 없는 까닭은? // Why can none of these fractions ever equal √(2)?
> {p|q} 의 제곱이 2 → p^2 = 2q^2 || ({p|q})^2 = 2 → p^2 = 2q^2
> 2의 개수: 왼쪽은 짝수, 오른쪽은 홀수 || Factors of 2: even on the left, odd on the right :: 소인수분해하면 양쪽이 같을 수 없다. √(2)는 무리수이다 // The prime factorizations cannot match, so √(2) is irrational
! {17|12} 의 제곱이 거의 2이니 √(2) = {17|12} :: ({17|12})^2은 2보다 {1|144} 크다. 가깝지만 같지 않다 // The square of {17|12} is almost 2, so √(2) = {17|12} :: ({17|12})^2 is {1|144} more than 2. Close is not equal
* 모자란 변과 넘치는 변의 평균을 내면 제곱근에 빠르게 다가간다. // Averaging a side that is too short with one that is too long closes in on the root fast.
---
: 사천 년 전 점토판에 정사각형과 대각선이 그려져 있어요. 그 위에 적힌 수가 놀랍도록 정확한 루트 이예요. // A clay tablet from four thousand years ago shows a square and its diagonal, with a startlingly accurate root two written on it.
? 계산기 없이 어떻게 알아냈을까요? // How could anyone find it without a calculator?
: 넓이가 이인 직사각형을 상상해요. 두 변이 똑같아지면 그 변이 바로 루트 이예요. // Imagine a rectangle of area two. When its sides become equal, that side is root two.
$ {3|2} × {4|3} = 2 :: 한 변을 이분의 삼으로 잡으면 다른 변은 삼분의 사. 하나는 길고 하나는 짧아요. // Take one side as three halves. The other must be four thirds. One is too long and one too short.
: 그럼 둘의 평균을 내 볼까요. 정답은 늘 두 변 사이에 있으니까요. // So average them. The answer always lies between the two.
$ {17|12} :: 십이분의 십칠. 제곱하면 이보다 백사십사분의 일만큼 클 뿐이에요. // Seventeen twelfths. Its square is over by only one part in a hundred forty-four.
$ {577|408} :: 한 번만 더 하면 소수점 아래 다섯 자리까지 맞아요. // One more round and five decimal places are right.
: 하지만 아무리 되풀이해도 딱 같아지지는 않아요. 루트 이는 분수로 쓸 수 없는 수니까요. // Yet no number of rounds ever lands on it exactly, because root two is not a fraction.
# 근호 속의 근호 벗기기 // Peeling a root inside a root
@ gr; -0.6,5.4,-1,4.4; =; !; b0,0,3.146,3.146; s1.732,0,1.732,3.146; s0,1.732,3.146,1.732; n0.87,0.87,3; n2.44,2.44,2; n2.44,0.87,√(6); n0.87,2.44,√(6); n0.87,-0.45,√(3); n2.44,-0.45,√(2) :: 한 변이 √(3) + √(2)인 정사각형의 넓이는 5 + 2√(6) // A square of side √(3) + √(2) has area 5 + 2√(6)
k 2,6
~ √(5 + 2√(6))이라는 수를 만났어요. 근호 안에 근호가 또 있네요. 이걸 간단하게 풀 수 있을까요? // You meet √(5 + 2√(6)), a root inside a root. Can it be untangled?
? √(5 + 2√(6))을 근호가 겹치지 않게 나타내세요. // Write √(5 + 2√(6)) without a root inside a root.
- 넓이가 5 + 2√(6)인 정사각형의 한 변을 찾는다고 생각한다 // Think of finding the side of a square with area 5 + 2√(6)
- (√(a) + √(b))^2 = a + b + 2√(ab)와 견준다 // Compare with (√(a) + √(b))^2 = a + b + 2√(ab)
> a + b = 5, ab = 6 :: 합이 5, 곱이 6인 두 수 // Two numbers with sum 5 and product 6
> a = 3, b = 2
> 5 + 2√(6) = (√(3) + √(2))^2
> √(5 + 2√(6)) = √(3) + √(2)
^ 어림값도 맞아요. 1.732 + 1.414 = 3.146이고, 제곱하면 5 + 2√(6)처럼 약 9.90이에요. // The decimals agree: 1.732 + 1.414 = 3.146, whose square is about 9.90, just like 5 + 2√(6).
? √(7 − 2√(10))은? // What is √(7 − 2√(10))?
> a + b = 7, ab = 10 → 5, 2
> √(7 − 2√(10)) = √(5) − √(2) :: 양수가 되도록 큰 쪽을 앞에 쓴다 // Put the larger first so the result is positive
? √(4 + √(12))는? // What is √(4 + √(12))?
> √(12) = 2√(3) :: 먼저 2√ 꼴로 바꾼다 // First make it 2 times a root
> a + b = 4, ab = 3 → 3, 1
> √(4 + √(12)) = √(3) + 1
! √(5 + 2√(6)) = √(5) + √(2√(6)) :: 더하기는 근호 밖으로 나눌 수 없다. √(9 + 16)도 3 + 4가 아니다 // √(5 + 2√(6)) = √(5) + √(2√(6)) :: A root does not split over a sum. √(9 + 16) is not 3 + 4
* 합이 앞의 수, 곱이 근호 안의 수가 되는 두 수를 찾는다. // Find two numbers whose sum is the first number and whose product is the one under the root.
---
: 근호 안에 근호가 또 들어 있는 수예요. 양파처럼 벗겨 볼까요? // Here is a root with another root inside. Let us peel it like an onion.
$ √(5 + 2√(6)) :: 이걸 넓이가 이만큼인 정사각형의 한 변이라고 생각해요. // Think of it as the side of a square with this area.
: 그림처럼 한 변을 루트 삼과 루트 이로 잘라 봐요. // Cut each side into root three and root two, as in the picture.
$ 3 + 2 + 2√(6) :: 큰 정사각형 삼, 작은 정사각형 이, 그리고 루트 육짜리 직사각형 두 개. // One square of three, one square of two, and two rectangles of root six each.
? 모두 더하면 얼마인가요? // What do they add up to?
: 오 더하기 이 루트 육. 딱 우리가 찾던 넓이예요. // Five plus two root six. Exactly the area we wanted.
$ a + b = 5, ab = 6 :: 그러니 할 일은 합이 오, 곱이 육인 두 수를 찾는 것뿐이에요. // So the whole job is to find two numbers with sum five and product six.
: 삼과 이. 인수분해할 때 하던 그 찾기예요. 새로운 문제가 아는 문제로 바뀌었죠. // Three and two. It is the same search you do when factoring. A new problem has turned into an old one.
`;

  W.g3u2 = `
# 연속한 네 수의 곱에 1을 더하면 // Multiply four numbers in a row, then add 1
@ tb; 1·2·3·4 + 1,25,5^2/2·3·4·5 + 1,121,11^2/3·4·5·6 + 1,361,19^2/4·5·6·7 + 1,841,29^2 :: 언제나 제곱수가 된다? // Is it always a perfect square?
k 1,6
~ 이어지는 네 자연수를 곱하고 1을 더해 보세요. 25, 121, 361, 841…. 전부 제곱수예요! // Multiply four natural numbers in a row and add 1. You get 25, 121, 361, 841…. Every one is a perfect square!
? n(n + 1)(n + 2)(n + 3) + 1이 언제나 제곱수임을 보이세요. // Show that n(n + 1)(n + 2)(n + 3) + 1 is always a perfect square.
- 네 수를 둘씩 짝지어 같은 식이 나오게 한다 // Pair the four factors so the same expression appears twice
- 그 식을 한 문자로 바꾼다 // Replace that expression with one letter
> n(n + 3) = n^2 + 3n :: 맨 앞과 맨 뒤 // First with last
> (n + 1)(n + 2) = n^2 + 3n + 2 :: 가운데 둘. n^2 + 3n이 또 나온다 // The middle two: n^2 + 3n appears again
> A(A + 2) + 1 = A^2 + 2A + 1 :: A = n^2 + 3n
> (A + 1)^2 = (n^2 + 3n + 1)^2
^ n = 2이면 4 + 6 + 1 = 11이고, 표의 11^2과 같아요. // With n = 2: 4 + 6 + 1 = 11, matching 11^2 in the table.
? 10 × 11 × 12 × 13 + 1은 어떤 수의 제곱일까요? // 10 × 11 × 12 × 13 + 1 is the square of which number?
> 10^2 + 3 × 10 + 1 = 131
> 131^2 = 17161
? (x + 1)(x + 2)(x + 3)(x + 4) − 24를 인수분해하면? // Factor (x + 1)(x + 2)(x + 3)(x + 4) − 24.
> (x^2 + 5x + 4)(x^2 + 5x + 6) − 24
> A(A + 2) − 24 = (A + 6)(A − 4) :: A = x^2 + 5x + 4
> (x^2 + 5x + 10)(x^2 + 5x) = x(x + 5)(x^2 + 5x + 10)
! 앞에서부터 차례로 n(n + 1), (n + 2)(n + 3)으로 짝짓는다 :: n^2 + n과 n^2 + 5n + 6이 되어 같은 부분이 없다 // Pair them in order: n(n + 1) and (n + 2)(n + 3) :: That gives n^2 + n and n^2 + 5n + 6, with nothing in common
* 짝을 잘 지으면 같은 식이 나타나고, 같은 식은 한 문자로 바꿀 수 있다. // Good pairing makes a repeated expression, and a repeated expression can become one letter.
---
: 일, 이, 삼, 사를 곱하고 일을 더하면 이십오. 오의 제곱이에요. // One times two times three times four, plus one, is twenty-five. That is five squared.
$ 2·3·4·5 + 1 = 121 :: 이번에는 백이십일. 십일의 제곱이네요. // This time a hundred and twenty-one, which is eleven squared.
? 우연이 두 번 이어졌을까요? // Twice in a row, just by luck?
: 문자로 확인해요. 다만 네 개를 한꺼번에 전개하면 너무 복잡하니 짝을 지어요. // Let us check with letters. Expanding all four is messy, so we pair them.
$ n(n + 3) = n^2 + 3n :: 맨 앞과 맨 뒤를 짝지으면 이런 식이 나오고요. // Pair the first with the last and you get this.
$ (n + 1)(n + 2) = n^2 + 3n + 2 :: 가운데 둘을 짝지으면 거의 같은 식이 또 나와요. // Pair the middle two, and nearly the same expression appears.
: 같은 부분을 에이라고 부르면, 에이 곱하기 에이 더하기 이, 거기에 일을 더한 거예요. // Call the common part A. We have A times A plus two, and then plus one.
$ (A + 1)^2 :: 완전제곱식이에요. 그래서 언제나 제곱수일 수밖에 없어요. // A perfect square. So it can never fail.
# n^4 + 4는 언제 소수일까? // When is n^4 + 4 prime?
@ tb; n,1,2,3,4,5/n^4 + 4,5,20,85,260,629/ ,5,2·10,5·17,10·26,17·37 :: n = 1만 소수이고 나머지는 두 수의 곱으로 나뉜다 // Only n = 1 gives a prime. The rest split into two factors
k 1,3,6
~ 1^4 + 4 = 5는 소수예요. n을 아주 크게 하면 또 소수가 나올까요? 18세기 프랑스의 수학자 소피 제르맹의 이름이 붙은 식이 답을 알려 줘요. // 1^4 + 4 = 5 is prime. If n is huge, will a prime appear again? An identity named after the French mathematician Sophie Germain gives the answer.
? n이 자연수일 때 n^4 + 4가 소수인 것은 n = 1일 때뿐임을 보이세요. // Show that for natural numbers n, n^4 + 4 is prime only when n = 1.
- n^4과 4는 모두 제곱이다. 가운데 항만 있으면 완전제곱식이다 // n^4 and 4 are both squares. Only the middle term is missing
- 4n^2을 더하고 다시 뺀다 // Add 4n^2 and take it away again
- A^2 − B^2 꼴로 인수분해한다 // Factor as A^2 − B^2
> n^4 + 4 = (n^4 + 4n^2 + 4) − 4n^2
> (n^2 + 2)^2 − (2n)^2
> (n^2 + 2n + 2)(n^2 − 2n + 2)
> n^2 − 2n + 2 = (n − 1)^2 + 1 :: n > 1이면 1보다 크다. 그러면 1보다 큰 두 수의 곱이다 // For n > 1 it is more than 1, so we have two factors greater than 1
^ n = 3이면 17 × 5 = 85이고, 81 + 4 = 85예요. // With n = 3: 17 × 5 = 85, and 81 + 4 = 85.
? 10004를 소인수분해하세요. // Find the prime factorization of 10004.
> 10^4 + 4 = 122 × 82 :: n = 10을 넣는다 // Put n = 10
> 2 × 61 × 2 × 41 = 2^2 × 41 × 61
? x^4 + x^2 + 1을 인수분해하세요. // Factor x^4 + x^2 + 1.
> (x^4 + 2x^2 + 1) − x^2
> (x^2 + 1)^2 − x^2 = (x^2 + x + 1)(x^2 − x + 1)
! 합 꼴 n^4 + 4는 인수분해되지 않는다 :: 더하고 빼면 제곱의 차가 숨어 있다 // A sum like n^4 + 4 cannot be factored :: Add and subtract, and a difference of squares is hiding inside
* 없는 항은 더하고 다시 빼서 만든다. // When a term is missing, add it and take it away again.
---
: 일의 네제곱 더하기 사는 오. 소수예요. 다음 소수는 언제 나올까요? // One to the fourth plus four is five, a prime. When does the next prime come?
$ 5, 20, 85, 260, 629 :: 이십, 팔십오, 이백육십. 좀처럼 나오지 않아요. // Twenty, eighty-five, two hundred sixty. None so far.
? 충분히 큰 수까지 가면 나올까요? 끝없이 해 볼 수는 없으니 식을 봐요. // Will one show up if we go far enough? We cannot check forever, so look at the formula.
: 네제곱도 제곱이고 사도 제곱이에요. 가운데 항만 있으면 완전제곱식인데요. // The fourth power is a square, and four is a square. Only the middle term is missing.
$ (n^2 + 2)^2 − (2n)^2 :: 그래서 필요한 항을 빌려 왔다가 바로 갚아요. 그러면 제곱의 차가 돼요. // So we borrow the term we need and pay it straight back. That leaves a difference of squares.
$ (n^2 + 2n + 2)(n^2 − 2n + 2) :: 합과 차의 곱으로 갈라졌어요. // And it splits into a sum times a difference.
: 두 번째 인수가 일이 되는 것은 엔이 일일 때뿐이에요. // The second factor equals one only when n is one.
: 그러니 그다음부터는 영원히 소수가 나오지 않아요. 끝없는 확인을 식 하나가 대신했네요. // So after that there is never another prime. One line of algebra did an endless check for us.
`;

  W.g3u3 = `
# 정오각형 속에 숨은 황금비 // The golden ratio inside a regular pentagon
@ gr; -3.6,3.6,-3.1,3.7; =; !; s0,3,2.853,0.927,1.763,-2.427,-1.763,-2.427,-2.853,0.927,0,3; d0,3,1.763,-2.427; d2.853,0.927,-1.763,-2.427; n0,3.35,A; n3.2,1,B; n2.1,-2.7,C; n-2.1,-2.7,D; n-3.2,1,E; n1.35,-0.95,P :: 두 대각선 AC와 BD가 만나는 점 P // Diagonals AC and BD cross at P
k 1,3,4
~ 별 모양을 그리면 정오각형의 대각선이 서로를 잘라요. 그 잘린 길이의 비가 피라미드에도 해바라기에도 있다는 소문난 수, 황금비예요. // Draw a star and the diagonals of a pentagon cut each other. The ratio of the pieces is a famous number, the golden ratio.
? 한 변의 길이가 1인 정오각형의 대각선의 길이 x를 구하세요. // Find the diagonal x of a regular pentagon with side 1.
- 정오각형의 각은 108°, 이등변삼각형의 각을 차례로 구한다 // Each angle is 108°. Work out the angles of the isosceles triangles
- 크기가 다른 닮은 이등변삼각형 두 개를 찾는다 // Find two similar isosceles triangles of different sizes
- 비례식을 이차방정식으로 바꾼다 // Turn the proportion into a quadratic
> ∠BAC = ∠PBC = 36° :: △ABC와 △BPC의 세 각이 36°, 36°, 108° // △ABC and △BPC both have angles 36°, 36°, 108°
> AP = AB = 1, PC = x − 1 :: ∠ABP = ∠APB = 72°이므로 △ABP도 이등변삼각형 // ∠ABP = ∠APB = 72°, so △ABP is isosceles too
> x : 1 = 1 : (x − 1) :: AC : BC = BC : PC
> x^2 − x − 1 = 0
> x = {1 + √(5)|2} :: 약 1.618. x > 0 // About 1.618, since x > 0
^ 1.618에서 1을 빼면 0.618이고, 1 ÷ 1.618도 0.618이에요. // 1.618 − 1 = 0.618, and 1 ÷ 1.618 is 0.618 as well.
? 위에서 구한 x에 대하여 x^3을 ax + b 꼴로 나타내면? // For this x, write x^3 in the form ax + b.
> x^2 = x + 1
> x^3 = x^2 + x = 2x + 1 :: 차수를 계속 낮출 수 있다 // The power can always be brought down
? 1 + 1/(1 + 1/(1 + …))처럼 끝없이 이어지는 분수의 값은? // What is the value of the endless fraction 1 + 1/(1 + 1/(1 + …))?
> x = 1 + {1|x} :: 분모 속에 자기 자신이 들어 있다 // The bottom contains the whole thing again
> x^2 − x − 1 = 0 → x = {1 + √(5)|2}
! x = {1 − √(5)|2} 도 답이다 :: 음수이므로 길이가 될 수 없다 // x = {1 − √(5)|2} is also an answer :: It is negative, so it cannot be a length
* 전체 : 큰 쪽 = 큰 쪽 : 작은 쪽. 이 비례식이 황금비를 만든다. // Whole : larger = larger : smaller. That proportion makes the golden ratio.
---
: 별을 하나 그려 보세요. 정오각형의 대각선 다섯 개가 별이 돼요. // Draw a star. It is just the five diagonals of a regular pentagon.
: 대각선은 변보다 얼마나 길까요? 변을 일, 대각선을 엑스라고 해요. // How much longer is a diagonal than a side? Let the side be one and the diagonal x.
$ 36°, 36°, 108° :: 그림에는 이 각을 가진 이등변삼각형이 큰 것도 있고 작은 것도 있어요. // The picture holds isosceles triangles with these angles, some big and some small.
? 세 각이 같으면 두 삼각형은 어떤 사이일까요? // If the angles match, how are the triangles related?
: 닮음이죠. 그래서 변의 비가 같아요. // They are similar, so their sides are in the same ratio.
$ x : 1 = 1 : (x − 1) :: 대각선 대 변은, 변 대 남은 조각. // Diagonal to side equals side to leftover piece.
$ x^2 − x − 1 = 0 :: 비례식을 풀면 이차방정식이 나타나요. 인수분해가 안 되니 근의 공식을 써요. // The proportion becomes a quadratic. It does not factor, so use the formula.
: 답은 약 일 점 육일팔. 일을 빼도, 일을 이 수로 나누어도 똑같이 영 점 육일팔이 되는 신기한 수예요. // The answer is about one point six one eight. Subtract one, or divide one by it, and either way you get zero point six one eight.
# 근을 구하지 않고 근에 대해 말하기 // Talk about the roots without finding them
@ gr; -1.6,7.6,-4.6,8; P1,-6,5; d3,-4,3,7.4; p1,0; p5,0; o3,0; n0.5,-0.7,p; n5.5,-0.7,q; n4.1,6.4,{p + q|2} :: 두 근의 한가운데가 축이다 // The axis is halfway between the two roots
k 2,4
~ x^2 − 5x + 3 = 0의 두 근은 근호가 들어 있어 지저분해요. 그런데 두 근의 제곱의 합은 깔끔한 정수예요. 근을 구하지 않고 어떻게 알까요? // The roots of x^2 − 5x + 3 = 0 are messy, yet the sum of their squares is a clean whole number. How can we know without finding them?
? x^2 − 5x + 3 = 0의 두 근을 p, q라 할 때 p^2 + q^2을 구하세요. // Let p and q be the roots of x^2 − 5x + 3 = 0. Find p^2 + q^2.
- 두 근이 p, q이면 식은 (x − p)(x − q)이다 // With roots p and q the expression is (x − p)(x − q)
- 전개해서 계수와 견준다 // Expand and compare coefficients
- p^2 + q^2을 합과 곱으로 바꾼다 // Rewrite p^2 + q^2 with the sum and the product
> x^2 − (p + q)x + pq = x^2 − 5x + 3
> p + q = 5, pq = 3 :: 계수에 합과 곱이 적혀 있다 // The coefficients are the sum and the product
> p^2 + q^2 = (p + q)^2 − 2pq
> 25 − 6 = 19
^ 근을 직접 구하면 약 4.303과 0.697. 제곱해서 더하면 약 19가 맞아요. // The roots are about 4.303 and 0.697. Their squares do add to about 19.
? 같은 방정식에서 {1|p} + {1|q} 의 값은? // For the same equation, what is {1|p} + {1|q}?
> {1|p} + {1|q} = {p + q|pq} = {5|3}
? 두 근이 p + 1, q + 1인 이차방정식을 하나 만드세요. (x^2의 계수는 1) // Write a quadratic with roots p + 1 and q + 1 and leading coefficient 1.
> (p + 1) + (q + 1) = 7
> (p + 1)(q + 1) = pq + (p + q) + 1 = 9
> x^2 − 7x + 9 = 0
! x^2 − 5x + 3 = 0에서 두 근의 합은 −5 :: (x − p)(x − q)를 전개하면 x의 계수는 −(p + q)이므로 합은 5이다 // For x^2 − 5x + 3 = 0 the sum of the roots is −5 :: In (x − p)(x − q) the coefficient of x is −(p + q), so the sum is 5
* 계수는 두 근의 합과 곱을 알고 있다. // The coefficients already know the sum and product of the roots.
---
: 이 방정식의 근을 구하면 루트 십삼이 들어 있는 지저분한 수가 나와요. // Solve this equation and you get untidy numbers with root thirteen in them.
$ p^2 + q^2 :: 그런데 두 근을 제곱해서 더하면 딱 십구가 돼요. // Yet square the two roots, add them, and you get exactly nineteen.
? 근을 구하지 않고 알 수 있을까요? // Could we know that without the roots?
$ (x − p)(x − q) = 0 :: 근이 피와 큐라면 방정식은 원래 이 모습이었을 거예요. // If the roots are p and q, the equation must have looked like this.
$ x^2 − (p + q)x + pq :: 전개하면 합과 곱이 계수 자리에 나타나요. // Expand, and the sum and product show up as coefficients.
: 그래서 합은 오, 곱은 삼. 계수만 보고 읽어 낸 거예요. // So the sum is five and the product is three, read straight from the equation.
$ 5^2 − 2 × 3 = 19 :: 제곱의 합은 합의 제곱에서 곱의 두 배를 빼면 돼요. // The sum of squares is the square of the sum, minus twice the product.
: 근호는 한 번도 나오지 않았죠. 이것을 근과 계수의 관계라고 하고, 고등학교에서 계속 쓰게 돼요. // Not one root sign appeared. This link between roots and coefficients will follow you all through high school.
`;

  W.g3u4 = `
# 접시 안테나는 왜 포물선일까? // Why is a satellite dish a parabola?
@ gr; -4.6,4.6,-1.8,6.4; =; !; P0.25,0,0; d-4.6,-1,4.6,-1; p0,1,F; p4,4,P; s0,1,4,4; s4,4,4,-1; o4,-1; n-3,-1.45,y = −1 :: 포물선 위의 점은 F와 아래 직선에서 같은 거리에 있다 // Each point of the parabola is equally far from F and from the lower line
k 1
~ 접시 안테나로 들어온 전파는 어디에 닿든 한 점으로 모여요. 그 점의 이름은 초점이에요. 포물선에 무슨 비밀이 있는 걸까요? // Wherever a signal hits a satellite dish, it bounces to one single point, the focus. What is the secret of the parabola?
? y = {1|4}x^2 위의 모든 점은 점 F(0, 1)과 직선 y = −1에서 같은 거리에 있음을 보이세요. // Show that every point on y = {1|4}x^2 is equally far from F(0, 1) and from the line y = −1.
- 그래프 위의 점을 P(x, y)라 하면 x^2 = 4y이다 // For a point P(x, y) on the graph, x^2 = 4y
- 직선까지의 거리와 PF를 각각 y로 나타낸다 // Write both distances in terms of y
> P에서 직선까지 = y + 1 || P to the line = y + 1
> PF^2 = x^2 + (y − 1)^2 :: 피타고라스 정리 // Pythagoras
> 4y + (y − 1)^2 = y^2 + 2y + 1 :: x^2 = 4y를 넣는다 // Put x^2 = 4y
> PF^2 = (y + 1)^2 → PF = y + 1 :: 두 거리가 같다 // The two distances are equal
^ P(4, 4)에서 PF^2 = 16 + 9 = 25, PF = 5이고 직선까지도 5예요. // At P(4, 4): PF^2 = 16 + 9 = 25, so PF = 5, and the line is also 5 away.
? y = {1|4}x^2에서 F까지의 거리가 10인 점의 좌표는? // Which points of y = {1|4}x^2 are 10 away from F?
> y + 1 = 10 → y = 9
> x^2 = 36 → (6, 9), (−6, 9)
? 지름이 80 cm이고 가운데 깊이가 10 cm인 접시의 초점은 바닥에서 몇 cm 위에 있을까요? (y = ax^2의 초점은 (0, {1|4a})) // A dish is 80 cm across and 10 cm deep. How far above the bottom is its focus? (The focus of y = ax^2 is (0, {1|4a}).)
> 10 = a × 40^2 → a = {1|160}
> {1|4a} = {160|4} = 40 :: 바닥에서 40 cm // 40 cm above the bottom
! 초점은 꼭짓점과 같은 점이다 :: 꼭짓점은 (0, 0)이고 초점은 그보다 위인 (0, 1)이다 // The focus is the vertex :: The vertex is (0, 0) and the focus is above it at (0, 1)
* 포물선은 한 점과 한 직선에서 같은 거리에 있는 점들의 모임이다. // A parabola is all the points equally far from one point and one line.
---
: 지붕 위의 접시 안테나를 옆에서 자르면 포물선이 보여요. 왜 하필 포물선일까요? // Slice a satellite dish and you see a parabola. Why that curve and no other?
: 그림의 점 에프를 초점이라고 해요. 수신기가 달려 있는 자리죠. // Point F in the picture is the focus. That is where the receiver sits.
$ P(4, 4) :: 포물선 위의 이 점에서 두 거리를 재 볼게요. // Let us measure two distances from this point on the curve.
$ 16 + 9 = 25 :: 초점까지는 오. 피타고라스 정리로 나와요. // To the focus it is five, by Pythagoras.
? 아래쪽 직선까지는 얼마일까요? // And down to the line?
: 역시 오예요. 다른 점에서 재도 두 거리는 늘 같아요. // Five again. Try any other point and the two always match.
$ PF = y + 1 :: 문자로 확인해도 두 거리가 똑같이 나와요. // Letters confirm it: the two distances come out the same.
: 그래서 나란히 들어온 전파는 어느 길로 가든 같은 길이를 지나 동시에 초점에 도착해요. 신호가 한곳에서 커지는 거죠. // So signals that arrive side by side all travel the same length and reach the focus together. That is how a weak signal becomes strong.
# 접힌 포물선과 직선이 만나는 횟수 // Counting where a line meets a folded parabola
@ gr; -3.6,3.6,-1,6.4; J-3.2,-2|P1,0,-4; J-2,2|P-1,0,4; J2,3.2|P1,0,-4; d-3.4,4,3.4,4; n1.2,4.75,y = 4 :: y = |x^2 − 4|와 y = 4 // y = |x^2 − 4| and y = 4
k 2,4
~ 포물선의 x축 아래 부분을 위로 접어 올리면 W 모양이 돼요. 수평선을 천천히 올리면 만나는 점의 개수가 계속 바뀌어요. // Fold the part of a parabola below the x-axis upward and you get a W. Slide a horizontal line up and the number of meeting points keeps changing.
? 방정식 |x^2 − 4| = k의 해의 개수를 k의 값에 따라 구하세요. // Find how many solutions |x^2 − 4| = k has, depending on k.
- 해의 개수를 두 그래프 y = |x^2 − 4|와 y = k의 교점의 개수로 바꾼다 // Turn solutions into meeting points of y = |x^2 − 4| and y = k
- y = x^2 − 4를 그리고 음수인 부분을 접어 올린다 // Draw y = x^2 − 4 and fold up the negative part
- 직선을 아래에서 위로 움직인다 // Move the line from bottom to top
> k < 0 → 0개 || k < 0 → 0 :: 절댓값은 음수가 될 수 없다 // An absolute value is never negative
> k = 0 → 2개 || k = 0 → 2 :: x = −2, 2
> 0 < k < 4 → 4개 || 0 < k < 4 → 4
> k = 4 → 3개 || k = 4 → 3 :: 접힌 꼭짓점 (0, 4)를 지난다 // It passes through the folded vertex (0, 4)
> k > 4 → 2개 || k > 4 → 2
^ k = 4이면 x^2 = 8 또는 x^2 = 0이라 해가 −2√(2), 0, 2√(2)로 3개예요. // For k = 4: x^2 = 8 or x^2 = 0, giving −2√(2), 0 and 2√(2), which is 3.
? |x^2 − 4| = 5의 해는? // Solve |x^2 − 4| = 5.
> x^2 − 4 = 5 → x = ±3
> x^2 − 4 = −5 → x^2 = −1 :: 해가 없다. 그래서 2개 // No solution here, so there are 2
? |x^2 − 6x + 5| = k의 해가 3개일 때 k는? // For which k does |x^2 − 6x + 5| = k have 3 solutions?
> x^2 − 6x + 5 = (x − 3)^2 − 4 :: 꼭짓점 (3, −4)가 (3, 4)로 접힌다 // The vertex (3, −4) folds up to (3, 4)
> k = 4
! 이차방정식이니 해는 많아야 2개 :: 절댓값이 있으면 이차방정식 두 개를 합친 것이라 4개까지 나온다 // It is quadratic, so at most 2 solutions :: With an absolute value there are two quadratics together, so up to 4
* 해의 개수가 궁금하면 그래프를 그리고 수평선을 움직인다. // To count solutions, draw the graph and slide a horizontal line.
---
: 종이에 포물선을 그리고, 엑스축을 따라 아래쪽을 위로 접어 봐요. // Draw a parabola on paper and fold the lower part up along the x-axis.
$ y = |x^2 − 4| :: 절댓값이 하는 일이 바로 이 접기예요. // That fold is exactly what the absolute value does.
: 이제 수평으로 놓은 막대를 아래에서 천천히 올려요. 그래프와 몇 번 만나는지 세면서요. // Now raise a level bar slowly from below, counting where it meets the graph.
? 바닥에 닿는 순간에는 몇 번 만날까요? // How many times does it meet at ground level?
$ k = 0 :: 두 번이에요. 접힌 자리 두 군데죠. // Twice, at the two folds.
$ 0 < k < 4 :: 조금만 올리면 네 번. 양쪽 날개와 가운데 언덕을 모두 지나요. // Lift it a little and it is four: both wings and both sides of the hill.
$ k = 4 :: 언덕 꼭대기에 닿는 순간은 세 번이에요. // At the very top of the hill, three.
: 더 올리면 날개만 남아 두 번. 방정식을 하나도 풀지 않고 해의 개수를 모두 알아냈어요. // Higher still, only the wings remain, so two. We counted every case without solving a single equation.
`;

  W.g3u5 = `
# 정다각형으로 원주율 가두기 // Trapping pi between polygons
@ gr; -3.4,3.4,-3.4,3.4; =; !; O0,0,3,3; s3,0,1.5,2.598,-1.5,2.598,-3,0,-1.5,-2.598,1.5,-2.598,3,0; d0,0,3,0; d0,0,2.598,1.5; d0,0,1.5,2.598; n0.95,0.24,30° :: 원에 내접하는 정육각형. 변의 절반은 sin 30° // A hexagon inside the circle. Half a side is sin 30°
k 1,4
~ 2200년 전 아르키메데스는 정96각형으로 원주율이 3.14쯤임을 알아냈어요. 삼각비가 있으면 우리도 할 수 있어요. // 2200 years ago Archimedes used 96-sided polygons to find that pi is about 3.14. With trigonometric ratios we can do it too.
? 반지름이 1인 원에 내접하는 정n각형의 둘레를 삼각비로 나타내고, 이를 이용해 원주율을 어림하세요. // Write the perimeter of a regular n-gon inside a circle of radius 1 with a trigonometric ratio, and use it to estimate pi.
- 중심에서 이웃한 두 꼭짓점을 이으면 이등변삼각형이다 // Join the centre to two neighbouring vertices: an isosceles triangle
- 수선을 그어 직각삼각형 두 개로 나눈다 // Drop a perpendicular to make two right triangles
> 꼭지각 {360°|n}, 절반은 {180°|n} || Top angle {360°|n}, half of it {180°|n}
> 한 변 = 2 sin {180°|n} || One side = 2 sin {180°|n}
> 둘레 = 2n sin {180°|n} || Perimeter = 2n sin {180°|n}
> n sin {180°|n} < π :: 원의 둘레 2π보다 짧다 // Shorter than the circumference 2π
> n = 6 → 3, n = 36 → 약 3.138 || n = 6 → 3, n = 36 → about 3.138 :: sin 5° = 0.08716
^ n = 6일 때 6 × 0.5 = 3. 정육각형의 둘레가 지름의 3배라는 것과 맞아요. // For n = 6: 6 × 0.5 = 3, matching the hexagon whose perimeter is 3 diameters.
? 원에 외접하는 정육각형의 둘레로 원주율보다 큰 값을 구하세요. (반지름 1) // Use a hexagon around the circle (radius 1) to get a value above pi.
> 한 변 = 2 tan 30° = {2√(3)|3} || One side = 2 tan 30° = {2√(3)|3}
> 둘레 ÷ 2 = 2√(3) || Perimeter ÷ 2 = 2√(3) :: 약 3.464. 따라서 3 < π < 3.464 // About 3.464, so 3 < π < 3.464
? 반지름 1인 원에 내접하는 정십이각형의 넓이는? // What is the area of a regular 12-gon inside a circle of radius 1?
> 12 × {1|2} × 1 × 1 × sin 30° = 3 :: 꼭지각이 30°인 이등변삼각형 12개 // Twelve isosceles triangles with top angle 30°
! 변의 수를 늘리면 둘레가 끝없이 길어진다 :: 변 하나하나는 짧아지고, 둘레는 원의 둘레를 넘지 못한다 // With more sides the perimeter grows without end :: Each side gets shorter, and the total never passes the circumference
* 안쪽 다각형은 모자라고 바깥쪽 다각형은 넘친다. 그 사이에 원주율이 있다. // The inside polygon falls short, the outside one overshoots, and pi is caught between.
---
: 원의 둘레는 휘어 있어서 자로 잴 수가 없어요. 그래서 아르키메데스는 다각형을 썼어요. // A circle is curved, so a ruler cannot measure it. Archimedes used polygons instead.
$ n = 6 :: 먼저 원 안에 정육각형을 그려요. // First draw a hexagon inside the circle.
: 정삼각형 여섯 개니까 둘레는 반지름의 여섯 배, 지름의 세 배예요. // It is six equilateral triangles, so its perimeter is six radii, or three diameters.
? 원주율은 삼보다 클까요, 작을까요? // Is pi more than three, or less?
: 원이 육각형을 바깥에서 감싸고 있으니 삼보다 커요. // The circle wraps around the hexagon, so pi is more than three.
$ 2 sin {180°|n} :: 변의 수를 늘려도 한 변은 언제나 이 식으로 구할 수 있어요. // However many sides there are, this gives the length of one.
$ 36 × 0.08716 = 3.138 :: 정삼십육각형이면 벌써 삼 점 일삼팔. 거의 다 왔어요. // With thirty-six sides we already have three point one three eight. Nearly there.
: 삼각비 표도 없던 때에 아르키메데스는 이 계산을 구십육각형까지 손으로 해냈답니다. // With no tables at all, Archimedes pushed this by hand to ninety-six sides.
# 종이를 접어 만드는 22.5° // Folding a 22.5° angle
@ gr; -0.6,3.6,-1.5,2.2; =; !; s0,0,3.414,0,3.414,1.414,0,0; s2,0,3.414,1.414; n1,-0.35,√(2); n2.7,-0.35,1; n3.65,0.7,1; n0.95,0.17,22.5°; n2.5,0.85,√(2) :: 45° 직각삼각형 옆에 이등변삼각형을 붙였다. 22.5°가 생긴다 // An isosceles triangle joined to a 45° right triangle makes 22.5°
k 1,2
~ 30°, 45°, 60°의 삼각비는 외웠어요. 그럼 45°의 절반인 22.5°는? 표도 계산기도 없이 정확한 값을 구할 수 있어요. // You know the ratios for 30°, 45° and 60°. What about half of 45°? You can find the exact value with no table and no calculator.
? 45° 직각삼각형을 이용해 tan 22.5°의 정확한 값을 구하세요. // Use a 45° right triangle to find the exact value of tan 22.5°.
- 두 변이 1, 1이고 빗변이 √(2)인 직각이등변삼각형에서 시작한다 // Start with the right isosceles triangle with sides 1, 1, √(2)
- 밑변을 빗변의 길이만큼 늘여 이등변삼각형을 만든다 // Extend the base by the length of the hypotenuse to make an isosceles triangle
- 외각의 성질로 새 각을 구한다 // Use the exterior angle to find the new angle
> 45° = a + a → a = 22.5° :: 이등변삼각형의 외각은 두 밑각의 합 // The exterior angle equals the sum of the two base angles
> tan 22.5° = {1|√(2) + 1} :: 높이 1, 밑변 √(2) + 1 // Height 1, base √(2) + 1
> {√(2) − 1|(√(2) + 1)(√(2) − 1)} = √(2) − 1 :: 유리화 // Rationalize
^ √(2) − 1은 약 0.414이고, 삼각비 표의 tan 22.5°도 0.414예요. // √(2) − 1 is about 0.414, and a table gives tan 22.5° as 0.414.
? tan 67.5°의 값은? // What is tan 67.5°?
> 67.5° = 90° − 22.5° :: 같은 삼각형을 다른 각에서 본다 // The same triangle seen from its other acute angle
> tan 67.5° = {√(2) + 1|1} = √(2) + 1
? 색종이를 대각선으로 접은 뒤 한 번 더 반으로 접어 22.5°를 만들었어요. 한 변이 10 cm이면 접은 선은 맞은편 변의 어디를 지날까요? // Fold a square diagonally, then halve the angle to get 22.5°. If the side is 10 cm, where does the crease meet the opposite side?
> 10 × tan 22.5° = 10(√(2) − 1) :: 모서리에서 약 4.14 cm // About 4.14 cm from the corner
! tan 22.5°는 tan 45°의 절반이니 0.5 :: 각이 반이 되어도 tan 값은 반이 되지 않는다 // tan 22.5° is half of tan 45°, so 0.5 :: Halving the angle does not halve the tangent
* 아는 각을 이등변삼각형으로 반씩 나누면 새로운 각의 정확한 값을 얻는다. // Halve a known angle with an isosceles triangle and you get exact values for new angles.
---
: 사십오 도의 탄젠트는 일이에요. 그럼 그 절반인 이십이 점 오 도의 탄젠트는 영 점 오일까요? // The tangent of forty-five degrees is one. So is the tangent of half that angle one half?
: 직접 그려서 확인해 봐요. 직각이등변삼각형 하나면 충분해요. // Let us draw it and see. One right isosceles triangle is enough.
$ 1, 1, √(2) :: 두 변이 일, 일, 빗변이 루트 이인 삼각형이에요. // Sides one and one, with hypotenuse root two.
: 밑변을 왼쪽으로 루트 이만큼 늘이고 꼭대기와 이어요. 그러면 이등변삼각형이 하나 더 생겨요. // Stretch the base to the left by root two and join it to the top. A second triangle appears, and it is isosceles.
? 새로 생긴 뾰족한 각은 몇 도일까요? // How big is the new sharp angle?
$ 45° ÷ 2 = 22.5° :: 사십오 도가 두 밑각의 합이니까 딱 절반이에요. // Forty-five is the sum of the two base angles, so each is exactly half.
$ {1|√(2) + 1} = √(2) − 1 :: 높이 나누기 밑변. 유리화하면 루트 이 빼기 일이에요. // Height over base. Rationalize, and it is root two minus one.
: 약 영 점 사일사. 영 점 오가 아니죠. 각과 탄젠트는 나란히 커지지 않는답니다. // About zero point four one four, not one half. Angle and tangent do not grow in step.
`;

  W.g3u6 = `
# 한 점을 지나는 현의 비밀 // The secret of chords through one point
@ gr; -6,6,-5.7,5.8; =; !; O0,0,5,5; s-3.8,3.25,5.0,0.04; s2.36,4.41,-1.86,-4.64; d-3.8,3.25,2.36,4.41; d5.0,0.04,-1.86,-4.64; n-4.18,3.58,A; n5.5,0.04,B; n2.6,4.85,C; n-2.05,-5.1,D; p1,1.5; n1.5,2,P :: 두 현이 점 P에서 만난다. △PAC와 △PDB는 닮음 // Two chords meet at P. △PAC and △PDB are similar
k 3
~ 원 안에 점을 하나 찍고 그 점을 지나는 현을 마음대로 그어 보세요. 점이 나눈 두 길이를 곱하면 어떤 현이든 값이 똑같아요! // Mark a point inside a circle and draw any chord through it. Multiply the two pieces, and every chord gives the same number!
? 원의 두 현 AB, CD가 점 P에서 만날 때 PA × PB = PC × PD임을 보이세요. // Chords AB and CD of a circle meet at P. Show that PA × PB = PC × PD.
- A와 C, B와 D를 이어 삼각형 두 개를 만든다 // Join A to C and B to D to make two triangles
- 같은 호에 대한 원주각을 찾는다 // Look for inscribed angles on the same arc
> ∠PAC = ∠PDB :: 호 BC에 대한 원주각 // Both stand on arc BC
> ∠APC = ∠DPB :: 맞꼭지각 // Vertically opposite angles
> △PAC ~ △PDB :: 두 각이 같으니 닮음 // Two equal angles, so similar
> PA : PD = PC : PB → PA × PB = PC × PD
^ 반지름이 5인 원의 중심에서 4만큼 떨어진 점이면, 지름은 1 × 9 = 9, 수직인 현은 3 × 3 = 9로 같아요. // For a point 4 from the centre of a circle of radius 5: the diameter gives 1 × 9 = 9 and the perpendicular chord gives 3 × 3 = 9.
? PA = 3, PB = 8, PC = 4일 때 PD는? // If PA = 3, PB = 8 and PC = 4, what is PD?
> 3 × 8 = 4 × PD
> PD = 6
? 원 밖의 점 P에서 그은 접선의 길이가 6이고, P를 지나는 직선이 원과 만나는 가까운 점까지의 거리가 4일 때 먼 점까지의 거리는? (접선에서는 PT^2 = PA × PB) // From P outside a circle the tangent has length 6. A line through P first meets the circle at distance 4. How far is the second point? (For a tangent, PT^2 = PA × PB.)
> 6^2 = 4 × PB
> PB = 9
! PA : PB = PC : PD :: 닮은 삼각형에서 PA의 대응변은 PD이다. 비가 아니라 곱이 같다 // PA : PB = PC : PD :: In the similar triangles PA matches PD. The products are equal, not these ratios
* 한 점에서 나뉜 두 길이의 곱은 현의 방향과 상관없이 같다. // The product of the two pieces is the same for every direction.
---
: 원 안에 아무 점이나 찍어 봐요. 그 점을 지나는 현은 수없이 많이 그을 수 있죠. // Mark any point inside a circle. You can draw countless chords through it.
: 어떤 현은 한쪽이 길고, 어떤 현은 양쪽이 비슷해요. // Some are long on one side, others nearly even.
? 두 조각의 길이를 곱하면 어떻게 될까요? // What happens if we multiply the two pieces?
$ 1 × 9 = 3 × 3 :: 반지름이 오인 원에서 재 보니 이쪽도 구, 저쪽도 구. // In a circle of radius five, one chord gives nine, and so does the other.
: 까닭은 원주각이에요. 현의 끝을 이으면 나비 모양으로 삼각형 두 개가 생겨요. // The reason is inscribed angles. Join the ends and two triangles appear, like a butterfly.
$ ∠PAC = ∠PDB :: 같은 호를 바라보는 각이라 크기가 같아요. // These two look at the same arc, so they are equal.
$ PA : PD = PC : PB :: 두 삼각형이 닮았으니 이런 비례식이 되고요. // The triangles are similar, so we get this proportion.
: 안쪽끼리, 바깥쪽끼리 곱하면 우리가 본 그 규칙이에요. 방향이 달라도 곱은 변하지 않아요. // Multiply inside and outside terms and there is our rule. Turn the chord any way you like, and the product stays put.
# 톨레미의 정리로 별자리표 만들기 // Ptolemy's theorem and the star tables
@ gr; -3.6,3.6,-3.5,3.6; =; !; O0,0,3,3; s-2.6,1.5,-1.8,-2.4,1.8,-2.4,2.6,1.5,-2.6,1.5; d-2.6,1.5,1.8,-2.4; d2.6,1.5,-1.8,-2.4; n-2.95,1.8,A; n-2.1,-2.8,B; n2.1,-2.8,C; n2.95,1.8,D :: 원에 내접하는 사각형과 두 대각선 // A quadrilateral in a circle with its diagonals
k 3,4
~ 약 1900년 전 알렉산드리아의 톨레미는 원에 내접하는 사각형의 정리 하나로 별의 위치를 계산하는 표를 만들었어요. // About 1900 years ago Ptolemy of Alexandria built his star tables from one theorem about quadrilaterals in a circle.
? 원에 내접하는 사각형 ABCD에서 AB × CD + BC × DA = AC × BD가 성립합니다(톨레미의 정리). 이를 이용해 정삼각형 ABC의 외접원에서 호 BC 위의 점 P에 대하여 PA = PB + PC임을 보이세요. // In a cyclic quadrilateral ABCD, AB × CD + BC × DA = AC × BD (Ptolemy's theorem). Use it to show that for an equilateral triangle ABC and a point P on arc BC of its circumcircle, PA = PB + PC.
- 사각형 ABPC가 원에 내접한다 // ABPC is a cyclic quadrilateral
- 대각선은 AP와 BC이다 // Its diagonals are AP and BC
- 정삼각형의 한 변을 a로 놓는다 // Let the side of the triangle be a
> AB × PC + BP × CA = AP × BC
> a × PC + PB × a = PA × a
> PA = PB + PC :: 양변을 a로 나눈다 // Divide by a
^ P가 호 BC의 한가운데이면 PA는 지름 2r이고 PB = PC = r이라 정말 2r = r + r이에요. // If P is the midpoint of arc BC, then PA is a diameter 2r and PB = PC = r, and 2r = r + r.
? 가로 a, 세로 b, 대각선 c인 직사각형에 톨레미의 정리를 쓰면? // What does Ptolemy's theorem say for a rectangle with sides a, b and diagonal c?
> a × a + b × b = c × c :: 직사각형은 언제나 원에 내접한다 // A rectangle always fits in a circle
> a^2 + b^2 = c^2 :: 피타고라스 정리가 나온다 // Pythagoras' theorem appears
? 원에 내접하는 사각형의 네 변이 차례로 7, 15, 20, 24이고 한 대각선이 25일 때 다른 대각선은? // A cyclic quadrilateral has sides 7, 15, 20, 24 in order, and one diagonal is 25. Find the other diagonal.
> 7 × 20 + 15 × 24 = 500
> 500 ÷ 25 = 20
! 어떤 사각형에서나 성립한다 :: 네 꼭짓점이 한 원 위에 있을 때만 등호가 성립한다 // It holds for every quadrilateral :: Equality needs all four vertices on one circle
* 원에 내접하는 사각형: 마주 보는 변의 곱의 합 = 대각선의 곱. // In a cyclic quadrilateral, the products of opposite sides add up to the product of the diagonals.
---
: 망원경도 컴퓨터도 없던 시절, 톨레미는 별의 위치를 놀랍도록 정확하게 계산했어요. // Long before telescopes or computers, Ptolemy predicted where the stars would be.
: 비결은 원 안에 그린 사각형에 대한 정리 하나였어요. // His tool was a single theorem about a quadrilateral drawn in a circle.
$ AB × CD + BC × DA = AC × BD :: 마주 보는 변끼리 곱해서 더하면 두 대각선의 곱과 같아요. // Multiply opposite sides, add, and you get the product of the diagonals.
? 직사각형에 써 보면 무엇이 나올까요? // What do we get for a rectangle?
$ a^2 + b^2 = c^2 :: 마주 보는 변이 같으니 피타고라스 정리가 나와요. // Opposite sides are equal, so out comes Pythagoras.
: 우리가 아는 유명한 정리가 이 정리의 한 조각이었던 거예요. // That famous theorem was just one corner of this one.
$ PA = PB + PC :: 정삼각형에 쓰면 이렇게 깔끔한 식이 되고요. // With an equilateral triangle it turns into this neat rule.
: 가장 긴 선분이 나머지 두 선분의 합과 딱 같아요. 점을 호 위에서 움직여도 언제나 그래요. // The longest segment always equals the other two put together, wherever the point sits on the arc.
`;

  W.g3u7 = `
# 왜 하필 평균에서 잴까? // Why measure from the mean?
@ gr; 0,9,-7,44; P3,-30,83; x5; p5,8; n5,3.5,S = 8 :: x를 바꿀 때 편차 제곱의 합 S. 평균에서 가장 작다 // The sum S of squared distances as x moves. It is least at the mean
k 1,2
~ 분산을 구할 때는 꼭 평균에서 떨어진 거리를 제곱해요. 다른 기준에서 재면 안 될까요? 포물선이 답을 알려 줘요. // For the variance we square distances from the mean. Why not from some other number? A parabola has the answer.
? 세 자료 3, 5, 7에 대하여 S = (3 − x)^2 + (5 − x)^2 + (7 − x)^2이 가장 작아지는 x를 구하세요. // For the data 3, 5, 7, find the x that makes S = (3 − x)^2 + (5 − x)^2 + (7 − x)^2 as small as possible.
- 전개하여 x에 대한 이차식으로 만든다 // Expand into a quadratic in x
- 완전제곱식으로 고쳐 꼭짓점을 찾는다 // Complete the square to find the vertex
> 9 + 25 + 49 = 83, 2(3 + 5 + 7) = 30
> S = 3x^2 − 30x + 83
> S = 3(x − 5)^2 + 8
> x = 5 :: 평균과 같다. 이때 S = 8이고 분산은 {8|3} // It is the mean. Then S = 8 and the variance is {8|3}
^ x = 4로 재면 1 + 1 + 9 = 11로 8보다 커요. // Measuring from x = 4 gives 1 + 1 + 9 = 11, more than 8.
? 1, 2, 6, 11에서 떨어진 거리의 제곱의 합이 가장 작은 수와 그때의 합은? // From which number is the sum of squared distances to 1, 2, 6 and 11 least, and what is that sum?
> (1 + 2 + 6 + 11) ÷ 4 = 5
> 16 + 9 + 1 + 36 = 62
? 제곱하지 않고 거리만 더하면? |x − 1| + |x − 2| + |x − 9|가 가장 작은 x는? // What if we add plain distances? Which x makes |x − 1| + |x − 2| + |x − 9| least?
> x = 2 → 1 + 0 + 7 = 8 :: 중앙값에서 가장 작다 // Least at the median
> x = 4 → 3 + 2 + 5 = 10 :: 평균 4에서는 더 크다 // At the mean, 4, it is larger
! 편차의 합이 가장 작은 곳이 평균이다 :: 편차의 합은 평균에서 0이지만 다른 곳에서는 음수도 된다. 가장 작은 것은 제곱의 합이다 // The mean makes the sum of deviations least :: That sum is 0 at the mean and negative elsewhere. It is the sum of squares that is least
* 평균은 제곱한 거리의 합을 가장 작게 하는 자리다. // The mean is the spot where the squared distances add up to the least.
---
: 분산을 구할 때 우리는 늘 평균부터 구해요. 왜 하필 평균일까요? // To find a variance we always begin with the mean. Why the mean?
$ 3, 5, 7 :: 자료가 셋 있어요. 기준점을 엑스라고 하고 이리저리 옮겨 볼게요. // Here are three values. Call the reference point x and let it wander.
: 각 자료까지의 거리를 제곱해서 모두 더해요. 기준을 옮기면 이 합도 달라져요. // Square the distance to each value and add. As the point moves, the total changes.
$ S = 3(x − 5)^2 + 8 :: 정리해 보면 이차함수예요. 아래로 볼록한 포물선이죠. // Tidy it up and it is a quadratic, a parabola opening upward.
? 가장 낮은 곳은 어디인가요? // Where is its lowest point?
: 엑스가 오일 때. 바로 세 수의 평균이에요. // At x equals five, which is exactly the mean.
$ 8 :: 가장 작은 합은 팔이고, 자료의 개수로 나누면 분산이 돼요. // The least total is eight, and dividing by how many values there are gives the variance.
: 평균은 자료 전체와 가장 가까운 자리예요. 그래서 평균에서 재는 거예요. // The mean is the place closest to all the data at once. That is why we measure from there.
# 합치면 뒤집히는 이상한 성공률 // Success rates that flip when combined
@ tb; ,가벼운 병//Mild,무거운 병//Severe,전체//All/A 병원//Hospital A,{18|20} = 90%,{40|80} = 50%,{58|100} = 58%/B 병원//Hospital B,{64|80} = 80%,{8|20} = 40%,{72|100} = 72% :: 치료에 성공한 환자의 비율 // Share of patients treated successfully
k 5
~ 가벼운 병도 A 병원이 더 잘 고치고, 무거운 병도 A 병원이 더 잘 고쳐요. 그런데 전체 성공률은 B 병원이 더 높아요. 말이 될까요? // Hospital A does better with mild cases and better with severe cases. Yet hospital B has the higher overall success rate. How can that be?
? 표를 보고 왜 이런 일이 생기는지 설명하고, 어느 병원을 골라야 할지 말하세요. // Explain how the table can be right, and say which hospital you would choose.
- 병의 종류별 성공률과 전체 성공률을 따로 비교한다 // Compare the rates for each type and overall
- 두 병원이 어떤 환자를 맡았는지 본다 // Look at which patients each hospital treated
> 90% > 80%, 50% > 40% :: 종류별로는 모두 A가 높다 // A is better for each type
> 58% < 72% :: 합치면 B가 높다 // Combined, B is higher
> 무거운 병의 비율: A는 80%, B는 20% || Share of severe cases: 80% at A, 20% at B :: A는 어려운 환자를 많이 맡았다 // A took most of the hard cases
> 90 × 0.2 + 50 × 0.8 = 58 :: 전체 성공률은 환자 수에 따라 무게가 다른 평균이다 // The overall rate is an average weighted by patients
^ B도 80 × 0.8 + 40 × 0.2 = 72로 표와 같아요. 내 병이 어느 쪽이든 A를 고르는 것이 나아요. // For B: 80 × 0.8 + 40 × 0.2 = 72, as in the table. Whichever illness you have, A is the better choice.
? 두 병원이 가벼운 병과 무거운 병 환자를 똑같이 절반씩 맡았다면 전체 성공률은? // If both hospitals treated half mild and half severe cases, what would the overall rates be?
> A: 90 × 0.5 + 50 × 0.5 = 70 :: 70%
> B: 80 × 0.5 + 40 × 0.5 = 60 :: 60%. 공평하게 견주면 A가 높다 // 60%. In a fair comparison A is higher
? 한 학교의 산점도에서 학년마다 음의 상관관계인데 전체로 보면 양의 상관관계였어요. 무엇이 숨어 있을까요? // In one school's scatter plot, each grade shows a negative correlation but the whole school shows a positive one. What is hidden?
> 학년이라는 제3의 변수 || A third variable, the grade :: 학년이 오를수록 두 값이 함께 커지면 전체 점들은 오른쪽 위로 늘어선다 // If both values rise with grade, the whole cloud climbs to the upper right
! 전체 비율이 높으면 모든 경우에 더 낫다 :: 섞인 비율이 다르면 결과가 뒤집힐 수 있다. 나누어 보아야 한다 // A higher overall rate means better in every case :: Different mixes can flip the result. Split the data and look
* 합친 숫자를 보면 무엇이 섞였는지부터 묻는다. // When you see a combined number, first ask what was mixed.
---
: 두 병원의 성적표예요. 여러분은 어디로 가고 싶나요? // Here are the records of two hospitals. Which would you choose?
$ 58% < 72% :: 전체 성공률만 보면 비 병원이 훨씬 좋아 보여요. // Overall, hospital B looks much better.
: 그런데 병을 나누어 보면 이야기가 달라져요. // But split the patients by illness and the story changes.
$ 90% > 80%, 50% > 40% :: 가벼운 병도 에이 병원이, 무거운 병도 에이 병원이 더 잘 고쳐요. // Hospital A does better with mild cases, and better with severe ones too.
? 둘 다 이겼는데 합치면 진다고요? 어떻게 그럴 수 있죠? // It wins both rounds and loses overall? How?
: 에이 병원은 환자 백 명 가운데 여든 명이 무거운 병이었어요. 어려운 문제를 많이 푼 셈이에요. // Eighty of hospital A's hundred patients were severe. It was given the harder exam.
$ 90 × 0.2 + 50 × 0.8 = 58 :: 그래서 낮은 성공률 쪽에 무게가 실려 전체가 내려갔어요. // So the lower rate carried more weight and pulled the total down.
: 이것을 심슨의 역설이라고 해요. 뉴스에서 전체 비율을 보면 무엇이 섞였는지 꼭 물어보세요. // This is called Simpson's paradox. When the news gives one overall rate, ask what was mixed into it.
`;
})(typeof window !== 'undefined' ? window : globalThis);
