/* 고1 응용 카드. 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.applyText;

  W.h1u1 = `
# 부피만 아는 상자의 밑면 // The base of a box from its volume
@ so; box; ; ; x + 1 :: 부피 x^3 + 6x^2 + 11x + 6, 높이 x + 1 // Volume x^3 + 6x^2 + 11x + 6, height x + 1
k 5,2,4
~ 상자를 설계하는 프로그램에서 직육면체의 부피가 x^3 + 6x^2 + 11x + 6, 높이가 x + 1로 정해졌어요. // A design program gives a box volume x^3 + 6x^2 + 11x + 6 and height x + 1.
? 밑면의 가로와 세로를 x에 대한 일차식으로 나타내세요. // Find the length and width of the base as linear expressions in x.
- 밑넓이 = 부피 ÷ 높이 // Base area = volume ÷ height
- 조립제법으로 x + 1로 나눈다 // Divide by x + 1 with synthetic division
- 몫을 인수분해한다 // Factor the quotient
> 1, 6, 11, 6 (−1) → 1, 5, 6, 0 :: x + 1 = 0 이 되는 −1을 쓴다. 나머지는 0 // Use −1, the zero of x + 1. The remainder is 0
> x^2 + 5x + 6 :: 밑넓이 // The base area
> (x + 2)(x + 3) :: 곱 6, 합 5 // Product 6, sum 5
^ x = 1: 부피 24 = 2 × 3 × 4 // x = 1: volume 24 = 2 × 3 × 4
? 부피가 x^3 + 2x^2 − 5x − 6 이고 높이가 x + 1이면 밑면의 두 변은 무엇일까요? // If the volume is x^3 + 2x^2 − 5x − 6 and the height is x + 1, what are the sides of the base?
> 1, 2, −5, −6 (−1) → 1, 1, −6, 0
> x^2 + x − 6 = (x + 3)(x − 2) :: x > 2 일 때만 상자가 된다 // It is a box only when x > 2
? 부피가 x^3 + ax^2 + x − 6 이고 높이가 x − 2일 때 a와 밑넓이를 구하세요. // The volume is x^3 + ax^2 + x − 6 and the height is x − 2. Find a and the base area.
> 8 + 4a + 2 − 6 = 0 → a = −1 :: 나누어떨어지므로 x = 2를 넣으면 0 (인수정리) // It divides exactly, so x = 2 gives 0 (factor theorem)
> 1, −1, 1, −6 (2) → 1, 1, 3, 0
> x^2 + x + 3
! 조립제법에 1을 쓴다 :: x + 1 = 0 이 되는 −1을 써야 한다 // Use 1 in synthetic division :: Use −1, which makes x + 1 zero
* 나누어떨어진다는 말은 나머지가 0이라는 식이다. // "Divides exactly" is an equation: remainder = 0.
---
: 부피와 높이를 알면 밑넓이를 알 수 있죠? 숫자가 아니라 식이어도 똑같아요. // Volume and height give the base area. It works even when they are expressions.
$ x^3 + 6x^2 + 11x + 6 ÷ (x + 1) :: 긴 나눗셈도 되지만, 일차식으로 나눌 때는 조립제법이 훨씬 빨라요. // Long division works, but for a linear divisor synthetic division is much faster.
? 계수 1, 6, 11, 6을 적고 왼쪽에는 무엇을 써야 할까요? // Write 1, 6, 11, 6. What goes on the left?
$ x + 1 = 0  →  x = −1 :: 나누는 식을 0으로 만드는 수, 마이너스 1이에요. // The number that makes the divisor zero: minus 1.
$ 1,  5,  6,  0 :: 1을 내리고, 곱해서 더하기를 반복하면 1, 5, 6, 그리고 나머지 0. // Bring down the 1, then multiply and add: 1, 5, 6, and remainder 0.
$ x^2 + 5x + 6 = (x + 2)(x + 3) :: 나머지가 0이니 딱 맞게 나누어졌어요. 몫을 인수분해하면 밑면의 두 변이 나오죠. // Remainder 0 means a perfect fit. Factor the quotient and you have the two sides.
: x에 1을 넣어 확인해 봐요. 부피는 24, 세 변은 2, 3, 4. 딱 맞네요! // Check with x equal to 1. The volume is 24 and the sides are 2, 3 and 4. It fits!
: 하나의 식으로 크기가 다른 상자를 한꺼번에 설계한 셈이에요. 문자로 계산하면 이런 힘이 있어요. // One expression has designed boxes of every size at once. That is the power of algebra.
# 8의 100제곱 일 뒤는 무슨 요일? // What day is it 8^100 days from now?
@ tb; x,8,1/x^100,8^100,1 :: x^100 을 x − 1로 나눈 나머지는 1 // The remainder of x^100 divided by x − 1 is 1
k 4,3
~ 오늘은 월요일이에요. 8^100 일 뒤는 무슨 요일일까요? 달력으로는 셀 수 없어요. // Today is Monday. What day will it be 8^100 days from now? No calendar goes that far.
? 8^100 을 7로 나눈 나머지를 구해 요일을 맞히세요. // Find the remainder of 8^100 divided by 7, and the day.
- 8을 x로, 7을 x − 1로 본다 // See 8 as x, and 7 as x − 1
- 나머지정리로 나머지를 구한다 // Use the remainder theorem
> x^100 = (x − 1)Q(x) + R :: x에 대한 항등식 // An identity in x
> x = 1: R = 1 :: (x − 1)이 0이 된다 // x − 1 becomes 0
> x = 8: 8^100 = 7Q(8) + 1 :: Q(8)은 정수 // Q(8) is an integer
> 화요일 || Tuesday :: 나머지가 1이므로 월요일 다음 날 // Remainder 1: the day after Monday
^ 8 = 7 + 1, 64 = 63 + 1, 512 = 511 + 1. 언제나 1이 남아요. // 8 = 7 + 1, 64 = 63 + 1, 512 = 511 + 1. Always 1 left over.
? 6^101 을 7로 나눈 나머지는 얼마일까요? // What is the remainder when 6^101 is divided by 7?
> x^101 ÷ (x + 1): R = (−1)^101 = −1 :: x = 6 이면 x + 1 = 7 // With x = 6, x + 1 = 7
> −1 + 7 = 6 :: 수의 나머지는 0 이상 7 미만이어야 한다 // A numerical remainder must be from 0 to 6
? 다항식 f(x)를 x − 1로 나눈 나머지가 3, x − 2로 나눈 나머지가 5예요. (x − 1)(x − 2)로 나눈 나머지는 무엇일까요? // f(x) leaves 3 when divided by x − 1 and 5 when divided by x − 2. What is the remainder on division by (x − 1)(x − 2)?
> R = ax + b :: 이차식으로 나눈 나머지는 일차 이하 // Dividing by a quadratic leaves degree 1 or less
> a + b = 3, 2a + b = 5 → a = 2, b = 1 :: f(1) = 3, f(2) = 5
> 2x + 1
! 6^101 의 나머지는 −1이다 :: 7을 더해 6으로 고친다 // The remainder of 6^101 is −1 :: Add 7 to get 6
* 큰 수의 나머지는 문자로 바꾸어 나머지정리로 구한다. // For remainders of huge numbers, switch to a letter and use the remainder theorem.
---
: 8을 100번 곱한 수는 자릿수가 91자리나 돼요. 우주의 나이보다도 훨씬 긴 날수죠. 그런데 요일은 금방 알 수 있어요! // 8 to the power 100 has 91 digits, far more days than the age of the universe. Yet we can find the day at once!
: 요일은 7일마다 돌아오니까 7로 나눈 나머지만 알면 돼요. // Days repeat every 7, so only the remainder on division by 7 matters.
? 8과 7은 1만큼 차이가 나요. 8을 x라고 하면 7은 무엇일까요? // 8 and 7 differ by 1. If 8 is x, what is 7?
$ x^100 = (x − 1)Q(x) + R :: x 빼기 1이죠. 그러면 큰 수의 나눗셈이 다항식의 나눗셈으로 변신해요. // x minus 1. A giant division turns into a polynomial division.
$ x = 1  →  1 = 0 + R :: 이 식은 항등식이라 x에 무엇을 넣어도 돼요. 가장 편한 1을 넣으면 나머지는 1! // This is an identity, so put in anything. Choose the easiest, 1, and the remainder is 1!
$ 8^100 = 7Q(8) + 1 :: 다시 8을 넣으면, 7의 배수에 1을 더한 수라는 걸 알 수 있어요. // Put 8 back in and the number is a multiple of 7 plus 1.
: 월요일에서 하루 뒤, 화요일입니다. 계산기도 못 하는 일을 한 줄로 해냈어요. // One day after Monday is Tuesday. One line did what a calculator cannot.
: 이런 생각은 인터넷의 암호를 만드는 데에도 쓰인답니다. // The same idea is used to build the codes that protect the internet.
# 세 변을 몰라도 대각선을 안다 // The diagonal without knowing the sides
@ so; box; a; b; c :: 모서리 길이의 합 48 cm, 겉넓이 94 cm^2 // Total edge length 48 cm, surface area 94 cm^2
k 1
~ 직육면체 모양 상자를 만드는 데 철사가 48 cm, 겉에 붙이는 종이가 94 cm^2 들었어요. // A box frame used 48 cm of wire for its edges, and 94 cm^2 of paper for its faces.
? 이 상자에 넣을 수 있는 가장 긴 막대, 곧 대각선의 길이는 몇 cm일까요? // What is the longest rod that fits inside, that is, the length of the diagonal?
- 가로, 세로, 높이를 a, b, c로 놓는다 // Let the sides be a, b and c
- 주어진 것을 a + b + c와 ab + bc + ca로 쓴다 // Write the facts with a + b + c and ab + bc + ca
- 곱셈 공식으로 a^2 + b^2 + c^2 을 구한다 // Use a product formula to find a^2 + b^2 + c^2
> 4(a + b + c) = 48 → a + b + c = 12
> 2(ab + bc + ca) = 94 :: 겉넓이 // The surface area
> a^2 + b^2 + c^2 = 12^2 − 94 = 50 :: (a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)
> √(50) = 5√(2) (cm) :: 대각선 // The diagonal
^ 3, 4, 5인 상자가 여기에 꼭 맞아요. // A 3, 4, 5 box fits all of this.
? x + {1|x} = 3 일 때 x^2 + {1|x^2} 과 x^3 + {1|x^3} 의 값은 얼마일까요? // If x + {1|x} = 3, what are x^2 + {1|x^2} and x^3 + {1|x^3}?
> 3^2 − 2 = 7 :: 두 수의 곱이 1 // The product of the two is 1
> 3^3 − 3 × 3 = 18 :: a^3 + b^3 = (a + b)^3 − 3ab(a + b)
? 위의 상자의 부피가 60 cm^3 일 때, 한 변이 a, b, c인 세 정육면체의 부피의 합은 얼마일까요? // The volume of the box is 60 cm^3. What is the total volume of three cubes with edges a, b and c?
> a^3 + b^3 + c^3 = (a + b + c)(a^2 + b^2 + c^2 − ab − bc − ca) + 3abc
> 12 × (50 − 47) + 180 = 216 (cm^3) :: 한 변이 6인 정육면체와 같다 // The same as a cube of edge 6
! a, b, c를 꼭 구해야 한다 :: 식이 두 개뿐이라 구할 수 없다. 필요한 것은 제곱의 합이다 // You must find a, b and c :: Two equations are not enough. You only need the sum of squares
* 하나하나 몰라도 합과 곱으로 답할 수 있다. // You can answer with sums and products, without the separate values.
---
: 상자에 긴 막대를 넣으려고 해요. 그런데 가로도 세로도 높이도 몰라요. 아는 건 철사의 길이와 종이의 넓이뿐! // We want to fit a long rod into a box. We do not know its sides, only the wire and the paper it used!
$ 4(a + b + c) = 48 :: 모서리는 가로, 세로, 높이가 4개씩 있어요. 그래서 셋의 합은 12예요. // There are 4 edges of each kind, so the three sides add to 12.
$ 2(ab + bc + ca) = 94 :: 겉넓이는 마주 보는 면이 2개씩. // The faces come in equal pairs.
? 미지수는 세 개인데 식은 두 개예요. 포기해야 할까요? // Three unknowns but only two equations. Do we give up?
: 아니에요! 구하고 싶은 건 a, b, c가 아니라 대각선이에요. 대각선은 제곱의 합의 제곱근이죠. // No! We do not want a, b and c. We want the diagonal, the root of the sum of squares.
$ (a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca) :: 이 공식을 보세요. 우리가 아는 두 덩어리가 그대로 들어 있어요. // Look at this formula. Both of our known pieces are sitting in it.
$ 144 − 94 = 50 :: 그래서 제곱의 합은 50, 대각선은 5 루트 2. 약 7센티미터예요. // The sum of squares is 50, and the diagonal is 5 root 2, about 7 centimetres.
: 무엇이 필요한지 먼저 묻는 것. 그러면 필요 없는 계산을 하지 않아도 돼요. // Ask first what you really need. Then you can skip work that you do not.
`;

  W.h1u2 = `
# i를 곱하면 지도가 돌아간다 // Multiplying by i turns the map
@ gr; -4,5,-1,4; =; G0,0,3,2; G0,0,-2,3; p3,2,3 + 2i; p-2,3 :: 가로는 실수부, 세로는 허수부. i를 곱하면 90° 돈다 // Across: real part. Up: imaginary part. Multiplying by i turns 90°
k 1
~ 게임에서 보물의 위치 (3, 2)를 복소수 3 + 2i로 저장해요. 지도를 원점을 중심으로 시계 반대 방향으로 90° 돌리려고 해요. // A game stores the treasure at (3, 2) as the complex number 3 + 2i. The map must turn 90° counterclockwise about the origin.
? 3 + 2i에 i를 곱해 새 위치를 구하고, 정말 90° 돌았는지 확인하세요. // Multiply 3 + 2i by i to get the new place, and check that it really turned 90°.
- 분배법칙으로 곱하고 i^2 을 −1로 바꾼다 // Expand and replace i^2 by −1
- 두 점까지의 거리와 기울기를 비교한다 // Compare the distances and the slopes
> i(3 + 2i) = 3i + 2i^2 = −2 + 3i :: i^2 = −1
> (3, 2) → (−2, 3)
> √(9 + 4) = √(4 + 9) :: 원점까지의 거리는 그대로 // The distance from the origin is unchanged
> {2|3} × (−{3|2}) = −1 :: 기울기의 곱이 −1이므로 수직이다 // Slopes multiply to −1: perpendicular
^ 4번 곱하면 i^4 = 1, 제자리로 돌아와요. 90° × 4 = 360°. // Four times gives i^4 = 1, back to the start: 90° × 4 = 360°.
? 지도를 90°씩 2026번 돌리면 처음 위치에 무엇을 곱한 것과 같을까요? // After 2026 quarter turns, what has the first position been multiplied by?
> 2026 = 4 × 506 + 2 :: 4번마다 제자리 // Every 4 turns is back to the start
> i^2026 = i^2 = −1 :: 반 바퀴 돈 것과 같다 // The same as half a turn
? 3 + 2i에 1 + i를 곱하면 위치와 원점까지의 거리는 어떻게 될까요? // Multiply 3 + 2i by 1 + i. What happens to the position and to its distance from the origin?
> (3 + 2i)(1 + i) = 3 + 3i + 2i − 2 = 1 + 5i
> √(13) → √(26) :: 거리가 √(2)배가 되고 45° 돈다 // √(2) times as far, turned by 45°
! 2i^2 = 2 :: i^2 = −1 이므로 −2이다 // 2i^2 = 2 :: i^2 = −1, so it is −2
* i를 곱하는 것은 90° 돌리는 것. // Multiplying by i is a quarter turn.
---
: 허수는 상상의 수라서 쓸모가 없다고요? 게임을 만드는 사람은 매일 써요. 돌리기 위해서요! // Are imaginary numbers useless? Game makers use them every day, to turn things!
$ (3, 2)  →  3 + 2i :: 보물의 위치를 복소수 하나로 써요. 가로가 실수부, 세로가 허수부. // Write the position as one complex number. Across is the real part, up is the imaginary part.
$ i(3 + 2i) = 3i + 2i^2 :: 여기에 i를 곱해 볼게요. // Now multiply by i.
? i 제곱은 무엇이었죠? // What is i squared?
$ −2 + 3i :: 마이너스 1이죠. 그래서 마이너스 2 더하기 3i. 새 위치는 마이너스 2 콤마 3이에요. // It is minus 1. So we get minus 2 plus 3i, the point minus 2, 3.
: 그림을 보세요. 거리는 그대로인데 딱 90도 돌아갔어요. 사인도 코사인도 쓰지 않고요! // Look at the picture. The distance is the same, but it has turned exactly 90 degrees. No sine or cosine needed!
$ i^2 = −1 :: 두 번 곱하면 180도, 정반대 방향이니까 마이너스 1. i 제곱이 왜 마이너스 1인지 이제 눈에 보이죠? // Multiply twice and you turn 180 degrees, the opposite way: minus 1. Now you can see why i squared is minus 1.
: 숫자가 커져도 걱정 없어요. 네 번마다 제자리니까 4로 나눈 나머지만 보면 됩니다. // Big powers are easy. Every 4 turns you are back, so look only at the remainder after dividing by 4.
# 돔에 살짝 닿는 케이블 // A cable that just touches the dome
@ gr; -4,4,-1,8; P-1,0,4; P2,5; p-1,3; x-1; y3 :: 돔 y = −x^2 + 4 와 케이블 y = 2x + 5 // The dome y = −x^2 + 4 and the cable y = 2x + 5
k 3,5
~ 단면이 y = −x^2 + 4 인 돔 온실 위로 기울기가 2인 곧은 케이블을 달아요. 돔에 한 점에서만 닿게 하려고 해요. // A greenhouse dome has cross-section y = −x^2 + 4. A straight cable of slope 2 must touch it at just one point.
? 케이블을 나타내는 직선 y = 2x + k 의 k와 닿는 점을 구하세요. // Find k for the line y = 2x + k, and the point where it touches.
- 두 식을 같게 놓아 이차방정식을 만든다 // Set the two equal to get a quadratic equation
- 한 점에서 만나면 판별식이 0이다 // One common point means the discriminant is 0
> −x^2 + 4 = 2x + k → x^2 + 2x + (k − 4) = 0
> 2^2 − 4(k − 4) = 0 :: b^2 − 4ac = 0
> 20 − 4k = 0 → k = 5
> x^2 + 2x + 1 = 0 → x = −1, y = 3 :: 중근 // A double root
^ 직선: 2 × (−1) + 5 = 3, 돔: −1 + 4 = 3 // Line: 2 × (−1) + 5 = 3. Dome: −1 + 4 = 3
? 곡선 y = x^2 과 직선 y = x − 1 은 만날까요? // Do the curve y = x^2 and the line y = x − 1 meet?
> x^2 − x + 1 = 0
> 1 − 4 = −3 < 0 :: 실근이 없으므로 만나지 않는다 // No real roots, so they never meet
? 길이 20 m의 끈으로 넓이가 26 m^2 인 직사각형을 만들 수 있을까요? 21 m^2 라면요? // Can a 20 m rope enclose a rectangle of area 26 m^2? And 21 m^2?
> 두 변은 t^2 − 10t + 26 = 0 의 근 || the sides are roots of t^2 − 10t + 26 = 0 :: 합 10, 곱 26 // Sum 10, product 26
> 100 − 104 < 0 :: 만들 수 없다 // Impossible
> t^2 − 10t + 21 = 0 → t = 3, 7 :: 21 m^2 는 3 m × 7 m // 21 m^2 is 3 m × 7 m
! 케이블을 y절편이 4인 점에 매면 닿는다 :: k = 4 이면 판별식이 4 > 0, 돔을 뚫고 지나간다 // Fix the cable at height 4 and it touches :: With k = 4 the discriminant is 4 > 0, so it cuts through the dome
* 닿는다 = 중근 = 판별식 0. // Touching = double root = discriminant 0.
---
: 둥근 온실 위로 케이블을 팽팽하게 당겨요. 너무 낮으면 지붕을 뚫고, 너무 높으면 떠 있어요. 살짝 닿는 높이는 어디일까요? // Stretch a cable over a dome. Too low and it cuts the roof, too high and it floats. Where does it just touch?
$ −x^2 + 4 = 2x + k :: 만나는 점에서는 높이가 같으니까 두 식을 같게 놓아요. // Where they meet the heights are equal, so set the two equal.
$ x^2 + 2x + (k − 4) = 0 :: 정리하면 이차방정식. 근의 개수가 곧 만나는 점의 개수예요. // Tidy up into a quadratic. The number of roots is the number of meeting points.
? 살짝 닿으려면 근이 몇 개여야 할까요? // How many roots do we need if it just touches?
$ b^2 − 4ac = 20 − 4k = 0 :: 딱 하나, 중근이죠. 그래서 판별식이 0. k는 5예요. // Exactly one, a double root. So the discriminant is 0 and k is 5.
$ k = 4: 4 > 0,    k = 6: −4 < 0 :: k가 4면 두 점에서 만나 지붕을 뚫고, 6이면 만나지 않고 떠 있어요. // At 4 it meets twice and cuts the roof. At 6 it never meets and floats.
$ (x + 1)^2 = 0  →  (−1, 3) :: 닿는 점은 x가 마이너스 1, 높이는 3이에요. // It touches at x equal to minus 1, at height 3.
: 판별식은 근을 구하지 않고도 만나는지 알려 주는 탐지기예요. 끈으로 직사각형을 만들 수 있는지도 바로 알려 주죠. // The discriminant is a detector. It tells you whether things meet, or whether a rectangle can exist, without solving.
# 불꽃이 잘 보이는 시간 // How long the firework is in view
@ gr; -1,9,-12,92; P-5,40,0; Y60; p2,60; p6,60; x2; x6; y60 :: 가로는 시간(초), 세로는 높이(m). 60 m보다 위에 있는 동안 // Across: seconds. Up: metres. The time spent above 60 m
k 6,5
~ 쏘아 올린 불꽃의 t초 뒤의 높이는 (40t − 5t^2) m예요. 건물에 가리지 않으려면 높이가 60 m 이상이어야 해요. // A firework is (40t − 5t^2) m high after t seconds. It can be seen over the buildings when it is at least 60 m high.
? 불꽃이 보이는 시간은 모두 몇 초일까요? // For how many seconds is it visible?
- 부등식을 세운다 // Write an inequality
- 이차항의 계수를 양수로 바꾼다 // Make the leading coefficient positive
- 두 근 사이인지 바깥인지 정한다 // Decide between the roots or outside
> 40t − 5t^2 ≥ 60
> t^2 − 8t + 12 ≤ 0 :: −5로 나누면 부등호의 방향이 바뀐다 // Dividing by −5 flips the inequality
> (t − 2)(t − 6) ≤ 0 → 2 ≤ t ≤ 6 :: 0보다 작거나 같은 것은 두 근 사이 // At most 0 means between the roots
> 6 − 2 = 4 :: 4초 // 4 seconds
^ 꼭대기는 t = 4 일 때 80 m, 2초와 6초의 한가운데예요. // The top is 80 m at t = 4, halfway between 2 and 6.
? 시속 v km로 달리는 차의 정지 거리는 (0.01v^2 + 0.2v) m예요. 24 m 안에 멈추려면 얼마 이하로 달려야 할까요? // A car at v km/h needs (0.01v^2 + 0.2v) m to stop. What speed lets it stop within 24 m?
> v^2 + 20v − 2400 ≤ 0 :: 100을 곱한다 // Multiply by 100
> (v + 60)(v − 40) ≤ 0 → 0 ≤ v ≤ 40 :: 시속 40 km 이하 // At most 40 km/h
? 모든 실수 x에 대하여 x^2 + 2kx + 9 > 0 이 되는 k의 범위를 구하세요. // For which k is x^2 + 2kx + 9 > 0 for every real x?
> 4k^2 − 36 < 0 :: 그래프가 x축과 만나지 않아야 한다 // The graph must not meet the x-axis
> −3 < k < 3
! t^2 − 8t + 12 ≥ 0 :: 음수로 나누면 부등호가 뒤집힌다. 뒤집지 않으면 안 보이는 시간이 나온다 // t^2 − 8t + 12 ≥ 0 :: Dividing by a negative flips the sign. Otherwise you get the time it is hidden
* 아래로 볼록한 그래프에서 ≤ 0은 두 근 사이. // For a graph opening up, ≤ 0 means between the roots.
---
: 불꽃놀이를 보는데 앞에 높은 건물이 있어요. 불꽃이 60미터보다 위에 있어야 보여요. 몇 초 동안이나 볼 수 있을까요? // You are watching fireworks behind tall buildings. You only see them above 60 metres. For how long?
$ 40t − 5t^2 ≥ 60 :: 높이가 60 이상이라는 말을 그대로 부등식으로 써요. // Write "at least 60 high" as an inequality.
$ t^2 − 8t + 12 ≤ 0 :: 마이너스 5로 나눠서 간단히 해요. 이때 부등호가 뒤집히는 것, 절대 잊지 마세요. // Divide by minus 5 to simplify. Never forget that the inequality flips.
$ (t − 2)(t − 6) ≤ 0 :: 인수분해하면 경계는 2초와 6초. // Factor, and the borders are 2 and 6 seconds.
? 답은 2와 6 사이일까요, 바깥일까요? 그림을 보고 골라 보세요. // Is the answer between 2 and 6, or outside? Look at the picture.
$ 2 ≤ t ≤ 6 :: 사이예요. 점선 위로 올라간 부분이 바로 2초부터 6초까지니까요. // Between. The curve is above the dashed line from 2 to 6 seconds.
$ 6 − 2 = 4 :: 4초 동안 볼 수 있어요. 셔터를 누르기에 충분하네요! // You can see it for 4 seconds. Enough time for a photo!
: 부등식은 외우지 말고 그래프로 푸세요. 위에 있는 부분인지 아래에 있는 부분인지 보면 헷갈리지 않아요. // Do not memorize inequalities. Look at the graph: above or below. Then you will never mix them up.
`;

  W.h1u3 = `
# 네 자리 비밀번호는 안전할까? // Is a 4-digit code safe?
@ ce; 10,10,10,10 :: 자리마다 0부터 9까지 10가지 // Each place has 10 choices, 0 to 9
k 1,2
~ 자전거 자물쇠의 비밀번호는 네 자리 숫자예요. 도둑은 한 번 맞춰 보는 데 3초가 걸려요. // A bike lock has a 4-digit code. A thief needs 3 seconds for each try.
? 가능한 번호는 모두 몇 가지이고, 모두 해 보는 데 약 몇 시간이 걸릴까요? // How many codes are there, and about how many hours would it take to try them all?
- 자리마다 고를 수 있는 수를 센다 // Count the choices for each place
- 이어서 일어나므로 곱한다 // One after another, so multiply
> 10 × 10 × 10 × 10 = 10000 :: 0000도 된다 // 0000 is allowed too
> 10000 × 3 = 30000 (초) || 10000 × 3 = 30000 (s)
> 30000 ÷ 3600 ≈ 8.3 :: 약 8시간 20분 // About 8 hours 20 minutes
^ 한 자리를 늘리면 10배, 약 83시간이 돼요. // One more digit makes it 10 times longer, about 83 hours.
? 네 숫자가 모두 다른 번호는 몇 가지일까요? // How many codes have four different digits?
> 10 × 9 × 8 × 7 = 5040 :: 10개에서 4개를 골라 늘어놓는 순열 // A permutation of 4 out of 10
? 같은 숫자가 적어도 한 번 겹치는 번호는 몇 가지일까요? // How many codes repeat at least one digit?
> 10000 − 5040 = 4960 :: 전체에서 모두 다른 것을 뺀다 // Everything minus the all-different codes
! 10 + 10 + 10 + 10 = 40 :: 자리를 이어서 정하므로 곱한다 // 10 + 10 + 10 + 10 = 40 :: The places are chosen in turn, so multiply
* 이어지면 곱하고, 나누어지면 더한다. // One after another: multiply. Separate cases: add.
---
: 자전거 자물쇠를 잠그면서 이런 생각 해 봤나요? 도둑이 번호를 하나씩 다 맞춰 보면 언젠가는 열리겠지? 얼마나 걸릴까요? // Have you wondered, locking your bike, how long a thief would need to try every code?
? 첫 자리에 올 수 있는 숫자는 몇 가지일까요? // How many digits can go first?
$ 10 × 10 × 10 × 10 = 10000 :: 0부터 9까지 10가지. 네 자리 모두 10가지씩이니 곱해서 만 가지예요. // 10, from 0 to 9. Four places with 10 each: multiply to get ten thousand.
: 왜 더하지 않고 곱할까요? 첫 자리를 하나 고를 때마다 그 뒤에 천 가지씩 새로 매달리니까요. // Why multiply? Because every first digit has a thousand endings hanging from it.
$ 10000 × 3 ÷ 3600 ≈ 8.3 :: 3초씩이면 여덟 시간이 넘게 걸려요. 도둑이 포기할 만하죠. // At 3 seconds each that is over eight hours. Most thieves give up.
$ 10 × 9 × 8 × 7 = 5040 :: 네 숫자가 모두 다르게 하면 하나씩 줄어들어서 오천사십 가지. 안전해 보이지만 오히려 반으로 줄었네요! // If all four must differ, the choices shrink: five thousand forty. It feels safer, but it is only half as many!
$ 10000 − 5040 = 4960 :: 겹치는 숫자가 있는 번호는 전체에서 빼면 끝. 적어도라는 말이 보이면 빼기를 떠올리세요. // For codes with a repeat, subtract. When you see "at least", think of subtracting.
: 가장 위험한 건 생일이나 1234 같은 번호예요. 도둑은 그것부터 해 보거든요! // The real danger is a birthday or 1234. Thieves try those first!
# 부모님은 나란히, 가족사진 // A family photo with the parents together
@ ce; A + B,1,2,3 :: 나란히 서는 두 사람을 한 덩어리로 묶는다 // Tie the two who stand together into one block
k 3,2
~ 부모 2명과 아이 3명이 한 줄로 서서 가족사진을 찍어요. 부모는 꼭 이웃해서 서고 싶어요. // Two parents and three children line up for a photo. The parents want to stand next to each other.
? 설 수 있는 방법은 모두 몇 가지일까요? // In how many ways can they line up?
- 이웃하는 사람을 한 묶음으로 본다 // Treat the neighbours as one block
- 묶음 안에서 자리를 바꾸는 경우를 곱한다 // Multiply by the orders inside the block
> 4! = 24 :: 묶음 1개와 아이 3명, 모두 4개를 늘어놓는다 // One block and 3 children: 4 things in a row
> 2! = 2 :: 묶음 안에서 부모의 순서 // The order of the parents inside
> 24 × 2 = 48
^ 전체 120가지의 {2|5} 예요. 이웃한 두 자리는 4쌍, 모든 두 자리는 10쌍이니까요. // It is {2|5} of all 120: 4 of the 10 pairs of places are neighbours.
? 부모가 서로 떨어져 서는 방법은 몇 가지일까요? // In how many ways can the parents stand apart?
> 5! − 48 = 120 − 48 = 72 :: 전체에서 이웃하는 경우를 뺀다 // All minus together
? 부모가 양 끝에 서는 방법은 몇 가지일까요? // In how many ways can the parents stand at the two ends?
> 2! × 3! = 12 :: 양 끝을 먼저 정하고 가운데에 아이들 // Fill the ends first, then the children in the middle
! 4! = 24가지 :: 부모가 자리를 바꾸는 2가지를 곱해야 한다 // 4! = 24 ways :: Multiply by 2, since the parents can swap
* 이웃하면 묶고, 묶음 안의 순서를 곱한다. // Together: make a block, then multiply by the orders inside.
---
: 찰칵! 가족사진을 찍어요. 엄마 아빠는 꼭 붙어 서고 싶대요. 줄을 서는 방법은 몇 가지일까요? // Click! A family photo. The parents insist on standing side by side. How many ways are there?
? 조건이 있는 사람부터 생각하는 게 좋아요. 두 사람을 늘 붙어 있게 하려면 어떻게 하면 될까요? // Deal with the fussy people first. How can we make sure the two always stay together?
: 두 사람을 커다란 외투 하나에 넣어 버려요! 이제 다섯 명이 아니라 네 덩어리예요. // Put them both in one big coat! Now there are not five people but four things.
$ 4! = 4 × 3 × 2 × 1 = 24 :: 네 덩어리를 늘어놓는 방법은 24가지. // Four things line up in 24 ways.
$ 2! = 2 :: 그런데 외투 안에서 두 사람이 자리를 바꿀 수 있죠? 2가지. // But inside the coat the two can swap: 2 ways.
$ 24 × 2 = 48 :: 그래서 48가지. 이 2를 잊는 실수가 가장 많아요. // So 48. Forgetting this 2 is the most common mistake.
$ 120 − 48 = 72 :: 거꾸로 부모가 싸워서 떨어져 서겠다면? 전체 120에서 빼면 72가지예요. // And if they quarrel and stand apart? Take it from all 120: 72 ways.
: 묶고, 늘어놓고, 안에서 바꾸기. 이 세 단계를 외투 그림으로 기억하세요. // Tie, line up, swap inside. Remember the three steps with the coat.
# 카페를 들러 학교까지 가는 길 // Shortest ways to school, past the café
@ grid; 4; 3; 2,1 :: A에서 B까지. P는 카페 // From A to B. P is the café
k 4,1,5
~ 집 A에서 학교 B까지 오른쪽으로 4칸, 위로 3칸인 바둑판 모양의 길이 있어요. 돌아가지 않고 가장 짧은 길로만 가요. // From home A to school B is 4 blocks right and 3 blocks up on a grid. Take only shortest routes.
? 가장 짧은 길은 모두 몇 가지이고, 그중 카페 P를 지나는 길은 몇 가지일까요? // How many shortest routes are there, and how many pass the café P?
- 7번 움직이는 중에서 위로 가는 3번을 고른다 // Of 7 moves, choose the 3 that go up
- P를 지나는 길은 A→P와 P→B로 나누어 곱한다 // Through P: count A→P and P→B, then multiply
> {7 × 6 × 5|3 × 2 × 1} = 35 :: 7개에서 3개를 고르는 조합 // Choose 3 out of 7
> A→P: 3 :: 3번 중 위로 1번 // 1 up out of 3 moves
> P→B: {4 × 3|2 × 1} = 6 :: 4번 중 위로 2번 // 2 up out of 4 moves
> 3 × 6 = 18 :: 이어서 가므로 곱한다 // One after the other, so multiply
^ 길이 갈라질 때마다 수를 적어 더해 가도 35가 나와요. // Writing the counts at every corner and adding also gives 35.
? 공사 때문에 P를 지날 수 없다면 가장 짧은 길은 몇 가지일까요? // P is closed for repairs. How many shortest routes are left?
> 35 − 18 = 17
? 2학년 5명과 1학년 4명 중에서 대표 3명을 뽑아요. 두 학년이 모두 적어도 1명씩 들어가는 방법은 몇 가지일까요? // Choose 3 representatives from 5 second-years and 4 first-years, with at least one from each year. How many ways?
> 전체 {9 × 8 × 7|6} = 84 || all {9 × 8 × 7|6} = 84
> 84 − 10 − 4 = 70 :: 2학년만 10가지, 1학년만 4가지를 뺀다 // Take away 10 all second-years and 4 all first-years
! 4 × 3 = 12가지 :: 움직이는 순서가 모두 다른 길이다. 7번 중 위로 갈 3번을 골라야 한다 // 4 × 3 = 12 routes :: Every order of moves is a different route. Choose which 3 of the 7 go up
* 가장 짧은 길 세기는 "위로 갈 때"를 고르는 조합이다. // Counting shortest routes means choosing when to go up.
---
: 매일 똑같은 길로 학교에 가면 지루하죠? 돌아가지 않고 가는 길이 몇 가지나 있는지 세어 봅시다. // Bored of the same way to school? Let's count the routes without a detour.
$ → → ↑ → ↑ → ↑ :: 길 하나를 화살표로 적어 보세요. 오른쪽 4번, 위로 3번, 모두 7번이에요. // Write one route as arrows: 4 to the right, 3 up, 7 in all.
? 모든 길이 이 화살표 7개를 가지고 있어요. 그럼 길마다 다른 건 무엇일까요? // Every route has these same 7 arrows. So what makes routes different?
: 순서예요. 7자리 가운데 위로 가는 화살표를 놓을 3자리만 고르면 길 하나가 정해져요. // The order. Choose which 3 of the 7 places hold the up arrows, and the route is fixed.
$ {7 × 6 × 5|3 × 2 × 1} = 35 :: 자리를 고르기만 하니까 조합. 35가지나 돼요! // We are only choosing places, so it is a combination: 35 routes!
$ 3 × 6 = 18 :: 카페에 들르려면 카페까지 3가지, 카페에서 학교까지 6가지. 이어지니까 곱해요. // Past the café: 3 ways to reach it and 6 ways on to school. One after another, so multiply.
$ 35 − 18 = 17 :: 카페 앞이 공사 중이면? 전체에서 빼면 17가지가 남아요. // If the café corner is closed, subtract: 17 are left.
: 하루에 하나씩 가면 학교 가는 날로 7주 동안 매일 다른 길로 갈 수 있네요! // One a day, and you could walk a different way for 7 school weeks!
`;

  W.h1u4 = `
# 어느 가게에서 사면 더 쌀까? // Which store is cheaper for whom?
@ tb; ,사과//apple,빵//bread/나//me,3,2/친구//friend,1,4 :: 사려는 개수 // How many each person buys
k 3,1
~ 나는 사과 3개와 빵 2개, 친구는 사과 1개와 빵 4개를 사려고 해요. P 가게는 사과 2달러, 빵 4달러이고 Q 가게는 둘 다 3달러예요. // I want 3 apples and 2 loaves. My friend wants 1 apple and 4 loaves. At store P an apple is $2 and a loaf $4. At store Q both cost $3.
? 두 사람이 두 가게에서 낼 돈을 행렬의 곱으로 한꺼번에 구하고, 각자에게 더 싼 가게를 고르세요. // Find all four totals with one matrix product, and choose the cheaper store for each person.
- 개수 행렬(사람 × 물건)과 가격 행렬(물건 × 가게)을 만든다 // Make a quantity matrix (person × item) and a price matrix (item × store)
- 행과 열을 짝 지어 곱하고 더한다 // Multiply rows by columns and add
> ⟦3,2;1,4⟧⟦2,3;4,3⟧ :: 가운데의 "물건"이 맞물린다 // The middle "item" matches up
> = ⟦6 + 8,9 + 6;2 + 16,3 + 12⟧
> = ⟦14,15;18,15⟧ :: 행은 사람, 열은 가게 // Rows are people, columns are stores
> 나는 P, 친구는 Q || P for me, Q for my friend :: 14 < 15, 18 > 15
^ 나는 P에서 3 × 2 + 2 × 4 = 14달러 // Me at P: 3 × 2 + 2 × 4 = $14
? 다음 주에는 내가 사과 1개, 빵 1개를, 친구가 사과 2개를 더 사요. 두 주 동안의 개수 행렬은 무엇일까요? // Next week I add 1 apple and 1 loaf, and my friend adds 2 apples. What is the total quantity matrix for both weeks?
> ⟦3,2;1,4⟧ + ⟦1,1;2,0⟧ = ⟦4,3;3,4⟧ :: 같은 자리끼리 더한다 // Add matching places
? 두 가게가 모두 10% 할인하면 금액 행렬은 어떻게 될까요? 살 가게가 바뀔까요? // If both stores take 10% off, what happens to the totals? Does anyone change stores?
> 0.9⟦14,15;18,15⟧ = ⟦12.6,13.5;16.2,13.5⟧ :: 모두 같은 수를 곱하므로 순서는 그대로 // Everything is scaled alike, so the choice stays
! 가격 행렬을 앞에 놓고 곱해도 된다 :: 순서를 바꾸면 뜻이 없는 수가 나온다. 가운데 이름이 맞물려야 한다 // You may put the price matrix first :: Reversed, the numbers mean nothing. The middle labels must match
* (사람 × 물건)(물건 × 가게) = 사람 × 가게. // (person × item)(item × store) = person × store.
---
: 행렬의 곱셈은 왜 그렇게 이상하게 할까요? 장보기를 해 보면 이유를 알 수 있어요. // Why is matrix multiplication so strange? Go shopping and you will see why.
$ ⟦3,2;1,4⟧ :: 첫 행은 나, 둘째 행은 친구. 첫 열은 사과, 둘째 열은 빵이에요. // Row one is me, row two is my friend. Column one is apples, column two is bread.
$ ⟦2,3;4,3⟧ :: 가격 행렬은 행이 사과와 빵, 열이 두 가게예요. // In the price matrix the rows are apples and bread, the columns are the stores.
? 내가 P 가게에서 낼 돈은 어떻게 구하죠? // How do you find what I pay at store P?
$ 3 × 2 + 2 × 4 = 14 :: 사과 3개 곱하기 2달러, 빵 2개 곱하기 4달러, 더해서 14달러. 이게 바로 행 곱하기 열이에요! // 3 apples at 2 dollars plus 2 loaves at 4 dollars: 14. That is exactly row times column!
$ ⟦14,15;18,15⟧ :: 나머지도 똑같이 하면 네 가지 금액이 한 번에 나와요. // Do the same for the rest and all four totals appear at once.
: 나는 P 가게가 1달러 싸고, 친구는 Q 가게가 3달러 싸네요. 많이 사는 물건이 다르니까요. // P is a dollar cheaper for me, Q is three dollars cheaper for my friend, because we buy different things.
: 물건이 백 가지, 가게가 열 곳이어도 똑같아요. 그래서 컴퓨터는 행렬을 좋아한답니다. // With a hundred items and ten stores it works the same way. That is why computers love matrices.
# 갈아타면 갈 수 있을까? // Can you get there with one change?
@ flights :: 화살표는 비행기가 다니는 방향 // Arrows show the direction of flights
k 3,4
~ 세 도시 P, Q, R 사이의 비행기는 P→Q, P→R, Q→P, R→P, R→Q뿐이에요. Q에서 R로 가는 직항은 없어요. // The only flights between cities P, Q and R are P→Q, P→R, Q→P, R→P and R→Q. There is no direct flight from Q to R.
? 직항이 있으면 1, 없으면 0으로 행렬 A를 만들고, A^2 으로 꼭 두 번 타고 가는 방법의 수를 구하세요. // Make a matrix A with 1 for a flight and 0 for none. Use A^2 to count the trips with exactly two flights.
- 행은 출발, 열은 도착 (P, Q, R 순서) // Rows are departures, columns arrivals, in the order P, Q, R
- A^2 의 각 자리는 "거쳐 가는 도시"를 세는 합이다 // Each entry of A^2 adds up the possible stops
> A = ⟦0,1,1;1,0,0;1,1,0⟧
> A^2 = ⟦2,1,0;0,1,1;1,1,1⟧ :: 행 × 열 // Row × column
> Q→R: 1 :: Q→P→R로 갈 수 있다 // Q→P→R works
^ P→P가 2인 것은 P→Q→P와 P→R→P 때문이에요. // P→P is 2: P→Q→P and P→R→P.
? 직항이나 한 번 갈아타서 갈 수 있는 방법의 수는 어떤 행렬일까요? // Which matrix counts trips with one or two flights?
> A + A^2 = ⟦2,2,1;1,1,1;2,2,1⟧ :: 0이 없으므로 어디든 갈 수 있다 // No zeros, so you can get anywhere
? 꼭 세 번 타고 P에서 출발해 P로 돌아오는 방법은 몇 가지일까요? // How many trips of exactly three flights start and end at P?
> A^3 = A^2 A :: A^2 의 P행과 A의 P열을 곱한다 // Row P of A^2 times column P of A
> 2 × 0 + 1 × 1 + 0 × 1 = 1 :: P→R→Q→P
! A^2 은 각 수를 제곱한 것이다 :: 행과 열을 곱해 더해야 한다 // A^2 squares each number :: You must multiply rows by columns and add
* 연결 행렬의 n제곱은 n번 만에 가는 방법의 수. // The nth power of a connection matrix counts trips of n steps.
---
: Q 도시에서 R 도시로 가고 싶은데 직항이 없어요. 갈아타면 갈 수 있을까요? 도시가 수백 개면 어떻게 알아볼까요? // You want to fly from Q to R but there is no direct flight. Can you change planes? And what if there were hundreds of cities?
$ A = ⟦0,1,1;1,0,0;1,1,0⟧ :: 비행기가 있으면 1, 없으면 0. 지도가 숫자표가 됐어요. // 1 for a flight, 0 for none. The map has become a table of numbers.
$ Q행 = (1, 0, 0) || row Q = (1, 0, 0) :: Q에서는 P로만 갈 수 있네요. // From Q you can only fly to P.
? 두 번 타려면 가운데에서 어딘가를 거쳐야 해요. 거쳐 갈 수 있는 도시를 어떻게 셀까요? // Two flights need a stop in the middle. How do we count possible stops?
$ 1 × 1 + 0 × 0 + 0 × 0 = 1 :: P를 거치는 길은 1 곱하기 1. 두 비행기가 모두 있어야만 1이 돼요. 나머지는 0이죠. // Through P gives 1 times 1. Only when both flights exist do you get 1. The others are 0.
: 곱하고 더하기. 이건 행렬의 곱셈과 똑같아요! 그래서 A를 제곱하면 두 번 타는 방법이 한꺼번에 나와요. // Multiply and add: that is matrix multiplication! So squaring A counts all the two-flight trips at once.
$ A^2 = ⟦2,1,0;0,1,1;1,1,1⟧ :: Q행 R열이 1. Q에서 P를 거쳐 R로 가는 길이 딱 하나 있어요. // Row Q, column R is 1. There is exactly one way, through P.
: 친구의 친구를 추천해 주는 앱도 이 계산을 해요. 두 다리 건너 아는 사람을 세는 거죠. // Apps that suggest friends of friends do this too. They count people two steps away.
# 자전거는 결국 어디에 모일까? // Where do the shared bikes end up?
@ bikes :: 하루 동안 옮겨 가는 비율 // The share that moves in one day
k 3,5
~ 공유 자전거가 A역과 B역에 100대씩 있어요. 하루가 지나면 A역 자전거의 20%는 B역으로, B역 자전거의 30%는 A역으로 옮겨 가요. // Stations A and B each have 100 shared bikes. Every day 20% of A's bikes end up at B, and 30% of B's end up at A.
? 하루 뒤와 이틀 뒤에 두 역의 자전거는 몇 대씩일까요? // How many bikes are at each station after one day and after two days?
- 옮겨 가는 비율로 행렬 M을 만든다 // Make a matrix M from the shares
- 자전거 수의 행렬 앞에 M을 곱한다 // Multiply the bike column by M
> M = ⟦0.8,0.3;0.2,0.7⟧ :: 첫 행: A에 남는 비율, B에서 오는 비율 // First row: share staying at A, share coming from B
> M⟦100;100⟧ = ⟦80 + 30;20 + 70⟧ = ⟦110;90⟧ :: 하루 뒤 // After one day
> M⟦110;90⟧ = ⟦88 + 27;22 + 63⟧ = ⟦115;85⟧ :: 이틀 뒤 // After two days
^ 110 + 90 = 200, 115 + 85 = 200. 자전거는 없어지지 않아요. // 110 + 90 = 200 and 115 + 85 = 200. No bikes are lost.
? 사흘 뒤에는 어떻게 될까요? // What about after three days?
> ⟦92 + 25.5;23 + 59.5⟧ = ⟦117.5;82.5⟧ :: 약 118대와 82대. 변화가 점점 작아진다 // About 118 and 82. The changes are getting smaller
? 하루가 지나도 수가 변하지 않는 상태는 A역에 몇 대, B역에 몇 대일 때일까요? // For which numbers does nothing change from day to day?
> 0.2a = 0.3b :: 나가는 수 = 들어오는 수 // Bikes leaving = bikes arriving
> a + b = 200 → a = 120, b = 80
! 이틀 뒤는 M을 2배 하면 된다 :: M을 두 번 곱한 M^2 을 써야 한다 // For two days, double M :: Multiply by M twice, that is, use M^2
* 하루의 변화가 M이면 n일의 변화는 M^n. // If M is one day's change, n days is M^n.
---
: 공유 자전거를 타려고 갔는데 역이 텅 비어 있던 적 있나요? 회사는 자전거가 어디로 몰릴지 미리 알고 싶어 해요. // Ever found a bike station empty? The company wants to know beforehand where the bikes will pile up.
$ A: 80%, 20%,    B: 30%, 70% :: A역의 자전거는 80퍼센트가 남고 20퍼센트가 떠나요. B역은 70퍼센트가 남고 30퍼센트가 떠나죠. // At A, 80 percent stay and 20 leave. At B, 70 percent stay and 30 leave.
? 하루 뒤 A역에 있는 자전거는 어디에서 온 것들일까요? // After one day, where did the bikes at A come from?
$ 0.8 × 100 + 0.3 × 100 = 110 :: 남은 80대와 B에서 온 30대, 모두 110대예요. // 80 that stayed and 30 from B: 110.
$ ⟦0.8,0.3;0.2,0.7⟧⟦100;100⟧ = ⟦110;90⟧ :: 이 계산을 행렬 하나로 묶었어요. // One matrix packs the whole calculation.
$ ⟦110;90⟧ → ⟦115;85⟧ → ⟦117.5;82.5⟧ :: 같은 행렬을 또 곱하면 다음 날, 또 곱하면 그다음 날이에요. 5대, 2.5대. 늘어나는 양이 절반씩 줄죠? // Multiply again for the next day, and again. The change is 5, then 2.5, halving each time.
$ 0.2a = 0.3b  →  120, 80 :: 마침내 떠나는 수와 오는 수가 같아지면 멈춰요. A역에 120대, B역에 80대! // In the end bikes leaving equal bikes arriving. It settles at 120 and 80!
: 그래서 매일 밤 트럭이 자전거를 다시 옮겨 놓아요. 몇 대를 옮길지도 이 계산으로 정한답니다. // That is why trucks move bikes back every night, and this calculation says how many.
`;

  W.h1u5 = `
# 강에 들러 물을 긷는 가장 짧은 길 // The shortest way past the river
@ gr; -1,9,-3,7; =; G1,2,2.5,0; G2.5,0,7,6; G1,-2,2.5,0; p1,2,A; p7,6,B; o1,-2; p2.5,0,P :: x축이 강. 빈 점은 A를 강에 비춘 점 A′ // The x-axis is the river. The open dot is A′, the reflection of A
k 6,1,3
~ 집 A(1, 2)를 떠나 강(x축)에서 물을 긷고 밭 B(7, 6)로 가요. (단위 km) // Leave home A(1, 2), fetch water at the river (the x-axis) and go to the field B(7, 6). Units are km.
? 가장 짧은 길의 길이와 물을 긷는 점 P를 구하세요. // Find the length of the shortest route and the point P where you fetch water.
- A를 x축에 대하여 대칭이동한 A′을 구한다 // Reflect A in the x-axis to get A′
- AP = A′P 이므로 A′에서 B까지 곧은 길이 가장 짧다 // AP = A′P, so the straight line from A′ to B is shortest
- 직선 A′B가 x축과 만나는 점이 P이다 // P is where the line A′B crosses the x-axis
> A′(1, −2) :: y좌표의 부호를 바꾼다 // Change the sign of y
> √((7 − 1)^2 + (6 + 2)^2) = √(100) = 10 (km) :: 두 점 사이의 거리 // Distance between two points
> 기울기 {8|6} = {4|3} || slope {8|6} = {4|3}
> 0 = {4|3}(x − 1) − 2 → x = {5|2} :: P({5|2}, 0)
^ AP = 2.5, PB = 7.5, 더하면 10 // AP = 2.5 and PB = 7.5, which add to 10
? A(0, 4), B(6, 4)이면 가장 짧은 길은 몇 km일까요? // If A is (0, 4) and B is (6, 4), how long is the shortest route?
> A′(0, −4): √(36 + 64) = 10
? A(5, 1)에서 x축에 들르고, 다시 y축에 들러 B(1, 7)로 가는 가장 짧은 길은 얼마일까요? // Go from A(5, 1) to the x-axis, then to the y-axis, then to B(1, 7). How long is the shortest route?
> A′(5, −1), B′(−1, 7) :: A는 x축, B는 y축에 대하여 대칭이동 // Reflect A in the x-axis and B in the y-axis
> √(36 + 64) = 10
! A의 바로 아래로 내려가 물을 긷는 것이 가장 짧다 :: 2 + √(36 + 36) ≈ 10.49 로 더 길다 // Going straight down from A is shortest :: That is 2 + √(36 + 36) ≈ 10.49, which is longer
* 꺾인 길은 비추어서 곧게 편다. // Straighten a bent path by reflecting it.
---
: 아주 오래된 문제예요. 집에서 나와 강에서 말에게 물을 먹이고 밭으로 가야 해요. 강의 어디로 가야 가장 빨리 갈까요? // A very old puzzle. Leave home, water your horse at the river, go to the field. Where on the river should you stop?
? 가까운 곳으로 바로 내려가면 될까요, 아니면 밭 쪽으로 조금 비스듬히 가면 될까요? // Straight down to the nearest point, or slanting towards the field?
: 강이 거울이라고 상상해 보세요. 집 A가 물속에 비쳐 보여요. 그 점을 A 프라임이라고 해요. // Imagine the river is a mirror. The house A appears in the water. Call it A prime.
$ AP = A′P :: 강가의 어느 점에서든 진짜 집까지의 거리와 비친 집까지의 거리는 같아요. // From any point of the river, the real house and its reflection are equally far.
$ AP + PB = A′P + PB :: 그러니 우리 길은 비친 집에서 밭까지 가는 길과 길이가 같아요. 가장 짧은 건? 당연히 직선! // So our route is as long as the one from the reflection to the field. The shortest is of course a straight line!
$ A′(1, −2), B(7, 6)  →  10 :: 가로 6, 세로 8. 거리는 딱 10킬로미터네요. // 6 across, 8 up: exactly 10 kilometres.
$ P({5|2}, 0) :: 직선이 강과 만나는 곳은 x가 2.5인 점. 바로 거기서 물을 길으면 돼요. // The line crosses the river at x equal to 2.5. Stop right there.
: 빛이 거울에 부딪칠 때도, 당구공이 벽에 부딪칠 때도 바로 이 길로 가요. 자연은 이미 답을 알고 있었던 거예요! // Light on a mirror and a billiard ball on a cushion take this very path. Nature already knew the answer!
# 방송이 들리는 도로는 몇 km? // How long can you hear the station?
@ gr; -8,8,-6.5,6.5; =; O0,0,5,5; J-6,8|P-0.75,3.75; p5,0; p-1.4,4.8; p0,0 :: 원점의 방송국은 반지름 5 km까지 들린다 // The station at the origin reaches 5 km
k 4,5
~ 원점에 있는 작은 방송국의 전파는 5 km까지 닿아요. 근처에 직선 도로 3x + 4y − 15 = 0 이 지나가요. (단위 km) // A small radio station at the origin reaches 5 km. A straight road 3x + 4y − 15 = 0 passes nearby. Units are km.
? 이 도로에서 방송이 들리는 구간은 몇 km일까요? // For how many kilometres of road can you hear it?
- 방송국에서 도로까지의 거리를 구한다 // Find the distance from the station to the road
- 반지름과 비교하고 피타고라스 정리를 쓴다 // Compare with the radius and use the Pythagorean theorem
> d = |−15| ÷ √(3^2 + 4^2) = 3 :: 점과 직선 사이의 거리 // Distance from a point to a line
> 3 < 5 :: 두 점에서 만난다 // The road meets the circle twice
> √(5^2 − 3^2) = 4 :: 절반의 길이 // Half of the stretch
> 2 × 4 = 8 (km)
^ 만나는 점은 (5, 0)과 (−1.4, 4.8), 그 거리도 8이에요. // The crossing points (5, 0) and (−1.4, 4.8) are 8 apart.
? 시속 80 km로 달리면 방송을 몇 분 동안 들을 수 있을까요? // Driving at 80 km/h, for how many minutes can you hear it?
> 8 ÷ 80 = 0.1 (시간) || 8 ÷ 80 = 0.1 (h) :: 6분 // 6 minutes
? 도로 3x + 4y = k 에서 방송이 전혀 들리지 않으려면 k의 범위는 어떻게 될까요? // For which k can the station never be heard on the road 3x + 4y = k?
> |k| ÷ 5 > 5 :: 거리가 반지름보다 크다 // The distance is more than the radius
> k > 25, k < −25 :: k = ±25 이면 꼭 한 점에서만 들린다 // At k = ±25 it reaches just one point
! 들리는 구간은 2 × 5 = 10 km이다 :: 도로가 중심을 지나지 않으므로 지름보다 짧다 // The stretch is 2 × 5 = 10 km :: The road misses the centre, so it is shorter than the diameter
* 중심에서 직선까지의 거리와 반지름을 비교한다. // Compare the distance from the centre to the line with the radius.
---
: 차를 타고 가다 보면 라디오가 들리다가 지지직거리며 끊기죠? 방송국의 원에서 빠져나온 거예요. // On a drive, the radio plays and then fades into static. You have left the station's circle.
$ x^2 + y^2 = 25,    3x + 4y − 15 = 0 :: 전파는 반지름 5인 원, 도로는 직선이에요. // The signal is a circle of radius 5, the road is a line.
? 두 식을 연립해도 되지만 계산이 복잡해요. 더 빠른 방법이 없을까요? // We could solve the two together, but that is messy. Is there a quicker way?
$ d = {15|5} = 3 :: 원의 중심에서 도로까지의 거리만 구하면 돼요. 공식에 원점을 넣으면 3. // Just find the distance from the centre to the road. Put the origin in the formula: 3.
: 3은 반지름 5보다 작죠? 그러니 도로가 원을 뚫고 지나가요. 만약 5보다 컸다면 한 번도 못 들었겠죠. // 3 is less than the radius 5, so the road cuts the circle. If it were more than 5, you would hear nothing.
$ 3, 4, 5 :: 중심에서 도로에 수선을 내리면 직각삼각형이 나와요. 빗변 5, 한 변 3이니 나머지는 4. // Drop a perpendicular from the centre. Hypotenuse 5, one side 3, so the other is 4.
$ 4 × 2 = 8 :: 수선은 현을 반으로 나누니까 두 배 하면 8킬로미터예요. // The perpendicular halves the chord, so double it: 8 kilometres.
: 원과 직선은 거리 하나만 비교하면 돼요. 판별식보다 빠를 때가 정말 많답니다. // For a circle and a line, compare one distance. It is often much faster than the discriminant.
# 세 마을에서 똑같이 먼 소방서 // A fire station equally far from three towns
@ gr; -1,9,-1,7; =; G0,0,4,2; G8,0,4,2; G2,6,4,2; p0,0,A; p8,0,B; p2,6,C; o4,2 :: 빈 점이 소방서 자리 // The open dot is the fire station
k 1,2
~ 세 마을 A(0, 0), B(8, 0), C(2, 6)에서 똑같은 거리에 소방서를 지으려고 해요. (단위 km) // A fire station is to be built equally far from the towns A(0, 0), B(8, 0) and C(2, 6). Units are km.
? 소방서의 위치와 각 마을까지의 거리를 구하세요. // Find the place and its distance from each town.
- 위치를 P(x, y)로 놓는다 // Let the place be P(x, y)
- PA = PB, PA = PC 를 제곱해서 쓴다 // Write PA = PB and PA = PC, squared
> x^2 + y^2 = (x − 8)^2 + y^2 → x = 4 :: A와 B의 한가운데 세로줄 위 // On the line halfway between A and B
> 16 + y^2 = (4 − 2)^2 + (y − 6)^2 :: PA = PC
> 16 + y^2 = 4 + y^2 − 12y + 36 → y = 2
> P(4, 2), √(16 + 4) = 2√(5) ≈ 4.47 (km)
^ PC = √(2^2 + 4^2) = √(20) // PC = √(2^2 + 4^2) = √(20)
? 꼭짓점이 (0, 0), (9, 0), (3, 6)인 삼각형 판을 손가락 하나로 받치려면 어느 점을 받쳐야 할까요? // At which point does a triangular board with corners (0, 0), (9, 0) and (3, 6) balance on one finger?
> ({0 + 9 + 3|3}, {0 + 0 + 6|3}) = (4, 2) :: 무게중심 // The centroid
? 두 마을 A(1, 2), B(10, 8)을 잇는 길에서 A보다 B에 2배 가까운 곳에 정류장을 만들어요. 위치는 어디일까요? // On the road from A(1, 2) to B(10, 8), a stop is twice as close to B as to A. Where is it?
> 2 : 1 내분점 || dividing 2 : 1 :: A에서 2, B에서 1만큼 // 2 parts from A, 1 part from B
> ({20 + 1|3}, {16 + 2|3}) = (7, 6)
! 무게중심에 지으면 거리가 모두 같다 :: 무게중심은 균형점이다. 같은 거리는 외심이다 // Build at the centroid and all distances are equal :: The centroid is the balance point. Equal distance means the circumcentre
* 같은 거리라는 말은 거리의 식 두 개로 옮긴다. // "Equally far" turns into two distance equations.
---
: 불이 나면 1분이 아까워요. 세 마을 어디로든 똑같이 빨리 갈 수 있는 자리에 소방서를 지어 봅시다. // In a fire every minute counts. Let's place a station that reaches all three towns equally fast.
? 지도에서 눈으로 찍을 수도 있지만 정확하지 않아요. 자리를 모를 때 가장 먼저 할 일은 무엇일까요? // You could guess on the map, but we want it exact. What do we do first with an unknown place?
$ P(x, y) :: 이름을 붙이는 거예요! P, 좌표는 x와 y. // Name it! P, with coordinates x and y.
$ PA = PB  →  x = 4 :: A와 B에서 같은 거리면 두 마을의 한가운데 선 위에 있어야 해요. x는 4. // Equally far from A and B means on the line halfway between them: x is 4.
$ PA = PC  →  16 + y^2 = 4 + (y − 6)^2 :: C까지의 거리도 같아야 하죠. 루트는 귀찮으니까 제곱한 것끼리 비교해요. // C must be equally far too. Compare the squares to avoid the roots.
$ 12y = 24  →  y = 2 :: y 제곱이 지워지고 y는 2. 소방서는 4 콤마 2예요. // y squared cancels and y is 2. The station goes at 4, 2.
$ √(20) ≈ 4.47 :: 어느 마을이든 약 4.5킬로미터. 공평하죠? // Every town is about 4 and a half kilometres away. Fair!
: 무게중심과 헷갈리지 마세요. 무게중심은 판을 손가락으로 받치는 균형점이고, 같은 거리인 점은 외심이에요. // Do not confuse it with the centroid. That is where a board balances on a finger. The equally distant point is the circumcentre.
`;

  W.h1u6 = `
# 설문 조사에서 겹친 사람 찾기 // Overlaps in a survey
@ vn; 15; 10; 8; 7 :: 한 반 40명이 좋아하는 운동 (A 축구, B 농구) // Sports liked by a class of 40 (A soccer, B basketball)
k 3
~ 학생 40명에게 물었더니 축구를 좋아하는 학생은 25명, 농구는 18명, 둘 다 좋아하는 학생은 10명이었어요. // Of 40 students, 25 like soccer, 18 like basketball and 10 like both.
? 둘 다 좋아하지 않는 학생은 몇 명일까요? // How many like neither?
- 합집합의 원소의 개수를 구한다 // Find the number in the union
- 전체에서 뺀다 // Subtract from the whole class
> 25 + 18 − 10 = 33 :: 겹친 10명을 두 번 셌으므로 한 번 뺀다 // The 10 were counted twice, so take them off once
> 40 − 33 = 7 :: 7명 // 7 students
^ 15 + 10 + 8 + 7 = 40 // 15 + 10 + 8 + 7 = 40
? 한 가지만 좋아하는 학생은 몇 명일까요? // How many like exactly one of them?
> (25 − 10) + (18 − 10) = 23
? 둘 다 좋아하는 학생 수를 모른다면, 그 수는 적어도 몇 명이고 많아야 몇 명일까요? // If we did not know how many like both, what are the smallest and largest possible numbers?
> 25 + 18 − 40 = 3 :: 합집합이 40명을 넘을 수 없다 // The union cannot be more than 40
> 18 :: 농구를 좋아하는 학생이 모두 축구도 좋아할 때 // When everyone who likes basketball likes soccer too
! 25 + 18 = 43명이 좋아한다 :: 반 전체가 40명인데 43명일 수 없다. 겹친 사람을 뺀다 // 25 + 18 = 43 like something :: The class has only 40. Subtract the overlap
* 더하고, 겹친 만큼 한 번 뺀다. // Add, then take off the overlap once.
---
: 한 반이 40명인데 축구를 좋아하는 사람 25명, 농구를 좋아하는 사람 18명. 더하면 43명? 세 명은 어디서 나타난 걸까요? // A class of 40: 25 like soccer, 18 like basketball. That makes 43? Where did three extra people come from?
: 귀신이 아니에요. 둘 다 좋아하는 사람이 두 번 손을 든 거예요. // No ghosts. People who like both raised their hands twice.
$ 25 + 18 − 10 = 33 :: 두 번 센 10명을 한 번만 빼 주면 33명. 이것이 합집합이에요. // Take the 10 who were counted twice off once: 33. That is the union.
? 두 번 셌는데 왜 두 번 빼지 않고 한 번만 뺄까요? // They were counted twice, so why subtract only once?
: 두 번 빼면 아예 사라져 버리니까요. 한 번은 남아 있어야 해요. // Take them off twice and they vanish. They still have to count once.
$ 40 − 33 = 7 :: 전체에서 빼면 둘 다 좋아하지 않는 사람은 7명이에요. // Out of the whole class, 7 like neither.
$ 15 | 10 | 8 | 7 :: 벤다이어그램에 가운데부터 적어 보세요. 겹친 곳 10을 먼저 쓰면 나머지가 저절로 풀려요. // Fill in the Venn diagram from the middle. Write the overlap of 10 first and the rest follows.
: 뉴스에서 퍼센트를 더했더니 100이 넘는다면, 어딘가 겹친 거예요. 이제 바로 알아챌 수 있겠죠? // If percentages in the news add to more than 100, something overlaps. Now you will spot it.
# 어떤 카드를 뒤집어야 할까? // Which cards must you turn over?
@ ce; A,K,4,7 :: 한 면에는 글자, 다른 면에는 숫자가 있다 // A letter on one side, a number on the other
k 5,4
~ 카드 네 장이 있어요. 모든 카드는 한 면에 글자, 다른 면에 숫자가 적혀 있어요. // Here are four cards. Every card has a letter on one side and a number on the other.
~ "한 면이 모음이면 다른 면은 짝수이다"라는 규칙이 참인지 확인하려고 해요. // We want to test the rule "if one side is a vowel, the other side is even."
? 꼭 뒤집어 보아야 하는 카드는 어느 것일까요? // Which cards must be turned over?
- 규칙이 거짓이 되는 경우(반례)를 생각한다 // Think what would break the rule
- 반례가 될 수 있는 카드만 고른다 // Choose only cards that could be a counterexample
> 반례: 모음인데 홀수 || counterexample: a vowel with an odd number
> A: 뒷면이 홀수면 거짓 → 뒤집는다 || A: an odd back breaks it → turn
> K: 모음이 아니다 → 상관없다 || K: not a vowel → no matter
> 4: 뒷면이 무엇이든 규칙에 맞는다 → 상관없다 || 4: any back is fine → no matter
> 7: 뒷면이 모음이면 거짓 → 뒤집는다 || 7: a vowel on the back breaks it → turn
> A, 7
^ 대우 "홀수이면 모음이 아니다"가 7을 뒤집으라고 알려 줘요. // The contrapositive, "if odd, then not a vowel," tells you to turn the 7.
? "술을 마시면 19세 이상이다"를 단속해요. 맥주를 마시는 사람, 콜라를 마시는 사람, 25세, 16세 중 누구를 확인해야 할까요? // You enforce "if you drink alcohol, you are 19 or over." Whom do you check: a beer drinker, a cola drinker, a 25-year-old, a 16-year-old?
> 맥주를 마시는 사람, 16세 || the beer drinker and the 16-year-old :: 카드 문제와 똑같다 // The very same problem
? "n^2 이 짝수이면 n은 짝수이다"를 대우로 증명하세요. // Prove "if n^2 is even, then n is even" using the contrapositive.
> 대우: n이 홀수이면 n^2 도 홀수이다 || contrapositive: if n is odd, then n^2 is odd
> (2k + 1)^2 = 2(2k^2 + 2k) + 1 :: 홀수이므로 대우가 참, 원래 명제도 참 // It is odd, so both statements are true
! A와 4를 뒤집는다 :: 4를 뒤집는 것은 역을 확인하는 것이다. 규칙은 짝수의 뒷면을 정하지 않았다 // Turn A and 4 :: Turning the 4 tests the converse. The rule says nothing about the back of an even number
* 규칙을 시험하려면 반례를 찾고, 대우를 생각한다. // To test a rule, hunt for a counterexample and think of the contrapositive.
---
: 이 문제는 심리학자가 만든 유명한 퍼즐이에요. 어른도 열 명 중 아홉 명은 틀린다고 해요. 도전해 볼까요? // This famous puzzle was made by a psychologist. About nine adults in ten get it wrong. Ready?
$ A   K   4   7 :: 규칙은 모음이면 뒷면이 짝수. 어떤 카드를 뒤집어야 규칙을 확인할 수 있을까요? // The rule: a vowel has an even number behind it. Which cards must we turn?
? 잠깐 멈추고 골라 보세요. A를 골랐나요? 또 하나는요? // Stop and choose. Did you pick A? And the other one?
: A는 맞아요. 뒤가 홀수면 규칙이 깨지니까요. 많은 사람이 두 번째로 4를 골라요. 그런데 4 뒤에 자음이 있어도 규칙은 멀쩡해요. // A is right, since an odd back breaks the rule. Many people pick 4 next. But a consonant behind the 4 breaks nothing.
$ 7 :: 정답은 7이에요! 7 뒤에 모음이 숨어 있으면, 모음인데 홀수. 바로 반례죠. // The answer is 7! If a vowel hides behind it, that is a vowel with an odd number: a counterexample.
$ p → q   ⇔   ~q → ~p :: 원래 명제와 대우는 언제나 함께 참이에요. 홀수이면 모음이 아니다. 그래서 홀수인 7을 봐야 해요. // A statement and its contrapositive are always true together. If odd, not a vowel. So look at the odd one.
$ q → p :: 4를 고른 사람은 역을 확인한 거예요. 역은 참일 수도 거짓일 수도 있어요. // Choosing 4 tests the converse, which may or may not be true.
: 신기하게도 나이를 확인하는 문제로 바꾸면 거의 다 맞혀요. 헷갈리면 이렇게 익숙한 이야기로 바꿔 보세요. // Strangely, almost everyone gets it right as an ID-check problem. When confused, change it to a story you know.
# 같은 넓이, 가장 짧은 울타리 // Same area, shortest fence
@ rects :: 넓이는 모두 36, 둘레는 다르다 // All have area 36, but the perimeters differ
k 6
~ 넓이가 36 m^2 인 직사각형 텃밭을 만들고 둘레에 울타리를 쳐요. 울타리는 짧을수록 좋아요. // A rectangular garden of 36 m^2 gets a fence all around. The shorter the fence, the better.
? 울타리의 길이는 적어도 몇 m이고, 그때 텃밭은 어떤 모양일까요? // What is the least length of fence, and what shape is the garden then?
- 한 변을 x로 놓고 다른 변을 나타낸다 // Let one side be x and write the other
- 합과 곱을 잇는 부등식(산술·기하평균)을 쓴다 // Use the inequality linking sum and product
- 등호가 되는 때를 확인한다 // Check when equality holds
> 다른 변 {36|x} || the other side {36|x} :: 넓이가 36 // The area is 36
> x + {36|x} ≥ 2√(x × {36|x}) = 12 :: a + b ≥ 2√(ab), 두 수가 양수 // a + b ≥ 2√(ab) for positive numbers
> 2 × 12 = 24 (m) :: 둘레 // The perimeter
> x = {36|x} → x = 6 :: 정사각형일 때 // When it is a square
^ 4 × 9는 둘레 26, 3 × 12는 둘레 30으로 더 길어요. // 4 × 9 has perimeter 26 and 3 × 12 has 30, both longer.
? x > 0 일 때 x + {9|x} 의 최솟값과 그때의 x를 구하세요. // For x > 0, find the minimum of x + {9|x} and the x that gives it.
> x + {9|x} ≥ 2√(9) = 6, x = 3
? 한쪽이 강이라 세 변에만 울타리를 쳐서 넓이 50 m^2 인 텃밭을 만들어요. 울타리는 적어도 몇 m일까요? // One side is a river, so only three sides are fenced, for an area of 50 m^2. What is the least fence?
> 2x + y, xy = 50 :: 강에 수직인 변 x가 두 개 // Two sides x go away from the river
> 2x + y ≥ 2√(2xy) = 20 (m) :: 2x = y 일 때, 곧 5 m × 10 m // When 2x = y, that is 5 m × 10 m
! x + {36|x} ≥ 2√(x) 이므로 최솟값은 정할 수 없다 :: 두 수의 곱 x × {36|x} = 36 이 일정하므로 최솟값이 정해진다 // The minimum depends on x :: The product x × {36|x} = 36 is constant, so the minimum is fixed
* 곱이 일정하면 두 수가 같을 때 합이 가장 작다. // With a fixed product, the sum is least when the two are equal.
---
: 텃밭의 넓이는 36제곱미터로 정해졌어요. 울타리 값을 아끼려면 어떤 모양이 좋을까요? // The garden must be 36 square metres. Which shape saves the most fence?
$ 3 × 12: 30,    4 × 9: 26,    6 × 6: 24 :: 몇 가지 해 보니 정사각형에 가까울수록 둘레가 짧아져요. // Try a few. The closer to a square, the shorter the fence.
? 24보다 더 짧은 게 있지 않을까요? 6.1이나 5.9는요? 전부 해 볼 수는 없는데 말이죠. // Could something beat 24? What about 6.1 or 5.9? We cannot try them all.
$ (√(a) − √(b))^2 ≥ 0 :: 이럴 때 절대부등식이 필요해요. 제곱은 언제나 0 이상이죠. // This is where an inequality that is always true helps. A square is never negative.
$ a + b ≥ 2√(ab) :: 펼치면 이 부등식이 나와요. 합은 언제나 곱의 제곱근의 두 배 이상이에요. // Expand it and you get this: a sum is at least twice the root of the product.
$ x + {36|x} ≥ 12 :: 두 변의 곱은 늘 36. 그러니 합은 절대로 12보다 작아질 수 없어요. // The product of the sides is always 36, so the sum can never fall below 12.
$ x = 6  →  24 :: 딱 12가 되는 건 두 변이 같을 때, 정사각형이에요. 더 짧은 울타리는 세상에 없습니다! // It equals 12 only when the sides match: a square. No shorter fence exists!
: 해 보고 짐작한 것과 증명한 것은 달라요. 증명하고 나면 더 찾아볼 필요가 없죠. 그게 부등식의 힘이에요. // Guessing from examples is one thing, proving another. Once proved, you can stop searching. That is the power of an inequality.
`;

  W.h1u7 = `
# 쿠폰은 어떤 순서로 쓸까? // Which coupon should you use first?
@ ex; 100 → 80 → 70; 100 → 90 → 72 :: 위는 20% 할인 먼저, 아래는 10달러 할인 먼저 // Above: 20% off first. Below: $10 off first
k 2,3
~ 20% 할인 쿠폰과 10달러 할인 쿠폰을 둘 다 쓸 수 있어요. 100달러짜리 운동화를 사려고 해요. // You have a "20% off" coupon and a "$10 off" coupon and may use both. The shoes cost $100.
? 어떤 순서로 쓰는 것이 더 싸고, 값이 달라져도 언제나 그럴까요? // Which order is cheaper, and is that true for every price?
- 두 쿠폰을 함수 f, g로 나타낸다 // Write the coupons as functions f and g
- 합성함수를 두 순서로 만들어 비교한다 // Compose them in both orders and compare
> f(x) = 0.8x, g(x) = x − 10
> g(f(x)) = 0.8x − 10 :: 20% 할인 먼저 // 20% off first
> f(g(x)) = 0.8(x − 10) = 0.8x − 8 :: 10달러 할인 먼저 // $10 off first
> 70, 72 :: x = 100. 20% 할인을 먼저 쓰면 언제나 2달러 싸다 // At x = 100. Using 20% first always saves $2 more
^ 두 식의 차 (0.8x − 8) − (0.8x − 10) = 2 // The difference (0.8x − 8) − (0.8x − 10) is 2
? 20% 할인과 세금 13%는 어떤 순서로 계산해야 더 쌀까요? // Is it cheaper to take 20% off before or after 13% tax?
> 1.13 × 0.8x = 0.8 × 1.13x :: 곱하기끼리는 순서를 바꾸어도 같다 // Two multiplications can be swapped: no difference
? 20% 할인 다음에 10달러 할인을 받아 54달러를 냈어요. 원래 값은 얼마였을까요? // After 20% off and then $10 off you paid $54. What was the original price?
> 0.8x − 10 = 54 → x = {54 + 10|0.8} = 80 :: 역함수: 나중 것부터 거꾸로 푼다 // The inverse: undo the last step first
! g(f(x))는 g를 먼저 계산한다 :: 안쪽에 있는 f를 먼저 계산한다 // In g(f(x)), g comes first :: The inside one, f, comes first
* 합성은 안쪽부터, 역함수는 바깥부터 푼다. // Compose from the inside out; undo from the outside in.
---
: 쿠폰이 두 장! 그런데 어느 것을 먼저 써야 할까요? 점원에게 순서를 부탁하면 돈을 아낄 수도 있어요. // Two coupons! Which goes first? Asking for the right order could save you money.
? 20퍼센트 할인을 먼저, 아니면 10달러 할인을 먼저? 느낌으로 골라 보세요. // 20 percent first, or 10 dollars first? Go with your gut.
$ 100 → 80 → 70 :: 20퍼센트를 먼저 쓰면 80달러, 거기서 10달러를 빼면 70달러. // 20 percent first gives 80, then 10 dollars off makes 70.
$ 100 → 90 → 72 :: 10달러를 먼저 쓰면 90달러, 거기서 20퍼센트를 빼면 72달러. 2달러 더 비싸네요! // 10 dollars first gives 90, then 20 percent off makes 72. Two dollars more!
$ g(f(x)) = 0.8x − 10,    f(g(x)) = 0.8x − 8 :: 함수로 쓰면 이유가 보여요. 10달러를 먼저 빼면, 그 10달러까지 20퍼센트 깎여서 8달러어치만 할인된 거예요. // The functions show why. Take off the 10 dollars first and that 10 gets reduced by 20 percent, so it is worth only 8.
: 그래서 운동화가 얼마든 차이는 언제나 2달러예요. 합성함수는 순서를 바꾸면 달라진다는 것, 꼭 기억하세요. // So whatever the price, the difference is always 2 dollars. Swap the order of a composition and the result changes.
$ 54 → 64 → 80 :: 거꾸로 원래 값을 찾을 때는 나중에 한 일부터 되돌려요. 10을 더하고, 0.8로 나누기. // To go back, undo the last step first: add 10, then divide by 0.8.
: 양말을 신고 신발을 신었으면, 벗을 때는 신발부터죠? 역함수도 똑같아요. // Socks, then shoes. To undo it, shoes come off first. Inverse functions work the same way.
# 여럿이 나누면 한 사람 몫은? // The cost each when you share
@ gr; -2,26,-14,150; J0.9,26|H120,0,20; Y20; p8,35; x8; y20 :: 가로는 사람 수, 세로는 한 사람이 낼 돈(달러) // Across: number of people. Up: dollars each
k 4
~ 스키장 통나무집을 빌리는 데 120달러이고, 리프트 표는 한 사람에 20달러예요. 집값은 모두 똑같이 나누어 내요. // A ski cabin costs $120 to rent, and a lift ticket is $20 each. Everyone shares the rent equally.
? x명이 갈 때 한 사람이 낼 돈을 식으로 쓰고, 35달러보다 적게 내려면 적어도 몇 명이 가야 하는지 구하세요. // Write the cost each for x people. How many people are needed for it to be less than $35?
- 나누어 내는 돈과 각자 내는 돈을 나눈다 // Split the shared cost from the personal cost
- 부등식을 세운다 // Write an inequality
> y = {120|x} + 20 :: 점근선은 x = 0, y = 20 // Asymptotes x = 0 and y = 20
> {120|x} + 20 < 35 → {120|x} < 15
> x > 8 :: x는 사람 수라서 양수 // x is a number of people, so positive
> 9명 || 9 people :: 8명이면 꼭 35달러 // With 8 it is exactly $35
^ 9명: 120 ÷ 9 + 20 ≈ 33.3 // 9 people: 120 ÷ 9 + 20 ≈ 33.3
? 사람이 아주 많아지면 한 사람 몫은 얼마에 가까워질까요? 20달러가 될 수도 있을까요? // With a huge group, what does the cost approach? Can it ever equal $20?
> x → ∞, y → 20 :: 점근선. {120|x} 는 0이 되지 않으므로 20달러가 될 수는 없다 // The asymptote. {120|x} is never 0, so never exactly $20
? 10타수 3안타인 선수가 앞으로 계속 안타를 쳐요. 타율이 5할 이상이 되려면 안타를 몇 개 더 쳐야 할까요? // A batter has 3 hits in 10 at-bats and now hits every time. How many more hits bring the average to at least 0.5?
> {3 + k|10 + k} ≥ {1|2} → 6 + 2k ≥ 10 + k :: 분모가 양수이므로 곱해도 된다 // The denominator is positive, so multiply
> k ≥ 4 :: 4개 // 4 hits
! 사람이 2배가 되면 한 사람 몫은 절반이 된다 :: 집값만 절반이 되고 리프트 표 20달러는 그대로이다 // Twice the people, half the cost each :: Only the rent halves. The $20 ticket stays
* 나누어 내는 돈은 줄고, 각자 내는 돈은 점근선이 된다. // The shared part shrinks; the personal part is the asymptote.
---
: 친구들과 스키 여행을 가요. 많이 갈수록 싸질 텐데, 몇 명이 가야 35달러 아래로 내려갈까요? // A ski trip with friends. The more the cheaper, but how many do we need to get under 35 dollars?
$ {120|x} + 20 :: 집값 120달러는 x명이 나누고, 리프트 표 20달러는 각자 내요. // The 120 dollar rent is shared by x people. The 20 dollar ticket is personal.
$ 1: 140,    2: 80,    4: 50,    8: 35 :: 혼자 가면 140달러, 둘이면 80, 넷이면 50. 처음에는 확 줄어들다가 점점 천천히 줄어요. // Alone it is 140, with two 80, with four 50. It drops fast at first, then slower and slower.
? 그럼 백 명, 천 명이 가면 공짜에 가까워질까요? // So with a hundred or a thousand people, does it get close to free?
$ y = 20 :: 아니에요. 표값 20달러 아래로는 절대 못 내려가요. 이것이 점근선이에요. // No. It can never go below the 20 dollar ticket. That is the asymptote.
$ {120|x} < 15  →  x > 8 :: 35달러보다 적으려면 집값이 15달러보다 적어야 하고, 그러려면 8명보다 많아야 해요. // To be under 35, the rent share must be under 15, so more than 8 people.
: 8명이면 딱 35달러라서 안 돼요. 답은 9명! 사람은 8.1명이 올 수 없으니까 마지막에 꼭 상황을 보세요. // Eight gives exactly 35, which is not less. So 9! You cannot bring 8.1 people, so always check the story.
: 유리함수를 보면 무엇이 나누어지고 무엇이 그대로인지 찾아보세요. 점근선의 뜻이 보일 거예요. // In a rational function, ask what is shared and what stays. The asymptote will make sense.
# 바퀴 자국으로 알아낸 속력 // Speed from the skid marks
@ gr; -5,60,-12,116; R14; p25,70; x25; y70 :: 가로는 미끄러진 거리 d(m), 세로는 속력 v(km/h) // Across: skid length d (m). Up: speed v (km/h)
k 5,3
~ 경찰은 도로의 바퀴 자국으로 사고 차의 속력을 알아내요. 어떤 도로에서 미끄러진 거리가 d m이면 속력은 약 v = 14√(d) (km/h)예요. // Police work out a car's speed from its skid marks. On a certain road, a skid of d m means a speed of about v = 14√(d) km/h.
? 25 m 미끄러진 차의 속력을 구하고, 제한 속력 60 km/h를 지켰는지 말하세요. // How fast was a car that skidded 25 m? Did it obey the 60 km/h limit?
- d에 25를 넣는다 // Put in d = 25
- 제한 속력과 비교한다 // Compare with the limit
> v = 14√(25) = 14 × 5 = 70 (km/h)
> 70 > 60 :: 과속이다 // Speeding
^ 60 km/h였다면 (60 ÷ 14)^2 ≈ 18.4 m만 미끄러졌을 거예요. // At 60 km/h it would skid only (60 ÷ 14)^2 ≈ 18.4 m.
? 속력에서 미끄러진 거리를 구하는 함수를 만들고, 속력이 2배가 되면 거리는 몇 배가 되는지 말하세요. // Write the skid length as a function of speed. What happens to it when the speed doubles?
> v = 14√(d) → d = {v^2|196} :: 역함수. v ≥ 0 // The inverse, for v ≥ 0
> 4배 || 4 times :: v^2 이므로 // Because of v^2
? 함수 y = √(x + 2) 와 그 역함수의 그래프는 어디에서 만날까요? // Where does the graph of y = √(x + 2) meet that of its inverse?
> √(x + 2) = x → x^2 − x − 2 = 0 :: 늘어나는 함수와 역함수는 y = x 위에서 만난다 // An increasing function meets its inverse on y = x
> x = 2, −1 → (2, 2) :: √ 는 0 이상이므로 −1은 버린다 // A root is not negative, so drop −1
! 속력이 2배면 미끄러지는 거리도 2배이다 :: 거리는 속력의 제곱에 비례하므로 4배이다 // Twice the speed, twice the skid :: It grows with the square, so 4 times
* 제곱근의 역은 제곱. 범위도 함께 바꾼다. // The inverse of a square root is a square. Swap the ranges too.
---
: 사고가 난 도로에 검은 바퀴 자국이 길게 남아 있어요. 운전자는 천천히 달렸다고 말하는데, 자국은 뭐라고 할까요? // Long black skid marks lie on the road. The driver says they were going slowly. What do the marks say?
$ v = 14√(d) :: 미끄러진 거리의 제곱근에 14를 곱하면 속력이 나와요. // Take the root of the skid length and multiply by 14.
$ 14 × √(25) = 70 :: 자국이 25미터니까 루트 25는 5, 시속 70킬로미터. 제한 속력 60을 넘었네요! // The marks are 25 metres. Root 25 is 5, so 70 kilometres per hour. Over the limit of 60!
? 거꾸로, 시속 60이었다면 몇 미터 미끄러졌을까요? // And if it had been doing 60, how long would the marks be?
$ d = {v^2|196} :: 제곱근을 되돌리는 건 제곱이에요. 양쪽을 14로 나누고 제곱하면 역함수가 나와요. // Squaring undoes a square root. Divide by 14 and square: that is the inverse function.
$ 3600 ÷ 196 ≈ 18.4 :: 약 18미터. 7미터 더 미끄러진 게 과속의 증거예요. // About 18 metres. The extra 7 metres give the driver away.
$ (2v)^2 = 4v^2 :: 여기서 무서운 사실! 속력이 두 배면 미끄러지는 거리는 네 배예요. // And here is the scary part: double the speed and the skid is four times as long.
: 비가 오는 길에서는 훨씬 더 길어져요. 그래서 학교 앞에서는 천천히 달려야 하는 거예요. // On a wet road it is longer still. That is why cars must go slowly near schools.
`;
})(typeof window !== 'undefined' ? window : globalThis);
