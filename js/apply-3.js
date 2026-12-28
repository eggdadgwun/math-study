/* 중3 응용 카드. 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.applyText;

  W.g3u1 = `
# A4 용지에 숨은 제곱근 // The square root hidden in A4 paper
@ paper :: 반으로 잘라도 가로와 세로의 비가 똑같다 // Cut it in half and the shape stays the same
k 1,4
~ A4 용지를 반으로 접으면 A5가 되는데, 크기만 작아지고 모양은 똑같아요. 아무 종이나 그런 것은 아니에요! // Fold A4 paper in half and you get A5: smaller, but exactly the same shape. Most rectangles do not do this!
? 짧은 변이 1일 때 긴 변의 길이 x를 구하세요. // If the short side is 1, how long is the long side x?
- 반으로 접은 종이의 두 변을 구한다 // Find the sides after folding
- 모양이 같다는 것을 비례식으로 쓴다 // Write "same shape" as a proportion
- 제곱해서 나온 수의 양의 제곱근을 고른다 // Take the positive square root
> 접은 종이: 짧은 변 {x|2}, 긴 변 1 || folded: short {x|2}, long 1 :: 긴 변이 반으로 줄어 짧은 변이 된다 // The long side is halved and becomes the short one
> x : 1 = 1 : {x|2} :: 긴 변 : 짧은 변이 같다 // Long : short is the same
> {x^2|2} = 1, x^2 = 2
> x = √(2) :: 길이이므로 양수만. 약 1.414 // A length is positive: about 1.414
^ A4는 210 mm × 297 mm이고 297 ÷ 210 ≈ 1.414 // A4 is 210 mm × 297 mm, and 297 ÷ 210 ≈ 1.414
? A5의 긴 변은 210 mm예요. A5의 짧은 변은 약 몇 mm일까요? // The long side of A5 is 210 mm. About how long is its short side?
> 210 ÷ √(2) = 105√(2) :: 분모를 유리화한다 // Rationalize the denominator
> 105 × 1.414 ≈ 148 :: 약 148 mm // About 148 mm
? 복사기로 A4를 넓이가 2배인 A3로 확대하려면 배율을 몇 %로 맞춰야 할까요? // To enlarge A4 to A3, which has twice the area, what percentage do you set on a copier?
> k^2 = 2 :: 길이가 k배면 넓이는 k^2 배 // Lengths × k gives areas × k^2
> k = √(2) ≈ 1.41 :: 200%가 아니라 약 141% // About 141%, not 200%
! 넓이가 2배이니 길이도 2배이다 :: 길이가 2배면 넓이는 4배이다. 길이는 √(2) 배이다 // Twice the area means twice the length :: Twice the length gives 4 times the area. The length is √(2) times
* 넓이가 2배면 길이는 √(2) 배. // Twice the area means √(2) times the length.
---
: 책상 위의 복사 용지를 한 장 들어 반으로 접어 보세요. 크기는 작아졌는데 모양은 그대로죠? 이 평범한 종이 안에 무리수가 숨어 있어요. // Take a sheet of copy paper and fold it in half. Smaller, but the same shape, right? An irrational number is hiding in that ordinary page.
$ 1, x :: 짧은 변을 일, 긴 변을 엑스라고 해요. // Call the short side one and the long side x.
? 반으로 접으면 새 종이의 짧은 변은 얼마가 될까요? // After folding, how long is the new short side?
$ {x|2}, 1 :: 엑스의 절반이 짧은 변이 되고, 원래 짧던 일이 이제 긴 변이 돼요. // Half of x becomes the short side, and the old short side, one, is now the long one.
$ x : 1 = 1 : {x|2} :: 모양이 같다는 건 긴 변과 짧은 변의 비가 같다는 뜻이에요. // Same shape means the ratio of long to short is the same.
$ x^2 = 2 :: 비례식을 풀면 엑스를 두 번 곱해서 이가 돼요. 제곱해서 이가 되는 양수, 바로 루트 이! // Solve the proportion and x times x is two. The positive number whose square is two is root two!
$ 297 ÷ 210 ≈ 1.414 :: 실제 종이를 재 보면 이백구십칠 나누기 이백십은 약 일 점 사일사. 정말이네요. // Measure a real sheet: two hundred ninety-seven over two hundred ten is about one point four one four. It is true.
: 그래서 복사기에 백사십일 퍼센트라는 이상한 숫자가 있는 거예요. 넓이를 두 배로 하려면 길이를 루트 이 배로 늘려야 하니까요. // That is why copiers have an odd button marked one hundred forty-one percent. To double the area, stretch lengths by root two.
: 넓이가 두 배라고 길이도 두 배가 아니에요. 두 배로 늘리면 네 장이 필요해진답니다. // Doubling the area does not double the length. Double the length and you would need four sheets.
# 정사각형 화단 세 개를 나란히 // Three square flower beds in a row
@ squares; 18; 32; 50 :: 한 변의 길이는 넓이의 양의 제곱근 // Each side is the positive square root of the area
k 6,1
~ 담장을 따라 넓이가 18 m^2, 32 m^2, 50 m^2 인 정사각형 화단 세 개를 빈틈없이 나란히 붙여 만들었어요. // Three square flower beds with areas 18 m^2, 32 m^2 and 50 m^2 stand side by side along a wall.
? 담장을 따라 화단 전체의 길이는 몇 m일까요? // How long is the whole row along the wall?
- 넓이에서 한 변의 길이를 구한다 // Get each side from its area
- 제곱인 인수를 근호 밖으로 꺼낸다 // Take square factors out of the root
- 근호 안이 같은 것끼리 더한다 // Add the terms with equal roots
> √(18) + √(32) + √(50) :: 한 변 = √(넓이) // Side = √(area)
> 3√(2) + 4√(2) + 5√(2) :: 18 = 9 × 2, 32 = 16 × 2, 50 = 25 × 2 // 18 = 9 × 2, 32 = 16 × 2, 50 = 25 × 2
> 12√(2) :: 근호 안이 같으므로 계수끼리 더한다 // Same root, so add the coefficients
> 약 16.97 m || about 16.97 m :: √(2) ≈ 1.414
^ 4.24 + 5.66 + 7.07 = 16.97 // 4.24 + 5.66 + 7.07 = 16.97
? 넓이가 12 m^2 와 27 m^2 인 정사각형 두 개를 나란히 붙이면 전체 길이는 얼마일까요? // Two squares of area 12 m^2 and 27 m^2 stand side by side. How long is the row?
> 2√(3) + 3√(3) = 5√(3) :: 약 8.66 m // About 8.66 m
? 넓이가 8 m^2 와 18 m^2 인 두 화단을 없애고, 넓이의 합이 같은 정사각형 화단 하나를 만들어요. 한 변의 길이는 √(8) + √(18) 과 같을까요? // Two beds of area 8 m^2 and 18 m^2 are replaced by one square bed of the same total area. Is its side equal to √(8) + √(18)?
> √(8 + 18) = √(26) ≈ 5.10 :: 새 한 변 // The new side
> √(8) + √(18) = 5√(2) ≈ 7.07 :: 나란히 놓은 길이 // The length side by side
> 같지 않다 || not equal
! √(18) + √(32) = √(50) :: 근호 안의 수를 더할 수 없다. 3√(2) + 4√(2) = 7√(2) 이다 // √(18) + √(32) = √(50) :: You cannot add inside the roots. It is 3√(2) + 4√(2) = 7√(2)
* 근호 안을 같게 만든 다음 계수만 더한다. // Make the roots alike, then add only the coefficients.
---
: 담장 아래에 네모난 화단 세 개를 나란히 만들었어요. 넓이는 아는데 길이는 안 재어 봤네요. 줄자 없이 알 수 있을까요? // Three square flower beds stand along a wall. We know the areas but never measured the lengths. Can we do it without a tape?
$ √(18), √(32), √(50) :: 정사각형의 한 변은 넓이의 제곱근이에요. 루트 십팔, 루트 삼십이, 루트 오십. // The side of a square is the square root of its area: root eighteen, root thirty-two, root fifty.
? 세 수는 모양이 다 달라 보여요. 이대로 더할 수 있을까요? // They all look different. Can we add them as they are?
: 아직은 안 돼요. 사과와 배를 더할 수 없듯이 근호 안이 다르면 합칠 수 없어요. // Not yet. Like apples and pears, different roots cannot be combined.
$ √(18) = √(9 × 2) = 3√(2) :: 그런데 십팔 안에 제곱수 구가 들어 있어요. 구는 밖으로 나오면서 삼이 되죠. // But eighteen contains the square number nine. It steps outside the root as a three.
$ 3√(2) + 4√(2) + 5√(2) :: 삼십이에서는 사가, 오십에서는 오가 나와요. 놀랍게도 모두 루트 이만 남았네요! // Thirty-two gives a four and fifty gives a five. Surprise: only root two is left in all of them!
$ 12√(2) ≈ 16.97 :: 이제 삼 더하기 사 더하기 오. 십이 루트 이, 약 십칠 미터예요. // Now three plus four plus five: twelve root two, about seventeen metres.
: 근호 안의 수끼리 더하면 안 되는 까닭, 화단으로 보면 분명해요. 두 화단을 나란히 놓은 길이와 한 덩어리로 합친 화단의 한 변은 다르니까요. // Why can't we add inside the roots? The beds show it. Two beds side by side are longer than one combined square.
: 제곱수를 꺼내고, 같은 것끼리 모은다. 문자식에서 동류항을 모으던 것과 똑같아요. // Pull out the squares, collect the like ones. It is just like collecting like terms in algebra.
# 전망대에서는 얼마나 멀리 보일까? // How far can you see from a tower?
@ gr; -10,240,-6,62; R3.6; p25,18,(25,18); p100,36,(100,36) :: 가로는 눈높이 h(m), 세로는 보이는 거리 d(km) // Across: eye height h (m). Up: distance d (km)
k 1,3
~ 지구가 둥글기 때문에 높은 곳에 오를수록 멀리 보여요. 눈높이가 h m일 때 수평선까지의 거리는 약 d = 3.6√(h) km예요. // Because the Earth is round, you see farther from higher up. From a height of h m the horizon is about d = 3.6√(h) km away.
? 높이 25 m인 등대와 100 m인 전망대에서 보이는 거리를 각각 구하고 비교하세요. // Find and compare the distances seen from a 25 m lighthouse and a 100 m tower.
- h에 높이를 넣어 제곱근을 구한다 // Put in the heights and take the square roots
- 높이의 배수와 거리의 배수를 비교한다 // Compare how many times higher and how many times farther
> 3.6 × √(25) = 3.6 × 5 = 18 (km) :: 등대 // The lighthouse
> 3.6 × √(100) = 3.6 × 10 = 36 (km) :: 전망대 // The tower
> 100 ÷ 25 = 4, 36 ÷ 18 = 2 :: 높이는 4배인데 거리는 2배 // 4 times as high, only 2 times as far
^ √(4h) = 2√(h) 이므로 언제나 그래요. // It is always so, because √(4h) = 2√(h).
? 54 km 떨어진 섬이 보이려면 눈높이가 몇 m여야 할까요? // How high must you be to see 54 km?
> 54 = 3.6√(h), √(h) = 15 :: 3.6으로 나눈다 // Divide by 3.6
> h = 225 :: 양변을 제곱한다. 225 m // Square both sides: 225 m
? 물체를 h m 높이에서 떨어뜨리면 땅에 닿기까지 약 √({h|5}) 초가 걸려요. 45 m와 80 m에서 떨어뜨린 두 공은 몇 초 차이로 떨어질까요? // An object dropped from h m takes about √({h|5}) seconds to land. How many seconds apart do balls from 45 m and 80 m land?
> √(9) = 3, √(16) = 4 :: 45 ÷ 5 = 9, 80 ÷ 5 = 16 // 45 ÷ 5 = 9 and 80 ÷ 5 = 16
> 4 − 3 = 1 :: 1초 // 1 second
! 높이가 4배이니 4배 멀리 보인다 :: 제곱근이므로 √(4) = 2배이다 // 4 times higher means 4 times farther :: It is a square root, so √(4) = 2 times
* 제곱근 관계에서는 2배가 되려면 4배가 필요하다. // With a square root, doubling the result takes 4 times the input.
---
: 높은 산에 오르면 멀리까지 보이죠? 지구가 평평하다면 어디서나 끝없이 보일 텐데, 둥글기 때문에 높이가 중요해요. // Climb a mountain and you see far. If the Earth were flat you could see forever, but it is round, so height matters.
$ d = 3.6√(h) :: 눈높이의 제곱근에 삼 점 육을 곱하면 보이는 거리가 킬로미터로 나와요. // Take the root of your eye height, multiply by three point six, and you get the distance in kilometres.
$ 3.6 × √(25) = 18 :: 이십오 미터 등대에서는 루트 이십오가 오니까 십팔 킬로미터. // From a twenty-five metre lighthouse, the root is five, so eighteen kilometres.
? 백 미터 전망대는 등대보다 네 배 높아요. 네 배 멀리 보일까요? // A hundred metre tower is four times as high. Can you see four times as far?
$ 3.6 × √(100) = 36 :: 루트 백은 십이니까 삼십육 킬로미터. 겨우 두 배예요! // Root one hundred is ten, so thirty-six kilometres. Only twice as far!
: 제곱근은 욕심쟁이예요. 두 배를 얻으려면 네 배를, 세 배를 얻으려면 아홉 배를 내야 해요. // Square roots are greedy. To get double you must pay four times, to get triple, nine times.
$ 54 = 3.6√(h) → √(h) = 15 → h = 225 :: 거꾸로도 해 볼까요? 오십사 킬로미터를 보려면 루트 에이치가 십오. 제곱하면 이백이십오 미터예요. // Backwards: to see fifty-four kilometres, the root must be fifteen. Square it: two hundred twenty-five metres.
: 그래프가 점점 누워 가는 것도 같은 까닭이에요. 올라갈수록 얻는 것이 줄어들거든요. // That is why the graph flattens out. The higher you go, the less each extra metre gives.
`;

  W.g3u2 = `
# 계산기보다 빠른 곱셈 // Faster than a calculator
@ ex; 103 × 97; (100 + 3)(100 − 3); 100^2 − 3^2 :: 100에서 똑같이 3만큼 떨어진 두 수 // Two numbers the same distance, 3, from 100
k 1,2
~ 학교 강당에 의자가 103개씩 97줄 놓여 있어요. 모두 몇 개인지 머릿속으로 구해 봐요. // A hall has 97 rows of 103 chairs. Find the total in your head.
? 103 × 97 을 곱셈 공식으로 계산하세요. // Work out 103 × 97 with a product formula.
- 두 수의 한가운데를 찾는다 // Find the number halfway between them
- 합과 차의 곱으로 바꾼다 // Write them as a sum and a difference
> 103 = 100 + 3, 97 = 100 − 3 :: 한가운데는 100 // Halfway is 100
> (100 + 3)(100 − 3) = 100^2 − 3^2 :: (a + b)(a − b) = a^2 − b^2
> 10000 − 9 = 9991 :: 9991개 // 9991 chairs
^ 일의 자리: 3 × 7 = 21, 끝자리 1이 맞아요. // Last digit: 3 × 7 = 21 ends in 1, as it should.
? 한 변이 52 m인 정사각형 운동장의 넓이를 암산으로 구하세요. // Find the area of a square field with side 52 m in your head.
> (50 + 2)^2 = 2500 + 200 + 4 :: 가운데 항 2 × 50 × 2를 잊지 않는다 // Do not forget the middle term 2 × 50 × 2
> 2704 (m^2)
? 한 변이 75 cm인 색종이에서 한 변이 25 cm인 정사각형을 오려 냈어요. 남은 넓이를 가장 빠르게 구해 보세요. // A 25 cm square is cut from a 75 cm square. Find the remaining area the quickest way.
> 75^2 − 25^2 = (75 + 25)(75 − 25) :: 제곱의 차를 인수분해한다 // Factor the difference of squares
> 100 × 50 = 5000 (cm^2)
! 52^2 = 50^2 + 2^2 = 2504 :: 가운데 항 200이 빠졌다. 2704이다 // 52^2 = 50^2 + 2^2 = 2504 :: The middle term 200 is missing. It is 2704
* 가까운 쉬운 수에서 얼마나 떨어졌는지 보면 공식이 보인다. // Look at the distance from an easy number and the formula appears.
---
: 백세 곱하기 구십칠! 계산기를 꺼내기 전에 잠깐. 이 문제에는 비밀 통로가 있어요. // One hundred three times ninety-seven! Wait before you reach for a calculator. There is a secret passage.
? 백삼과 구십칠의 한가운데에는 어떤 수가 있을까요? // What number lies halfway between them?
$ 100 + 3, 100 − 3 :: 백이에요. 하나는 삼만큼 크고 하나는 삼만큼 작죠. // One hundred. One is three more, the other three less.
$ (100 + 3)(100 − 3) :: 합과 차의 곱! 펼치면 가운데의 플러스 삼백과 마이너스 삼백이 사라져요. // A sum times a difference! Expand it and plus three hundred and minus three hundred cancel.
$ 100^2 − 3^2 = 9991 :: 남는 건 백의 제곱 빼기 삼의 제곱. 만에서 구를 빼면 구천구백구십일, 끝! // What is left is one hundred squared minus three squared. Ten thousand take away nine. Done!
$ 52^2 = 2500 + 200 + 4 :: 제곱도 해 봐요. 오십이의 제곱은 오십의 제곱, 두 배의 오십 곱하기 이, 그리고 이의 제곱. // Try a square: fifty squared, twice fifty times two, and two squared.
: 가운데 이백을 빼먹는 실수가 정말 많아요. 정사각형을 네 조각으로 자른 그림을 떠올리면 길쭉한 조각이 두 개 있다는 게 보여요. // Many people forget the two hundred. Picture the square cut into four pieces: there are two long strips.
: 공식은 외우라고 있는 게 아니라 계산을 짧게 하라고 있는 거예요. 친구와 시합해 보세요! // Formulas are not just for memorizing. They make work shorter. Race a friend!
# 타일로 직사각형 만들기 // Building a rectangle from tiles
@ algtiles :: 큰 정사각형 1개, 막대 5개, 작은 정사각형 6개를 맞춘 모습 // One big square, 5 bars and 6 small squares fitted together
k 4,5,6
~ 넓이가 x^2 인 정사각형 1개, 넓이가 x인 막대 5개, 넓이가 1인 작은 정사각형 6개가 있어요. // There is 1 square of area x^2, 5 bars of area x and 6 small squares of area 1.
? 이 타일을 모두 써서 빈틈없는 직사각형을 만들면 가로와 세로는 얼마일까요? // Use every tile to make one rectangle. What are its sides?
- 전체 넓이를 식으로 쓴다 // Write the total area
- 곱이 6, 합이 5인 두 수를 찾는다 // Find two numbers with product 6 and sum 5
- 인수분해한 두 식이 가로와 세로이다 // The two factors are the sides
> x^2 + 5x + 6 :: 타일의 넓이의 합 // The total area
> 2 × 3 = 6, 2 + 3 = 5 :: 1과 6은 합이 7이라 안 된다 // 1 and 6 add to 7, so no
> (x + 2)(x + 3) :: 한 변은 x + 3, 다른 변은 x + 2 // The sides are x + 3 and x + 2
^ x = 10: 100 + 50 + 6 = 156 = 12 × 13 // x = 10: 100 + 50 + 6 = 156 = 12 × 13
? 큰 정사각형 2개, 막대 5개, 작은 정사각형 3개로 만든 직사각형의 두 변은 얼마일까요? // What are the sides of the rectangle made from 2 big squares, 5 bars and 3 small squares?
> 2x^2 + 5x + 3 = (2x + 3)(x + 1) :: 2x × 1 + 3 × x = 5x
? 큰 정사각형 1개와 막대 6개가 있어요. 작은 정사각형을 몇 개 더하면 꼭 맞는 정사각형이 될까요? // You have 1 big square and 6 bars. How many small squares complete a perfect square?
> 6 ÷ 2 = 3 :: 막대를 양쪽에 3개씩 나누어 붙인다 // Put 3 bars on each of two sides
> 3 × 3 = 9 :: 빈 귀퉁이를 채우는 데 9개. x^2 + 6x + 9 = (x + 3)^2 // The empty corner needs 9: x^2 + 6x + 9 = (x + 3)^2
! 곱이 6이니 (x + 1)(x + 6)도 된다 :: 막대가 7개 필요하다. 합이 5인지도 확인한다 // The product is 6, so (x + 1)(x + 6) works :: That needs 7 bars. The sum must be 5 as well
* 인수분해는 넓이에서 가로와 세로를 되찾는 일이다. // Factoring finds the sides of a rectangle from its area.
---
: 인수분해를 손으로 만질 수 있다면 어떨까요? 오늘은 타일을 맞추는 퍼즐로 해 봅시다. // What if you could touch factoring? Today we do it as a tile puzzle.
$ x^2 + 5x + 6 :: 큰 정사각형 하나, 길쭉한 막대 다섯 개, 작은 정사각형 여섯 개. 모두 합친 넓이가 이 식이에요. // One big square, five long bars, six little squares. This is their total area.
: 이제 이것들로 빈틈없는 직사각형을 만들어야 해요. 큰 정사각형을 놓고 막대를 오른쪽과 아래쪽에 나누어 붙여요. // Now make one rectangle. Put down the big square and share the bars between the right side and the bottom.
? 막대 다섯 개를 어떻게 나누어야 귀퉁이가 작은 정사각형 여섯 개로 딱 채워질까요? // How should the five bars be shared so that six little squares fill the corner exactly?
$ 1 + 4 → 4, 2 + 3 → 6 :: 하나와 넷으로 나누면 귀퉁이에 네 개가 들어가고, 둘과 셋으로 나누면 여섯 개. 바로 이거예요! // One and four leaves a corner for four. Two and three leaves a corner for six. That is it!
$ (x + 2)(x + 3) :: 그래서 한 변은 엑스 더하기 삼, 다른 변은 엑스 더하기 이. 이게 바로 인수분해예요. // So the sides are x plus three and x plus two. That is factoring.
: 합이 오, 곱이 육인 두 수를 찾으라는 말, 왜 그런지 이제 보이죠? 합은 막대의 수, 곱은 귀퉁이의 수예요. // Two numbers with sum five and product six: now you see why. The sum counts bars, the product fills the corner.
$ x^2 + 6x + 9 = (x + 3)^2 :: 막대 여섯 개를 셋씩 나누면 귀퉁이에 아홉 개. 완전제곱식은 정사각형이 완성된 모습이랍니다. // Split six bars three and three, and the corner needs nine. A perfect square trinomial is a completed square.
: 문제가 막히면 타일을 그려 보세요. 눈에 보이면 식도 풀려요. // If you get stuck, sketch the tiles. Once you can see it, the algebra opens up.
# 연못을 두른 길의 넓이 // The path around a pond
@ frame :: 바깥 정사각형에서 안쪽 정사각형을 뺀다 // Outer square minus inner square
k 1,3
~ 한 변이 18 m인 정사각형 연못 둘레에 폭이 2 m인 길을 만들어요. // A path 2 m wide goes all around a square pond with side 18 m.
? 길의 넓이를 가장 간단하게 구하세요. // Find the area of the path in the simplest way.
- 바깥 정사각형의 한 변을 구한다 // Find the side of the outer square
- 제곱의 차를 인수분해한다 // Factor the difference of squares
> 18 + 2 + 2 = 22 :: 길이 양쪽에 있다 // There is path on both sides
> 22^2 − 18^2 :: 바깥 − 안 // Outer − inner
> (22 + 18)(22 − 18) = 40 × 4 = 160 (m^2)
^ 폭 2 m, 길이 20 m인 직사각형 4개로 나누어도 160 // Four rectangles 2 m by 20 m also make 160
? 반지름이 6.5 cm인 원판에서 반지름이 3.5 cm인 원을 오려 낸 고리의 넓이는 얼마일까요? // A disc of radius 6.5 cm has a hole of radius 3.5 cm. What is the area of the ring?
> π(6.5^2 − 3.5^2) = π(6.5 + 3.5)(6.5 − 3.5) :: π로 묶고 제곱의 차 // Take out π, then a difference of squares
> 30π (cm^2) :: 10 × 3 // 10 × 3
? 연못의 한 변이 a, 길의 폭이 b일 때, 길의 넓이가 (길 한가운데를 걷는 거리) × (폭)과 같음을 보이세요. // For a pond of side a and a path of width b, show that the area equals (distance walked along the middle of the path) × (width).
> (a + 2b)^2 − a^2 = (2a + 2b)(2b) = 4b(a + b) :: 길의 넓이 // The area of the path
> 4(a + b) × b = 4b(a + b) :: 한가운데의 정사각형은 한 변이 a + b, 둘레가 4(a + b) // The middle square has side a + b and perimeter 4(a + b)
! 바깥 한 변은 18 + 2 = 20 이다 :: 길은 양쪽에 있으므로 18 + 2 × 2 = 22 이다 // The outer side is 18 + 2 = 20 :: There is path on both sides, so 18 + 2 × 2 = 22
* 테두리의 넓이는 제곱의 차: 합 × 차로 끝낸다. // A border is a difference of squares: finish with sum × difference.
---
: 정사각형 연못을 빙 둘러 산책길을 만들어요. 보도블록을 얼마나 사야 할까요? // We build a path all around a square pond. How much paving do we need?
? 연못의 한 변이 십팔, 길의 폭이 이 미터예요. 바깥 정사각형의 한 변은 얼마일까요? // The pond is eighteen metres wide, the path two. How wide is the outer square?
$ 18 + 2 + 2 = 22 :: 이십이라고 답했다면 다시 보세요. 길은 왼쪽에도 오른쪽에도 있어서 두 번 더해야 해요. 이십이 미터! // If you said twenty, look again. There is path on the left and on the right, so add it twice: twenty-two!
$ 22^2 − 18^2 :: 길의 넓이는 큰 정사각형에서 연못을 뺀 것. 그런데 제곱을 두 번 계산하기는 귀찮죠? // The path is the big square minus the pond. But squaring twice is a chore, is it not?
$ (22 + 18)(22 − 18) :: 제곱의 차는 합 곱하기 차! 사십 곱하기 사예요. // A difference of squares is sum times difference: forty times four.
$ 40 × 4 = 160 :: 백육십 제곱미터. 암산으로 끝났어요. // One hundred sixty square metres, all in your head.
$ 4 × (2 × 20) = 160 :: 다르게 확인해 봐요. 길을 바람개비처럼 네 조각으로 자르면 폭 이, 길이 이십인 직사각형 네 개. 역시 백육십! // Check another way. Cut the path like a pinwheel into four strips, two by twenty. One hundred sixty again!
: 둥근 고리도 똑같아요. 파이로 묶으면 안쪽은 다시 제곱의 차가 되거든요. // Round rings work the same way. Take out pi and a difference of squares is left.
: 테두리를 보면 합 곱하기 차. 눈에 익혀 두면 시험에서 시간을 크게 아낄 수 있어요. // See a border, think sum times difference. It saves a lot of time on a test.
`;

  W.g3u3 = `
# 종이 한 장으로 상자 만들기 // Folding a box from one sheet
@ net; 3 :: 네 귀퉁이에서 한 변이 3 cm인 정사각형을 잘라 접는다 // Cut 3 cm squares from the corners and fold
k 6,2
~ 정사각형 종이의 네 귀퉁이에서 한 변이 3 cm인 정사각형을 잘라 내고 접어 뚜껑 없는 상자를 만들어요. 상자의 부피가 192 cm^3 가 되게 하고 싶어요. // Cut a 3 cm square from each corner of a square sheet and fold up an open box. The box should hold 192 cm^3.
? 처음 종이의 한 변은 몇 cm여야 할까요? // How long must the side of the sheet be?
- 종이의 한 변을 x로 놓고 밑면의 한 변을 구한다 // Let the side be x and find the side of the base
- 부피로 방정식을 세운다 // Use the volume to write an equation
- 상자를 만들 수 있는 답만 고른다 // Keep only the answer that makes a box
> 밑면의 한 변 x − 6 || base side x − 6 :: 양쪽에서 3 cm씩 // 3 cm from each end
> 3(x − 6)^2 = 192 :: 높이 3 // Height 3
> (x − 6)^2 = 64 :: 3으로 나눈다 // Divide by 3
> x − 6 = ±8 → x = 14, −2 :: 제곱근은 두 개 // Two square roots
> x = 14 :: 길이는 양수이고 6보다 커야 한다. 14 cm // A length must be positive and more than 6: 14 cm
^ 밑면 8 × 8, 높이 3: 64 × 3 = 192 // Base 8 × 8, height 3: 64 × 3 = 192
? 가로가 세로보다 4 cm 긴 직사각형 종이의 귀퉁이에서 한 변이 2 cm인 정사각형을 잘라 부피 90 cm^3 인 상자를 만들었어요. 종이의 세로는 몇 cm일까요? // A sheet is 4 cm wider than it is high. Cutting 2 cm squares from the corners gives a box of 90 cm^3. How high is the sheet?
> 2(x − 4)x = 90 :: 세로 x, 가로 x + 4. 밑면은 x − 4 와 x // Height x, width x + 4. The base is x − 4 by x
> x^2 − 4x − 45 = 0 → (x − 9)(x + 5) = 0 :: 인수분해 // Factor
> x = 9 :: 9 cm // 9 cm
? 긴 변이 x, 짧은 변이 1인 직사각형에서 한 변이 1인 정사각형을 잘라 냈더니 남은 직사각형이 처음과 닮은꼴이에요. x를 구하세요. // A rectangle has sides x and 1. Cutting off a 1 by 1 square leaves a rectangle similar to the first. Find x.
> x : 1 = 1 : (x − 1) :: 긴 변 : 짧은 변 // Long : short
> x^2 − x − 1 = 0
> x = {1 + √(5)|2} :: 근의 공식. 양수만. 약 1.618, 황금비 // By the formula, positive only: about 1.618, the golden ratio
! 밑면의 한 변은 x − 3 이다 :: 양쪽 귀퉁이에서 잘라 내므로 x − 6 이다 // The base side is x − 3 :: Both ends lose 3 cm, so x − 6
* 식을 풀고 나서 길이가 될 수 있는 답만 남긴다. // After solving, keep only answers that can be lengths.
---
: 네모난 종이 한 장으로 과자 상자를 접어 볼까요? 귀퉁이를 네 군데 오려 내고 벽을 세우면 돼요. // Shall we fold a snack box from one square sheet? Cut the four corners and stand up the walls.
? 종이의 한 변을 엑스라고 하면, 바닥의 한 변은 얼마나 줄어들까요? // If the sheet has side x, how much shorter is the base?
$ x − 6 :: 왼쪽에서 삼, 오른쪽에서 삼, 모두 육 센티미터가 줄어요. 한쪽만 빼는 실수를 조심하세요. // Three from the left and three from the right: six in all. Do not take off only one side.
$ 3(x − 6)^2 = 192 :: 바닥은 정사각형, 높이는 삼. 부피가 백구십이가 되어야 해요. // The base is a square and the height is three. The volume must be one hundred ninety-two.
$ (x − 6)^2 = 64 :: 삼으로 나누면 제곱 모양이 그대로 남아요. 이럴 땐 펼치지 마세요! 제곱근을 쓰는 게 훨씬 빨라요. // Divide by three and a square is left. Do not expand it! Taking the root is much faster.
$ x − 6 = ±8 :: 제곱해서 육십사가 되는 수는 팔과 마이너스 팔, 두 개예요. // Two numbers square to sixty-four: eight and minus eight.
$ x = 14, −2 :: 그래서 십사 또는 마이너스 이. 그런데 마이너스 이 센티미터짜리 종이가 있나요? 없죠! // So fourteen or minus two. Is there a sheet minus two centimetres wide? No!
: 답은 십사 센티미터. 방정식은 상황을 모르니까 이상한 답도 내놓아요. 고르는 건 우리 몫이에요. // The answer is fourteen centimetres. An equation does not know the story, so it offers odd answers too. Choosing is our job.
: 바닥이 팔 곱하기 팔, 높이가 삼이면 백구십이. 딱 맞는 상자가 완성됐어요! // Eight times eight times three is one hundred ninety-two. The box is just right!
# 물로켓은 언제 40 m 높이에 있을까? // When is the rocket 40 m high?
@ gr; -0.5,7,-8,54; P-5,30,0; Y40; p2,40; p4,40; p3,45; x2; x4; x6; y40 :: 가로는 시간(초), 세로는 높이(m) // Across: seconds. Up: metres
k 2,5
~ 땅에서 쏘아 올린 물로켓의 t초 뒤의 높이는 (30t − 5t^2) m예요. // A water rocket launched from the ground is (30t − 5t^2) m high after t seconds.
? 로켓의 높이가 40 m인 때는 언제일까요? // When is the rocket 40 m high?
- 높이를 40으로 놓고 이차방정식을 만든다 // Set the height equal to 40
- 간단히 정리해 인수분해한다 // Simplify and factor
- 두 답의 뜻을 생각한다 // Think what the two answers mean
> 30t − 5t^2 = 40
> t^2 − 6t + 8 = 0 :: −5로 나누고 정리한다 // Divide by −5 and rearrange
> (t − 2)(t − 4) = 0 :: 곱이 8, 합이 6 // Product 8, sum 6
> t = 2, 4 :: 올라갈 때 2초, 내려올 때 4초 // 2 s on the way up, 4 s on the way down
^ t = 2: 60 − 20 = 40. t = 4: 120 − 80 = 40 // t = 2: 60 − 20 = 40. t = 4: 120 − 80 = 40
? 로켓은 몇 초 뒤에 땅에 떨어질까요? // After how many seconds does it land?
> 30t − 5t^2 = 0 → 5t(6 − t) = 0 :: 땅의 높이는 0 // The ground is height 0
> t = 6 :: t = 0 은 쏘는 순간이다. 6초 뒤 // t = 0 is the launch, so 6 seconds
? 로켓이 50 m까지 올라갈 수 있을까요? 판별식으로 답하세요. // Can the rocket reach 50 m? Use the discriminant.
> t^2 − 6t + 10 = 0 :: 30t − 5t^2 = 50 을 정리 // From 30t − 5t^2 = 50
> 36 − 40 = −4 < 0 :: 해가 없다. 50 m에는 오르지 못한다 // No solution: it never reaches 50 m
! 답이 두 개이니 하나는 버린다 :: 둘 다 0초와 6초 사이의 시각이므로 모두 답이다 // Two answers, so drop one :: Both times lie between 0 and 6 seconds, so both count
* 두 해가 모두 상황에 맞으면 둘 다 답이다. // If both solutions fit the story, both are answers.
---
: 물로켓이 슝 하고 올라갔다가 다시 떨어져요. 높이 사십 미터인 순간을 사진으로 찍고 싶은데, 언제 셔터를 눌러야 할까요? // A water rocket shoots up and falls back. You want a photo at exactly forty metres. When do you press the button?
$ 30t − 5t^2 = 40 :: 티 초 뒤의 높이가 사십이라고 놓아요. // Set the height after t seconds equal to forty.
? 답이 하나일까요, 둘일까요? 로켓이 지나가는 길을 떠올려 보세요. // One answer or two? Picture the rocket's path.
: 올라가면서 한 번, 내려오면서 한 번. 두 번 지나가겠죠? 식을 풀기 전에 이렇게 짐작하면 든든해요. // Once going up, once coming down. Two! It helps to guess before you calculate.
$ t^2 − 6t + 8 = 0 :: 마이너스 오로 나누고 한쪽으로 모으면 깔끔해져요. // Divide by minus five, gather on one side, and it is tidy.
$ (t − 2)(t − 4) = 0 :: 곱해서 팔, 더해서 육인 두 수는 이와 사. // Two numbers with product eight and sum six: two and four.
$ t = 2, 4 :: 이 초와 사 초. 기회가 두 번이나 있네요! // Two seconds and four seconds. You get two chances!
$ t^2 − 6t + 10 = 0, 36 − 40 < 0 :: 오십 미터는 어떨까요? 판별식이 음수라 해가 없어요. 수학이 로켓은 거기까지 못 간다고 말해 주는 거예요. // What about fifty metres? The discriminant is negative, so no solution. The algebra is telling you it never gets there.
: 해가 두 개, 한 개, 없음. 각각 지나간다, 꼭대기에 닿는다, 못 미친다는 이야기예요. // Two solutions, one, or none: passing through, just touching the top, or falling short.
# 꽃밭 사이로 길을 낼 때의 폭 // The width of paths through a garden
@ cross :: 길을 한쪽으로 밀면 꽃밭이 한 덩어리가 된다 // Slide the paths to the edge and the garden becomes one piece
k 6,2
~ 가로 20 m, 세로 14 m인 땅에 폭이 같은 길을 가로와 세로로 하나씩 내고, 나머지 216 m^2 에 꽃을 심으려고 해요. // A plot is 20 m by 14 m. One path runs across and one runs down, both the same width, and the remaining 216 m^2 is for flowers.
? 길의 폭은 몇 m로 해야 할까요? // How wide should the paths be?
- 길을 가장자리로 옮긴다고 생각한다 // Imagine sliding the paths to the edges
- 남은 직사각형의 넓이로 식을 세운다 // Use the area of the rectangle that is left
- 땅보다 좁은 답을 고른다 // Choose the answer that fits the plot
> (20 − x)(14 − x) = 216 :: 길을 밀어도 꽃밭의 넓이는 같다 // Sliding does not change the flower area
> 280 − 34x + x^2 = 216
> x^2 − 34x + 64 = 0 → (x − 2)(x − 32) = 0 :: 곱 64, 합 34 // Product 64, sum 34
> x = 2 :: 32 m는 땅보다 넓다. 2 m // 32 m is wider than the plot, so 2 m
^ 18 × 12 = 216 // 18 × 12 = 216
? 모임에 온 사람이 모두 서로 한 번씩 악수했더니 66번이었어요. 몇 명이 왔을까요? // Everyone at a meeting shook hands once with everyone else, 66 handshakes in all. How many people came?
> {n(n − 1)|2} = 66 → n^2 − n − 132 = 0 :: 한 악수를 두 번 세었다 // Each handshake is counted twice
> (n − 12)(n + 11) = 0, n = 12 :: 12명 // 12 people
? 60 km를 자전거로 가는데 평소보다 시속 5 km 빠르게 달렸더니 1시간 일찍 도착했어요. 평소의 속력은 얼마일까요? // On a 60 km ride, going 5 km/h faster than usual saves 1 hour. What is the usual speed?
> {60|v} − {60|v + 5} = 1 :: 평소 시간 − 빠른 시간 // Usual time − faster time
> 60(v + 5) − 60v = v(v + 5) → v^2 + 5v − 300 = 0 :: 양변에 v(v + 5)를 곱한다 // Multiply by v(v + 5)
> (v − 15)(v + 20) = 0, v = 15 :: 시속 15 km // 15 km/h
! 280 − 20x − 14x = 216 :: 두 길이 겹치는 x^2 을 두 번 뺐다. 다시 더해야 한다 // 280 − 20x − 14x = 216 :: The crossing x^2 was taken away twice, so add it back
* 가운데 난 길은 가장자리로 밀어도 남은 넓이가 같다. // Slide a path to the edge: the area that remains is the same.
---
: 꽃밭 가운데로 길을 내면 꽃밭이 네 조각으로 나뉘어요. 네 조각의 넓이를 하나하나 구해야 할까요? // Cut paths through a garden and it splits into four pieces. Must we find each area?
? 퍼즐처럼 생각해 봐요. 길을 맨 위와 맨 왼쪽으로 쭉 밀면 꽃밭 조각들은 어떻게 될까요? // Think of a puzzle. Slide the paths to the top and the left. What happens to the flower pieces?
: 착 붙어서 하나의 직사각형이 돼요! 넓이는 하나도 변하지 않고요. // They snap together into one rectangle, and no area is lost!
$ (20 − x)(14 − x) = 216 :: 가로는 이십에서 길의 폭만큼, 세로는 십사에서 폭만큼 줄었어요. // The width is twenty less the path, the height fourteen less the path.
$ x^2 − 34x + 64 = 0 :: 펼쳐서 정리하면 이런 이차방정식이 돼요. // Expand and tidy, and you get this quadratic.
$ (x − 2)(x − 32) = 0 :: 곱이 육십사, 합이 삼십사인 두 수는 이와 삼십이. // Product sixty-four, sum thirty-four: two and thirty-two.
$ x = 2 :: 삼십이 미터짜리 길? 땅보다 넓으니 말이 안 되죠. 답은 이 미터예요. // A path thirty-two metres wide? That is bigger than the plot. The answer is two metres.
: 길의 넓이를 하나씩 빼려면 겹치는 곳을 조심해야 해요. 두 번 빼기 쉽거든요. 그래서 밀기가 더 안전해요. // Subtracting the paths one by one is risky, because the crossing gets taken away twice. Sliding is safer.
: 복잡한 모양은 옮겨서 간단하게. 이차방정식보다 이 생각이 더 큰 보물이에요. // Move the pieces and make it simple. That idea is worth even more than the equation.
`;

  W.g3u4 = `
# 배가 아치 다리를 지나갈 수 있을까? // Will the boat fit under the arch?
@ arch :: 폭 40 m, 높이 16 m인 포물선 모양 아치와 폭 20 m, 높이 11 m인 배 // A parabolic arch 40 m wide and 16 m high, and a boat 20 m wide and 11 m high
k 6,2
~ 강 위에 폭 40 m, 가장 높은 곳이 물 위 16 m인 포물선 모양의 아치 다리가 있어요. // A bridge over a river is a parabolic arch, 40 m wide at the water and 16 m high in the middle.
? 폭 20 m, 높이 11 m인 배가 한가운데로 지나갈 수 있을까요? // Can a boat 20 m wide and 11 m high pass through the middle?
- 꼭대기를 y축 위에 놓고 식을 정한다 // Put the top on the y-axis
- 물과 만나는 점으로 a를 구한다 // Use the edge of the arch to find a
- 배의 가장자리에서 아치의 높이를 구한다 // Find the height above the boat's edge
> y = ax^2 + 16 :: 꼭짓점 (0, 16) // Vertex (0, 16)
> 0 = 400a + 16, a = −{1|25} :: 점 (20, 0)을 지난다 // It passes through (20, 0)
> x = 10 → y = −{100|25} + 16 = 12 :: 배의 가장자리는 가운데에서 10 m // The boat's edge is 10 m from the middle
> 12 > 11 → 지나간다 || 12 > 11 → it fits :: 1 m의 여유 // With 1 m to spare
^ x = 20 이면 −16 + 16 = 0 // At x = 20 it gives −16 + 16 = 0
? 분수의 물줄기가 바닥에서 나와 2 m 앞에서 가장 높은 4 m에 이르러요. 물은 몇 m 앞에 떨어질까요? // A fountain jet leaves the ground and is highest, 4 m, at 2 m away. Where does it land?
> y = a(x − 2)^2 + 4, 0 = 4a + 4 → a = −1 :: 원점을 지난다 // It passes through the origin
> −(x − 2)^2 + 4 = 0 → x = 0, 4 :: 4 m 앞. 축을 기준으로 대칭이다 // 4 m away, symmetric about the axis
? 2 m 높이에서 던진 농구공이 3 m 앞에서 가장 높은 3.8 m에 이르러요. 골대의 높이가 3 m일 때, 공이 내려오면서 골대로 들어가려면 골대는 몇 m 앞에 있어야 할까요? // A basketball thrown from a height of 2 m peaks at 3.8 m, 3 m away. The hoop is 3 m high. How far away is it if the ball drops in on the way down?
> y = a(x − 3)^2 + 3.8, 2 = 9a + 3.8 → a = −0.2 :: 점 (0, 2)를 지난다 // Through (0, 2)
> 3 = −0.2(x − 3)^2 + 3.8 → (x − 3)^2 = 4 :: 높이가 3인 때 // When the height is 3
> x = 5 :: x = 1은 올라갈 때이다. 5 m // x = 1 is on the way up, so 5 m
! 배의 높이 11 m가 아치의 높이 16 m보다 낮으니 지나간다 :: 가운데가 아니라 배의 가장자리에서 아치가 가장 낮다 // The boat is 11 m and the arch 16 m, so it fits :: The tight spot is at the boat's edge, not the middle
* 꼭짓점을 축 위에 놓으면 식이 가장 간단해진다. // Put the vertex on an axis and the equation is simplest.
---
: 커다란 배가 아치 다리로 다가와요. 선장은 지나가도 되는지 미리 알아야 해요. 부딪친 다음엔 늦으니까요! // A big boat approaches an arch bridge. The captain must know beforehand if it fits. After the crash is too late!
? 아치는 가운데가 십육 미터, 배는 십일 미터. 그럼 당연히 지나갈까요? // The arch is sixteen metres in the middle, the boat eleven. So of course it fits?
: 잠깐! 배에는 폭이 있어요. 아치는 옆으로 갈수록 낮아지니까 배의 양 끝이 위험해요. // Wait! The boat has width. The arch gets lower towards the sides, so the boat's edges are the danger.
$ y = ax^2 + 16 :: 아치의 꼭대기를 와이축에 놓아요. 어디에 축을 둘지는 우리 마음이니까 가장 쉬운 곳을 골라요. // Put the top on the y-axis. We may place the axes anywhere, so choose the easiest spot.
$ 0 = 400a + 16 :: 다리의 끝은 가운데에서 이십 미터, 높이 영이에요. 넣으면 에이는 마이너스 이십오분의 일. // The end of the arch is twenty metres out at height zero. That gives a as minus one twenty-fifth.
$ x = 10 → y = 12 :: 배의 가장자리는 십 미터 떨어진 곳. 거기서 아치의 높이는 십이 미터예요. // The boat's edge is ten metres out. There the arch is twelve metres high.
$ 12 > 11 :: 배보다 일 미터 높아요. 아슬아슬하게 통과! // One metre more than the boat. It just gets through!
: 물론 한가운데로 가야 해요. 조금만 옆으로 치우치면 부딪칠 수 있어요. 문제의 조건을 잊지 마세요. // It must stay in the middle, of course. Drift sideways and it may hit. Do not forget the conditions.
: 분수의 물줄기도, 농구공도 같은 포물선이에요. 꼭짓점과 점 하나면 길을 모두 알 수 있답니다. // Fountains and basketballs follow parabolas too. The vertex and one more point tell you the whole path.
# 울타리로 가장 넓은 땅 만들기 // The largest field for your fence
@ fence :: 강 쪽에는 울타리가 필요 없다 // No fence is needed along the river
k 5,3
~ 울타리 40 m로 강가에 직사각형 염소 우리를 만들어요. 강 쪽에는 울타리를 치지 않아도 돼요. // With 40 m of fence you build a rectangular goat pen beside a river. The river side needs no fence.
? 우리의 넓이를 가장 크게 하려면 가로와 세로를 몇 m로 해야 할까요? // What dimensions give the largest area?
- 강에 수직인 변을 x로 놓고 다른 변을 나타낸다 // Let x be the side going away from the river
- 넓이를 이차함수로 쓴다 // Write the area as a quadratic function
- 완전제곱식으로 고쳐 최댓값을 읽는다 // Complete the square and read the maximum
> 강과 나란한 변 40 − 2x || side along the river 40 − 2x :: x인 변이 두 개 // There are two sides of x
> y = x(40 − 2x) = −2x^2 + 40x
> y = −2(x − 10)^2 + 200 :: −2로 묶어 완전제곱식을 만든다 // Take out −2 and complete the square
> x = 10 → 200 :: 10 m × 20 m일 때 200 m^2 // 10 m × 20 m gives 200 m^2
^ x = 9: 9 × 22 = 198, x = 11: 11 × 18 = 198. 둘 다 작아요. // x = 9: 9 × 22 = 198 and x = 11: 11 × 18 = 198. Both are smaller.
? 강이 없는 곳에서 울타리 40 m로 네 변을 모두 둘러싸면 가장 넓은 넓이는 얼마일까요? // Away from the river, 40 m of fence must go all the way round. What is the largest area?
> y = x(20 − x) = −(x − 10)^2 + 100 :: 두 변의 합이 20 // Two sides add to 20
> 100 (m^2) :: 한 변이 10 m인 정사각형 // A square with side 10 m
? 울타리 60 m로 직사각형 우리를 만들고 가운데에 울타리를 하나 더 쳐서 두 칸으로 나누어요. 가장 넓은 전체 넓이는 얼마일까요? // With 60 m you build a rectangle and add one more fence across it to make two pens. What is the largest total area?
> 세로 3개, 가로 2개: y = x × {60 − 3x|2} || three sides x and two others: y = x × {60 − 3x|2}
> = −{3|2}(x − 10)^2 + 150 :: x = 10 일 때 150 m^2 // At x = 10 it is 150 m^2
! 둘레가 같으면 넓이도 같다 :: 1 × 38 = 38, 10 × 20 = 200. 모양에 따라 크게 달라진다 // The same fence always gives the same area :: 1 × 38 = 38 but 10 × 20 = 200. The shape matters
* 가장 크게, 가장 작게는 꼭짓점을 찾는 문제이다. // Largest and smallest are questions about the vertex.
---
: 울타리 사십 미터가 있어요. 염소가 마음껏 뛰어놀 가장 넓은 우리를 만들어 주고 싶어요. 어떤 모양이 좋을까요? // You have forty metres of fence and want the roomiest pen for your goats. What shape is best?
$ 1 × 38 = 38, 5 × 30 = 150 :: 몇 개만 해 봐요. 강 쪽으로 일 미터만 나오면 삼십팔, 오 미터면 백오십. 같은 울타리인데 이렇게 달라요! // Try a few. One metre out gives thirty-eight, five metres gives one hundred fifty. The same fence, such a difference!
? 그럼 많이 나올수록 좋을까요? 십구 미터를 나오면 어떻게 될까요? // So is farther out always better? What about nineteen metres?
$ 19 × 2 = 38 :: 다시 삼십팔로 줄어요. 커졌다가 작아지니 중간 어디엔가 꼭대기가 있어요. // Back down to thirty-eight. It grows, then shrinks, so there is a peak somewhere in between.
$ y = x(40 − 2x) :: 엑스 미터 나오면 양쪽에 이엑스를 쓰고, 강과 나란한 쪽은 사십 빼기 이엑스가 남아요. // Go out x metres. Two sides use two x, leaving forty minus two x along the river.
$ y = −2(x − 10)^2 + 200 :: 완전제곱식으로 고쳐요. 제곱은 영보다 작을 수 없으니 엑스가 십일 때 이백이 가장 커요. // Complete the square. A square is never negative, so the most you can get is two hundred, when x is ten.
$ 10 × 20 = 200 :: 십 미터 곱하기 이십 미터. 가로가 세로의 두 배인 모양이네요. // Ten by twenty: twice as long as it is deep.
: 네 변을 모두 둘러야 한다면 정사각형이 가장 넓어요. 강이 한쪽을 도와주니까 답이 달라진 거예요. // If you had to fence all four sides, a square would be best. The river helps on one side, and that changes the answer.
: 가장 크게라는 말이 보이면 이차함수를 만들고 꼭짓점을 찾으세요. // When you see the word largest, build a quadratic and find its vertex.
# 값을 얼마로 해야 가장 많이 벌까? // What price earns the most?
@ gr; -3,22,-150,1300; P-5,50,1000; p5,1125; x5; x20; y1000 :: 가로는 올린 값 x(달러), 세로는 매출 y(달러) // Across: price rise x ($). Up: income y ($)
k 5,3,4
~ 학교 축제에서 티셔츠를 10달러에 팔면 100장이 팔려요. 값을 1달러 올릴 때마다 5장씩 덜 팔려요. // At a school fair, T-shirts sell for $10 and 100 are sold. Every $1 increase loses 5 sales.
? 매출을 가장 크게 하려면 얼마에 팔아야 하고, 그때 매출은 얼마일까요? // What price gives the greatest income, and how much is it?
- 올린 값을 x달러로 놓는다 // Let the price rise be x dollars
- 매출 = 값 × 팔린 수 // Income = price × number sold
- 꼭짓점을 찾는다 // Find the vertex
> y = (10 + x)(100 − 5x) :: 값은 오르고 수는 준다 // The price goes up, the number goes down
> = −5x^2 + 50x + 1000
> = −5(x − 5)^2 + 1125 :: 완전제곱식 // Complete the square
> 15달러, 매출 1125달러 || $15, income $1125 :: x = 5
^ 15 × 75 = 1125. 14 × 80 = 1120, 16 × 70 = 1120 // 15 × 75 = 1125. 14 × 80 = 1120 and 16 × 70 = 1120
? 어떤 공장의 이익은 제품을 x백 개 만들 때 (−2x^2 + 24x − 40)만 원이에요. 이익이 가장 큰 것은 몇 개를 만들 때일까요? // A factory making x hundred items has a profit of −2x^2 + 24x − 40 (in ten-thousands of won). How many items give the greatest profit?
> −2(x − 6)^2 + 32 :: 완전제곱식 // Complete the square
> x = 6 :: 600개, 이익 32만 원 // 600 items, for a profit of 32
? 같은 공장이 손해를 보지 않으려면 몇 개에서 몇 개 사이로 만들어야 할까요? // Between which numbers of items does the same factory not lose money?
> −2x^2 + 24x − 40 = 0 → x^2 − 12x + 20 = 0 :: 이익이 0인 곳 // Where the profit is 0
> x = 2, 10 :: 200개에서 1000개 사이. 그래프가 x축 위에 있는 부분 // From 200 to 1000 items, where the graph is above the x-axis
! 비싸게 팔수록 많이 번다 :: 너무 비싸면 팔리지 않는다. 30달러면 한 장도 안 팔린다 // The higher the price, the more you earn :: Too high and nobody buys. At $30 you sell none
* 하나가 늘면 하나가 주는 곱에는 가장 좋은 가운데가 있다. // When one factor rises as the other falls, there is a best middle.
---
: 축제에서 티셔츠를 팔아요. 비싸게 팔면 한 장에 많이 벌지만 덜 팔리고, 싸게 팔면 많이 팔리지만 남는 게 없어요. 딱 좋은 값은 얼마일까요? // You sell T-shirts at the fair. Charge more and you sell fewer. Charge less and you make little on each. What is just right?
$ 10 × 100 = 1000 :: 지금은 십 달러에 백 장, 천 달러를 벌어요. // Now it is ten dollars and a hundred shirts: one thousand dollars.
$ (10 + x)(100 − 5x) :: 엑스 달러 올리면 값은 십 더하기 엑스, 팔리는 수는 백에서 오엑스만큼 줄어요. // Raise it by x. The price is ten plus x, and sales drop by five x.
? 한 번에 십 달러를 올려 이십 달러에 팔면 매출은 어떻게 될까요? // What if you raise it by ten, to twenty dollars?
$ 20 × 50 = 1000 :: 오십 장만 팔려서 다시 천 달러. 영과 십에서 매출이 같으니, 꼭대기는 그 한가운데인 오예요! // Only fifty are sold, and you are back to one thousand. Income is equal at zero and ten, so the peak is halfway, at five!
$ −5(x − 5)^2 + 1125 :: 완전제곱식으로 고쳐도 꼭짓점은 오. 십오 달러에 팔 때 천백이십오 달러가 최고예요. // Completing the square agrees: the vertex is at five. At fifteen dollars the income peaks at one thousand one hundred twenty-five.
: 대칭을 이용하면 이렇게 빨리 꼭짓점을 찾을 수 있어요. 같은 높이의 두 점을 찾아 가운데를 보세요. // Symmetry finds the vertex fast. Find two points at the same height and look halfway.
: 실제 가게에서는 옷을 만드는 값도 빼야 해요. 그러면 꼭짓점이 또 움직인답니다. // A real shop also subtracts the cost of each shirt, and then the vertex moves again.
: 두 가지가 줄다리기를 할 때, 가장 좋은 곳은 가운데 어딘가에 있어요. 그걸 찾아 주는 게 이차함수예요. // When two things pull against each other, the best spot is somewhere in between. Quadratics find it.
`;

  W.g3u5 = `
# 안전한 휠체어 경사로 // A safe wheelchair ramp
@ ramp :: 문턱의 높이 0.45 m, 경사각 5° (그림의 비율은 실제와 같다) // A 0.45 m step and a 5° slope, drawn to scale
k 4,1
~ 도서관 입구에 높이 0.45 m인 계단이 있어요. 휠체어가 올라갈 수 있게 경사각이 5°인 경사로를 놓으려고 해요. (sin 5° ≈ 0.09, tan 5° ≈ 0.0875) // A library entrance has a step 0.45 m high. A ramp at an angle of 5° will be added. (sin 5° ≈ 0.09, tan 5° ≈ 0.0875)
? 경사로의 길이는 몇 m여야 할까요? // How long must the ramp be?
- 경사로가 빗변, 문턱의 높이가 각의 대변이다 // The ramp is the hypotenuse, the step is opposite the angle
- 대변과 빗변을 잇는 삼각비를 고른다 // Choose the ratio joining opposite and hypotenuse
> sin 5° = {0.45|L} :: 대변 ÷ 빗변 // Opposite ÷ hypotenuse
> L = {0.45|0.09} :: L에 관해 푼다 // Solve for L
> L = 5 (m)
^ 5 × 0.09 = 0.45 // 5 × 0.09 = 0.45
? 길이 4 m인 사다리를 땅과 60°가 되게 벽에 기대면 벽의 몇 m 높이까지 닿을까요? // A 4 m ladder leans at 60° to the ground. How high up the wall does it reach?
> 4 × sin 60° = 4 × {√(3)|2} :: 높이는 60°의 대변 // The height is opposite 60°
> 2√(3) ≈ 3.46 (m)
? 안전 규칙은 "높이 1에 수평 거리 12 이상"이에요. 경사각 5°인 경사로는 이 규칙에 맞을까요? // A safety rule asks for at least 12 across for every 1 up. Does a 5° ramp meet it?
> 규칙: 높이 ÷ 수평 거리 ≤ {1|12} ≈ 0.0833 || rule: rise ÷ run ≤ {1|12} ≈ 0.0833
> tan 5° ≈ 0.0875 > 0.0833 :: 조금 가파르다. 맞지 않는다 // Slightly too steep, so no
! tan 5° = {0.45|L} :: 구하는 것은 빗변이므로 sin을 쓴다. tan은 수평 거리일 때 // tan 5° = {0.45|L} :: We want the hypotenuse, so use sin. Use tan for the horizontal run
* 아는 변과 구할 변의 이름을 붙이면 삼각비가 정해진다. // Name the side you know and the one you want, and the ratio is decided.
---
: 계단 앞에서 휠체어를 탄 사람은 들어갈 수가 없어요. 경사로를 놓아 줄 건데, 너무 가파르면 위험하고 너무 길면 자리가 모자라요. // A person in a wheelchair cannot climb a step. We will build a ramp, but too steep is dangerous and too long will not fit.
$ 0.45 m, 5° :: 문턱의 높이는 영 점 사오 미터, 각은 오 도로 정했어요. // The step is zero point four five metres, and we choose five degrees.
? 직각삼각형에서 경사로는 어떤 변일까요? 문턱의 높이는요? // In the right triangle, which side is the ramp? And the step?
: 경사로는 직각의 맞은편이니 빗변, 문턱은 오 도의 맞은편이니 대변이에요. // The ramp faces the right angle, so it is the hypotenuse. The step faces the five degrees, so it is the opposite side.
$ sin 5° = {0.45|L} :: 대변과 빗변을 잇는 삼각비, 사인! 이름을 붙이고 나면 고민할 게 없어요. // Opposite and hypotenuse means sine! Once the sides are named, there is nothing to agonize over.
$ L = 0.45 ÷ 0.09 = 5 :: 사인 오 도는 약 영 점 영구. 나누면 오 미터짜리 경사로가 필요해요. // Sine of five degrees is about zero point zero nine. Divide and you need a five metre ramp.
: 반 미터도 안 되는 문턱에 오 미터라니, 생각보다 길죠? 그래서 경사로는 지그재그로 만들기도 해요. // Five metres for a step under half a metre. Longer than you thought? That is why some ramps zigzag.
$ tan 5° ≈ 0.0875 > {1|12} :: 규칙과 비교하면 오 도도 살짝 가팔라요. 높이와 수평 거리를 비교하니 이번에는 탄젠트를 썼어요. // Against the rule, five degrees is slightly too steep. That compares rise with run, so we used tangent.
: 수학은 답만 구하는 게 아니라 모두가 안전하게 다닐 수 있는 길도 만들어 줘요. // Mathematics does more than find answers. It helps build a way in for everyone.
# 두 번 올려다보고 산의 높이 재기 // A mountain's height from two looks
@ mount :: 30°로 보이던 산꼭대기가 100 m 다가가니 45°로 보인다 // The peak at 30° rises to 45° after walking 100 m closer
k 4,2
~ 산꼭대기를 올려다본 각이 30°였어요. 산 쪽으로 100 m 걸어가서 다시 재니 45°였어요. // The angle up to a mountain top is 30°. After walking 100 m towards it, the angle is 45°.
~ 산 아래까지의 거리는 잴 수 없어요. 산속을 뚫고 갈 수는 없으니까요. // You cannot measure the distance to the point below the peak, because it is inside the mountain.
? 산의 높이는 몇 m일까요? (눈높이는 무시해요.) // How high is the mountain? (Ignore your own height.)
- 높이를 h로 놓고 두 수평 거리를 h로 나타낸다 // Let the height be h and write both distances with h
- 두 거리의 차가 100이다 // Their difference is 100
> 45°에서: 수평 거리 h || at 45°: distance h :: tan 45° = 1
> 30°에서: 수평 거리 √(3)h || at 30°: distance √(3)h :: tan 30° = {1|√(3)}
> √(3)h − h = 100 :: 걸어간 거리 // The distance walked
> h = {100|√(3) − 1} = 50(√(3) + 1) :: 분모를 유리화한다 // Rationalize
> 약 136.6 m || about 136.6 m
^ 1.732 × 136.6 − 136.6 ≈ 100 // 1.732 × 136.6 − 136.6 ≈ 100
? 건물에서 20 m 떨어져 꼭대기를 올려다본 각이 60°예요. 눈높이가 1.5 m일 때 건물의 높이는 약 몇 m일까요? // From 20 m away the angle up to the top of a building is 60°. Your eyes are 1.5 m high. How tall is the building?
> 20 × tan 60° = 20√(3) ≈ 34.6 :: 눈높이 위쪽의 높이 // The height above your eyes
> 34.6 + 1.5 = 36.1 :: 약 36.1 m // About 36.1 m
? 높이 30 m인 등대 꼭대기에서 배를 내려다본 각이 30°예요. 배는 등대에서 약 몇 m 떨어져 있을까요? // From the top of a 30 m lighthouse a boat is seen 30° below the horizontal. How far away is it?
> 내려다본 각 = 올려다본 각 = 30° || angle down = angle up = 30° :: 엇각 // Alternate angles
> 30 ÷ tan 30° = 30√(3) ≈ 52 (m)
! 각이 15° 커졌으니 15로 비례식을 세운다 :: 각과 길이는 비례하지 않는다. tan을 써야 한다 // The angle grew by 15°, so use proportion :: Angles and lengths are not proportional. Use tan
* 닿을 수 없는 높이는 두 곳에서 잰 각과 그 사이의 거리로 구한다. // Find a height you cannot reach from two angles and the distance between them.
---
: 산의 높이는 어떻게 잴까요? 꼭대기에서 줄을 내릴 수도 없고, 산속으로 걸어 들어갈 수도 없는데 말이에요. // How do you measure a mountain? You cannot drop a rope from the top or walk through the inside.
$ 30°, 45°, 100 m :: 우리에게는 각도기와 튼튼한 두 다리가 있어요. 한 번 재고, 백 미터 다가가서 또 재요. // We have a protractor and two good legs. Measure once, walk a hundred metres closer, measure again.
? 다가갈수록 산꼭대기를 보는 각이 커져요. 사십오 도일 때 높이와 수평 거리는 어떤 관계일까요? // As you get closer the angle grows. At forty-five degrees, how do the height and the distance compare?
$ h = h :: 똑같아요! 탄젠트 사십오 도는 일이니까요. 높이가 에이치면 거리도 에이치. // They are equal, because the tangent of forty-five is one. If the height is h, so is the distance.
$ √(3)h :: 삼십 도였던 처음 자리에서는 루트 삼 배만큼 떨어져 있었어요. // At the first spot, with thirty degrees, you were root three times that far.
$ √(3)h − h = 100 :: 두 거리의 차이가 바로 내가 걸은 백 미터! 이제 모르는 것은 에이치뿐이에요. // The difference is the hundred metres you walked! Now only h is unknown.
$ h = 50(√(3) + 1) ≈ 136.6 :: 분모를 유리화하면 약 백삼십칠 미터. 산에 오르지도 않고 높이를 쟀어요! // Rationalize and get about one hundred thirty-seven metres. We measured the mountain without climbing it!
: 옛날 사람들은 이 방법으로 에베레스트의 높이까지 쟀답니다. 수백 킬로미터 떨어진 곳에서요. // People used this method to measure even Mount Everest, from more than a hundred kilometres away.
: 실제로는 눈높이도 더해 줘야 해요. 마지막에 꼭 떠올리세요. // In real life, add the height of your eyes. Remember it at the end.
# 세모난 땅의 넓이를 두 변으로 // A triangular plot from two sides
@ tri; ; 30°; ; 10; ; 8 :: 두 변과 그 사이의 각만 알고 있다 // We know two sides and the angle between them
k 5,2
~ 삼각형 모양 텃밭의 두 변이 8 m, 10 m이고 그 사이의 각이 30°예요. 높이는 재지 않았어요. // A triangular garden has sides 8 m and 10 m with an angle of 30° between them. Nobody measured the height.
? 텃밭의 넓이를 구하세요. // Find the area of the garden.
- 한 변을 밑변으로 놓는다 // Take one side as the base
- 사인으로 높이를 구한다 // Use sine to find the height
> 높이 = 8 × sin 30° = 4 || height = 8 × sin 30° = 4 :: 8 m인 변이 빗변 // The 8 m side is the hypotenuse
> {1|2} × 10 × 4 = 20 (m^2)
^ {1|2} × 10 × 8 × {1|2} = 20 // {1|2} × 10 × 8 × {1|2} = 20
? 두 변이 6 m, 4 m이고 그 사이의 각이 120°인 삼각형의 넓이는 얼마일까요? // What is the area of a triangle with sides 6 m and 4 m and 120° between them?
> 높이 = 4 × sin 60° || height = 4 × sin 60° :: 둔각이면 바깥에 생기는 180° − 120° = 60°를 쓴다 // For an obtuse angle use the outside angle, 180° − 120° = 60°
> {1|2} × 6 × 4 × {√(3)|2} = 6√(3) (m^2)
? 한 변이 4 m인 정육각형 정자의 바닥 넓이는 얼마일까요? // What is the floor area of a hexagonal gazebo with side 4 m?
> {1|2} × 4 × 4 × sin 60° = 4√(3) :: 정삼각형 하나 // One equilateral triangle
> 6 × 4√(3) = 24√(3) (m^2) :: 여섯 개. 약 41.6 // Six of them: about 41.6
! {1|2} × 10 × 8 = 40 :: 8은 높이가 아니라 비스듬한 변이다. sin 30°를 곱한다 // {1|2} × 10 × 8 = 40 :: 8 is a slanted side, not the height. Multiply by sin 30°
* 넓이 = {1|2} × 두 변의 곱 × sin(끼인각). // Area = {1|2} × product of two sides × sin(angle between).
---
: 세모난 텃밭에 씨앗을 뿌리려면 넓이를 알아야 해요. 그런데 높이를 재려면 한가운데로 들어가 밭을 밟아야 하잖아요? // To sow a triangular garden we need its area. But to measure the height you would have to trample the middle.
$ 10, 8, 30° :: 다행히 두 변의 길이와 그 사이의 각은 가장자리에서 잴 수 있었어요. // Luckily the two sides and the angle between them can be measured from the edge.
? 이분의 일 곱하기 십 곱하기 팔, 사십이라고 하면 될까요? // Is it half times ten times eight, forty?
: 그건 두 변이 직각일 때예요. 지금은 비스듬히 누워 있으니까 진짜 높이는 팔보다 낮아요. // Only if they met at a right angle. This side leans over, so the true height is less than eight.
$ 8 × sin 30° = 4 :: 꼭짓점에서 수선을 내리면 팔이 빗변인 직각삼각형이 생겨요. 높이는 팔 곱하기 사인 삼십 도, 사 미터. // Drop a perpendicular and eight is the hypotenuse of a right triangle. The height is eight times sine thirty: four metres.
$ {1|2} × 10 × 4 = 20 :: 밑변 십, 높이 사. 넓이는 이십 제곱미터예요. // Base ten, height four: twenty square metres.
$ sin 90° = 1 :: 각을 점점 벌리면 넓이가 커지다가 구십 도에서 가장 커져요. 그때는 정말 사십이 되죠. // Open the angle and the area grows until ninety degrees. There it really is forty.
: 구십 도를 넘으면 다시 줄어들어요. 둔각일 때는 백팔십 도에서 뺀 각의 사인을 쓰면 됩니다. // Beyond ninety it shrinks again. For an obtuse angle, use the sine of one hundred eighty minus it.
: 두 변과 끼인각. 이것만 있으면 밭을 밟지 않고도 넓이를 알 수 있어요. // Two sides and the angle between them: that is all you need, with no footprints in the garden.
`;

  W.g3u6 = `
# 깨진 접시의 원래 크기 // The size of a broken plate
@ shard :: 남은 조각의 현 8 cm, 가운데 높이 2 cm // The piece has a chord of 8 cm and is 2 cm deep in the middle
k 1
~ 유적지에서 둥근 접시 조각이 나왔어요. 조각의 양 끝을 이은 길이는 8 cm이고, 그 한가운데에서 테두리까지의 높이는 2 cm예요. // A piece of a round plate is dug up. Its ends are 8 cm apart, and from the middle of that line to the rim is 2 cm.
? 원래 접시의 반지름은 몇 cm였을까요? // What was the radius of the whole plate?
- 현의 수직이등분선은 원의 중심을 지난다 // The perpendicular bisector of a chord passes through the centre
- 반지름을 r로 놓고 직각삼각형을 찾는다 // Let the radius be r and find a right triangle
> 8 ÷ 2 = 4 :: 중심에서 내린 수선은 현을 이등분한다 // The perpendicular from the centre halves the chord
> 중심에서 현까지 r − 2 || centre to chord: r − 2
> r^2 = (r − 2)^2 + 4^2 :: 피타고라스 정리 // The Pythagorean theorem
> 0 = −4r + 20, r = 5 (cm) :: r^2 이 지워진다 // r^2 cancels
^ 3^2 + 4^2 = 5^2 // 3^2 + 4^2 = 5^2
? 반지름이 5 m인 원 모양 하수관에 물이 흘러요. 물 표면의 폭이 6 m이고 물이 관의 절반보다 적다면 물의 깊이는 얼마일까요? // Water flows in a round pipe of radius 5 m. The surface is 6 m wide and the pipe is less than half full. How deep is the water?
> 5^2 − 3^2 = 16 → 4 :: 중심에서 물 표면까지의 거리 // From the centre to the surface
> 5 − 4 = 1 (m)
? 반지름이 6 cm인 원 모양 종이를 접어 둥근 테두리가 중심에 꼭 닿게 했어요. 접힌 선의 길이는 얼마일까요? // A paper disc of radius 6 cm is folded so that the rim just touches the centre. How long is the fold?
> 중심에서 접힌 선까지 3 || centre to the fold: 3 :: 테두리와 중심의 한가운데에서 접힌다 // It folds halfway between the rim and the centre
> 6^2 − 3^2 = 27 → 3√(3) :: 절반의 길이 // Half of the fold
> 6√(3) ≈ 10.4 (cm)
! 반지름은 8 ÷ 2 = 4 이다 :: 8은 지름이 아니라 현이다. 중심을 지나지 않는다 // The radius is 8 ÷ 2 = 4 :: 8 is a chord, not a diameter. It misses the centre
* 현의 절반, 중심까지의 거리, 반지름은 직각삼각형을 이룬다. // Half a chord, the distance to the centre and the radius make a right triangle.
---
: 고고학자가 땅에서 접시 조각 하나를 찾았어요. 이 작은 조각만으로 원래 접시가 얼마나 컸는지 알 수 있을까요? // An archaeologist finds one piece of a plate. Can this small piece tell us how big the plate was?
$ 8, 2 :: 자로 재 보니 양 끝 사이가 팔 센티미터, 가운데의 불룩한 높이가 이 센티미터예요. // The ends are eight centimetres apart, and the middle bulges two centimetres.
? 접시의 중심은 사라졌어요. 그래도 어느 방향에 있었는지는 알 수 있죠. 어디일까요? // The centre is gone, but we know which direction it was. Where?
: 현의 한가운데에서 수직으로 내려가면 반드시 중심을 만나요. 현의 수직이등분선은 언제나 중심을 지나니까요. // Go straight down from the middle of the chord. The perpendicular bisector of a chord always passes through the centre.
$ r − 2 :: 테두리에서 중심까지가 반지름 아르, 거기서 불룩한 이를 빼면 현에서 중심까지의 거리예요. // From rim to centre is r. Take off the two centimetre bulge and you have the distance from chord to centre.
$ r^2 = (r − 2)^2 + 16 :: 현의 절반은 사. 사와 아르 빼기 이, 그리고 빗변 아르가 직각삼각형을 만들어요. // Half the chord is four. Four, r minus two, and the hypotenuse r make a right triangle.
$ 4r = 20, r = 5 :: 펼치면 아르의 제곱이 지워지고, 반지름은 오 센티미터! 지름 십 센티미터의 작은 접시였네요. // Expand and r squared cancels. The radius is five: a little plate ten centimetres across!
: 팔 센티미터를 지름으로 착각하면 안 돼요. 중심을 지나는 현만 지름이에요. // Do not mistake the eight for a diameter. Only a chord through the centre is a diameter.
: 도로의 굽은 정도도, 돔 지붕도 이렇게 재요. 작은 조각에 전체가 숨어 있답니다. // Curved roads and domes are measured this way too. The whole is hidden in a small piece.
# 어느 자리에서 봐도 똑같은 무대 // The same view from every seat
@ ci; in; 100°; 50° :: 무대의 양 끝을 바라보는 각은 원 위의 어디서나 같다 // The angle to the two ends of the stage is the same everywhere on the circle
k 3,4
~ 원 모양 극장에서 무대의 양 끝을 A, B라고 해요. 원의 중심에서 무대를 바라본 각은 100°예요. 관객은 원 둘레를 따라 앉아요. // In a round theatre the ends of the stage are A and B. From the centre of the circle the stage spans 100°. The audience sits around the circle.
? 원 위의 좌석에서 무대를 바라보는 각은 몇 도일까요? 가장자리 자리는 불리할까요? // What angle does the stage span from a seat on the circle? Are the end seats worse?
- 중심각과 원주각이 같은 호를 바라보는지 본다 // Check that both angles stand on the same arc
- 원주각은 중심각의 절반이다 // An inscribed angle is half the central angle
> 같은 호 AB || the same arc AB
> 100° ÷ 2 = 50°
> 모든 자리에서 50° || 50° from every seat :: 같은 호에 대한 원주각은 모두 같다 // All inscribed angles on the same arc are equal
^ 무대 쪽 호에 앉으면 180° − 50° = 130°로 달라져요. // A seat on the stage side would see 180° − 50° = 130°.
? 목수가 둥근 나무판의 지름을 찾으려고 직각자의 꼭짓점을 테두리에 대었더니, 두 변이 테두리와 만나는 점 사이가 24 cm였어요. 판의 지름은 얼마일까요? // A carpenter puts the corner of a set square on the rim of a round board. Its two arms cross the rim at points 24 cm apart. What is the diameter?
> 원주각 90° → 중심각 180° || inscribed 90° → central 180° :: 두 점을 이은 선이 중심을 지난다 // The line between the points passes through the centre
> 지름 24 cm || diameter 24 cm
? 원 둘레의 네 등대 A, B, C, D를 이은 사각형에서 각 A가 85°예요. 각 C는 몇 도일까요? // Four lighthouses A, B, C and D stand on a circle. Angle A of the quadrilateral is 85°. What is angle C?
> 180° − 85° = 95° :: 원에 내접하는 사각형의 마주 보는 각의 합은 180° // Opposite angles of a cyclic quadrilateral add to 180°
! 무대에서 먼 자리일수록 각이 작다 :: 같은 원 위에 있으면 모두 같다. 멀지만 정면이고, 가깝지만 비스듬하다 // The farther the seat, the smaller the angle :: On the same circle they are all equal. Far seats face the stage, near ones see it at a slant
* 같은 호를 보는 원주각은 어디서나 같고 중심각의 절반이다. // Inscribed angles on one arc are all equal, half the central angle.
---
: 공연을 볼 때 가운데 자리가 제일 좋다고들 하죠. 그런데 어느 자리에서도 무대가 똑같은 크기의 각으로 보이는 극장이 있다면 어떨까요? // People say the middle seat is best. But what if every seat in a theatre saw the stage at exactly the same angle?
$ 100° :: 원의 한가운데에서 무대의 양 끝을 보면 각이 백 도예요. // From the very centre of the circle the stage spans one hundred degrees.
? 원의 둘레로 물러나 앉으면 각은 커질까요, 작아질까요? // Move back to the circle itself. Does the angle grow or shrink?
$ 100° ÷ 2 = 50° :: 작아져요. 딱 절반, 오십 도! 원주각은 같은 호를 보는 중심각의 절반이니까요. // It shrinks, to exactly half: fifty degrees! An inscribed angle is half the central angle on the same arc.
: 놀라운 건 원 둘레 어디에 앉아도 오십 도라는 거예요. 끝자리는 가깝지만 비스듬하고, 가운데 자리는 정면이지만 멀어서 딱 비겨요. // The amazing part is that it is fifty from anywhere on the circle. End seats are near but slanted, middle seats face it but are far. It balances out.
: 축구 선수가 골대를 바라보는 각도 마찬가지예요. 골대 양 끝을 지나는 원 위에서는 어디서 차도 각이 같아요. // It is the same for a soccer player facing the goal. On a circle through the two posts, every spot has the same angle.
$ 90° → 180° :: 원주각이 구십 도면 중심각은 백팔십 도, 바로 지름이에요. 그래서 직각자만 있으면 둥근 판의 중심을 찾을 수 있죠. // If the inscribed angle is ninety, the central angle is one hundred eighty: a diameter. So a set square finds the middle of any disc.
: 단, 호의 반대쪽에 앉으면 각이 달라져요. 어느 호를 바라보는지 꼭 확인하세요. // But sit on the other side of the chord and the angle changes. Always check which arc is being viewed.
# 우주 정거장에서 보이는 지구의 끝 // The horizon from the space station
@ orbit :: 보이는 끝에서 시선은 지구에 접한다 // At the horizon the line of sight is tangent to the Earth
k 2
~ 우주 정거장이 땅에서 400 km 높이를 날고 있어요. 지구의 반지름을 6400 km라고 해요. // A space station flies 400 km above the ground. Take the Earth's radius as 6400 km.
? 우주 정거장에서 보이는 가장 먼 땅까지의 직선거리는 약 몇 km일까요? // How far is the most distant ground visible from the station, in a straight line?
- 시선은 지구에 접하므로 반지름과 직각이다 // The line of sight is tangent, so it is perpendicular to the radius
- 직각삼각형의 빗변을 찾는다 // Find the hypotenuse
> 빗변 6400 + 400 = 6800 || hypotenuse 6400 + 400 = 6800 :: 지구 중심에서 정거장까지 // From the Earth's centre to the station
> d^2 = 6800^2 − 6400^2
> = (6800 + 6400)(6800 − 6400) = 13200 × 400 :: 제곱의 차 // Difference of squares
> d = √(5280000) ≈ 2300 (km)
^ 2298^2 ≈ 5280000 // 2298^2 ≈ 5280000
? 반지름이 5 cm인 원의 중심에서 13 cm 떨어진 점에서 원에 그은 접선의 길이는 얼마일까요? // From a point 13 cm from the centre of a circle of radius 5 cm, how long is the tangent?
> 13^2 − 5^2 = 144 → 12 (cm) :: 13이 빗변 // 13 is the hypotenuse
? 세 변이 7 cm, 8 cm, 9 cm인 삼각형에 내접하는 원이 있어요. 7 cm인 변과 8 cm인 변이 만나는 꼭짓점에서 접점까지의 거리는 얼마일까요? // A circle is inscribed in a triangle with sides 7 cm, 8 cm and 9 cm. How far is the touching point from the corner where the 7 cm and 8 cm sides meet?
> (7 − x) + (8 − x) = 9 :: 한 점에서 그은 두 접선의 길이는 같다 // Two tangents from one point are equal
> 15 − 2x = 9, x = 3 (cm)
! d^2 = 6800^2 + 6400^2 :: 직각은 접점에 있으므로 6800이 빗변이다. 빼야 한다 // d^2 = 6800^2 + 6400^2 :: The right angle is at the tangent point, so 6800 is the hypotenuse. Subtract
* 접선이 보이면 접점까지 반지름을 그어 직각을 만든다. // See a tangent, draw the radius to it, and use the right angle.
---
: 우주 정거장의 창밖을 상상해 보세요. 푸른 지구가 둥글게 보이고, 그 끝에서 땅이 우주로 사라져요. 그 끝은 얼마나 멀리 있을까요? // Imagine looking out of the space station. The blue Earth curves away and disappears at an edge. How far is that edge?
$ 6400, 400 :: 지구의 반지름은 육천사백 킬로미터, 정거장의 높이는 사백 킬로미터예요. // The Earth's radius is sixty-four hundred kilometres and the station is four hundred up.
? 보이는 끝을 바라보는 시선은 지구와 어떻게 만날까요? 뚫고 지나갈까요, 스칠까요? // How does the line of sight meet the Earth at the horizon? Does it cut through, or just graze?
: 스쳐 지나가요. 바로 접선이죠! 접선이 나오면 할 일은 정해져 있어요. 접점까지 반지름을 긋는 거예요. // It grazes: a tangent! Whenever you meet a tangent, do one thing: draw the radius to the touching point.
$ 90° :: 접선과 반지름은 언제나 직각. 이제 직각삼각형이 생겼어요. // A tangent and its radius always meet at a right angle. Now we have a right triangle.
$ 6800^2 − 6400^2 :: 빗변은 지구 중심에서 정거장까지, 육천팔백이에요. 땅에서의 높이 사백이 아니라는 것, 조심! // The hypotenuse runs from the Earth's centre to the station: sixty-eight hundred. Not just the height of four hundred!
$ 13200 × 400 = 5280000 :: 큰 수의 제곱은 귀찮으니 합 곱하기 차로 계산해요. // Squaring big numbers is a pain, so use sum times difference.
$ d ≈ 2300 :: 제곱근은 약 이천삼백. 이천삼백 킬로미터 밖까지 한눈에 보여요. 캐나다의 절반쯤을 한 번에 보는 셈이죠! // The root is about twenty-three hundred kilometres. You could see nearly half of Canada at a glance!
: 높은 산에서도 등대에서도 똑같은 그림이에요. 접선과 반지름, 그리고 직각. 이 셋을 기억하세요. // From a mountain or a lighthouse the picture is the same: tangent, radius, right angle. Remember the three.
`;

  W.g3u7 = `
# 누구를 대표 선수로 뽑을까? // Who should shoot for the team?
@ tb; 선수//archer,1,2,3,4,5/A,8,8,9,7,8/B,10,6,9,5,10 :: 다섯 발의 점수. 평균은 둘 다 8점 // Five arrows each. Both average 8
k 1,2
~ 양궁 대표를 한 명 뽑아요. 두 선수가 다섯 발씩 쏘았는데 평균이 둘 다 8점으로 같아요! // One archer will be chosen. Both shot five arrows, and both averaged 8!
? 두 선수의 분산을 구하고, 점수가 더 고른 선수를 고르세요. // Find each variance and choose the steadier archer.
- 평균과의 차(편차)를 구한다 // Find the differences from the mean
- 편차를 제곱해서 평균을 낸다 // Square them and take the mean
> A의 편차: 0, 0, 1, −1, 0 || A: 0, 0, 1, −1, 0 :: 편차의 합은 늘 0 // Deviations always add to 0
> A의 분산: (1 + 1) ÷ 5 = 0.4 || A's variance: (1 + 1) ÷ 5 = 0.4
> B의 편차: 2, −2, 1, −3, 2 || B: 2, −2, 1, −3, 2
> B의 분산: (4 + 4 + 1 + 9 + 4) ÷ 5 = 4.4 || B's variance: (4 + 4 + 1 + 9 + 4) ÷ 5 = 4.4
> A가 더 고르다 || A is steadier :: 분산이 작다 // Smaller variance
^ B의 표준편차는 약 2.1점, A는 약 0.6점이에요. // B's standard deviation is about 2.1 points, A's about 0.6.
? 두 정류장에서 버스를 기다린 시간이 가: 4, 5, 6분, 나: 1, 5, 9분이에요. 어느 정류장이 믿을 만할까요? // Waits at two stops were 4, 5, 6 minutes and 1, 5, 9 minutes. Which stop is more reliable?
> 평균은 모두 5 || both means are 5
> {1 + 0 + 1|3} = {2|3}, {16 + 0 + 16|3} = {32|3} :: 분산이 작은 '가' // The first, with the smaller variance
? 상대 팀을 이기려면 꼭 10점을 한 번 쏘아야 하는 마지막 순간이라면 누구를 내보낼까요? // In the final moment you must score a 10 to win. Whom do you send?
> A: 5발 중 0번, B: 5발 중 2번 || A: 0 out of 5, B: 2 out of 5 :: 10점이 나온 비율 // How often each scored 10
> B :: 상황에 따라 흩어짐이 큰 쪽이 나을 때도 있다 // Sometimes the wider spread is what you need
! 편차를 그냥 더해 평균을 낸다 :: 언제나 0이 된다. 제곱해서 더해야 흩어진 정도가 나온다 // Just average the deviations :: They always give 0. Square them first to measure spread
* 평균이 같으면 흩어진 정도로 비교한다. // When means are equal, compare the spread.
---
: 대표 선수를 한 명 뽑아야 하는데, 두 사람의 평균 점수가 똑같이 팔 점이에요. 감독님은 무엇을 보고 골라야 할까요? // The coach must choose one archer, but both average eight. What should the coach look at?
$ A: 8, 8, 9, 7, 8 :: 에이 선수는 언제나 팔 점 근처예요. // Archer A is always near eight.
$ B: 10, 6, 9, 5, 10 :: 비 선수는 십 점도 쏘고 오 점도 쏴요. 같은 평균인데 아주 다르죠. // Archer B hits tens and also a five. The same average, but so different.
? 이 다른 느낌을 숫자로 나타낼 수 있을까요? 평균에서 떨어진 만큼을 더하면 될까요? // Can we turn that feeling into a number? Shall we add the distances from the mean?
$ 2 − 2 + 1 − 3 + 2 = 0 :: 그냥 더하면 영이 돼요. 플러스와 마이너스가 서로 지워 버리거든요. // Add them and you get zero. The pluses and minuses cancel.
$ 4 + 4 + 1 + 9 + 4 = 22 :: 그래서 제곱을 해요. 모두 양수가 되고, 멀리 떨어질수록 더 크게 세어져요. // So square them. Everything becomes positive, and faraway shots count for more.
$ 22 ÷ 5 = 4.4, 2 ÷ 5 = 0.4 :: 평균을 내면 비는 사 점 사, 에이는 영 점 사. 에이가 훨씬 고르네요. // Take the mean: four point four for B, zero point four for A. A is far steadier.
: 그래서 보통은 에이 선수가 믿음직해요. 하지만 마지막 한 발에 꼭 십 점이 필요하다면 비 선수에게 걸어 볼 수도 있겠죠? // So A is usually the safe choice. But if you need a ten with the last arrow, you might gamble on B.
: 평균은 가운데를, 분산은 흩어진 정도를 말해 줘요. 둘을 함께 봐야 이야기가 완성돼요. // The mean tells the centre, the variance tells the spread. You need both for the whole story.
# 섭씨를 화씨로 바꾸면 표준편차는? // Standard deviation in Fahrenheit
@ ex; F = 1.8C + 32 :: 1.8을 곱하고 32를 더한다 // Multiply by 1.8, then add 32
k 3
~ 토론토의 4월 기온을 조사했더니 평균 10°C, 표준편차 5°C였어요. 미국 친구에게 화씨로 알려 주려고 해요. // April temperatures in Toronto had a mean of 10°C and a standard deviation of 5°C. A friend in the United States wants them in Fahrenheit.
? 화씨로 바꾼 기온의 평균과 표준편차를 구하세요. // Find the mean and the standard deviation in Fahrenheit.
- 평균은 식에 그대로 넣는다 // The mean goes straight through the formula
- 더하기는 흩어진 정도를 바꾸지 않는다 // Adding does not change the spread
> 1.8 × 10 + 32 = 50 :: 평균 50°F // Mean 50°F
> 1.8 × 5 = 9 :: 표준편차 9°F. 32는 더하지 않는다 // Standard deviation 9°F. Do not add 32
^ 5°C, 15°C는 41°F, 59°F가 돼요. 평균 50에서 모두 9만큼 떨어져 있어요. // 5°C and 15°C become 41°F and 59°F, each 9 away from 50.
? 시험이 어려워서 모든 학생에게 5점씩 더 주었어요. 평균과 표준편차는 어떻게 될까요? // A hard test: every student gets 5 extra points. What happens to the mean and the standard deviation?
> 평균 + 5, 표준편차 그대로 || mean + 5, same standard deviation :: 모두 함께 움직이면 간격은 그대로 // If everyone moves together, the gaps stay
? 평균이 같은 두 반이 있어요. 1반은 20명에 분산 4, 2반은 30명에 분산 9예요. 두 반을 합친 분산은 얼마일까요? // Two classes have the same mean. One has 20 students and variance 4, the other 30 students and variance 9. What is the variance of all 50?
> 20 × 4 + 30 × 9 = 350 :: 편차의 제곱의 합 // The total of the squared deviations
> 350 ÷ 50 = 7
! 표준편차도 1.8 × 5 + 32 = 41 이다 :: 32는 모든 값을 똑같이 옮길 뿐이다. 9이다 // The standard deviation is 1.8 × 5 + 32 = 41 :: 32 only shifts every value. It is 9
* 더하면 평균만 바뀌고, 곱하면 표준편차도 그만큼 곱해진다. // Adding changes only the mean; multiplying scales the standard deviation too.
---
: 한 달 치 기온 서른 개를 모두 화씨로 바꾼 다음 표준편차를 다시 구해야 할까요? 아니요, 삼십 초면 끝나는 방법이 있어요. // Must we convert thirty temperatures to Fahrenheit and start over? No, there is a thirty-second way.
$ F = 1.8C + 32 :: 화씨는 섭씨에 일 점 팔을 곱하고 삼십이를 더한 것이에요. 곱하기와 더하기, 두 가지 일을 하네요. // Fahrenheit multiplies by one point eight and adds thirty-two. Two different jobs.
$ 1.8 × 10 + 32 = 50 :: 평균은 그대로 넣으면 돼요. 화씨 오십 도. // The mean goes straight in: fifty degrees.
? 이제 표준편차 오. 여기에도 삼십이를 더해야 할까요? // Now the standard deviation, five. Do we add thirty-two to it?
: 반 친구들이 모두 의자에 올라섰다고 생각해 봐요. 키는 모두 커졌지만, 서로의 키 차이는 그대로죠. // Imagine the whole class standing on chairs. Everyone is higher up, but the differences between them are the same.
: 더하기는 의자예요. 모두를 똑같이 옮길 뿐, 흩어진 정도는 바꾸지 못해요. // Adding is the chair. It lifts everyone equally and does nothing to the spread.
$ 1.8 × 5 = 9 :: 하지만 곱하기는 간격을 늘려요. 고무줄을 잡아당기는 것처럼요. 그래서 구 도입니다. // Multiplying does stretch the gaps, like pulling a rubber band. So it is nine degrees.
$ 1.8 × 1.8 × 25 = 81 :: 분산은 제곱이니까 곱한 수도 제곱해서 늘어나요. 이십오가 팔십일이 되었네요. // The variance is squared, so the multiplier is squared too. Twenty-five became eighty-one.
: 더하기는 의자, 곱하기는 고무줄. 이렇게 기억하면 헷갈리지 않아요. // Adding is a chair, multiplying is a rubber band. Remember it that way.
# 상자그림으로 두 반 비교하기 // Comparing classes with box plots
@ box2; 40,55,65,80,95; 50,60,70,75,85 :: 위는 1반, 아래는 2반의 점수 // Class 1 above, class 2 below
k 4,5
~ 두 반의 수학 점수를 상자그림으로 나타냈어요. 1반은 40, 55, 65, 80, 95이고 2반은 50, 60, 70, 75, 85예요. (최솟값, 제1사분위수, 중앙값, 제3사분위수, 최댓값) // Box plots show the math marks of two classes. Class 1: 40, 55, 65, 80, 95. Class 2: 50, 60, 70, 75, 85. (Minimum, Q1, median, Q3, maximum)
? 어느 반의 중앙값이 더 높고, 어느 반의 점수가 더 고를까요? // Which class has the higher median, and which is more consistent?
- 상자 안의 선(중앙값)을 비교한다 // Compare the lines inside the boxes (medians)
- 상자의 길이(사분위수 범위)를 비교한다 // Compare the box lengths (interquartile ranges)
> 65 < 70 :: 2반의 중앙값이 5점 높다 // Class 2's median is 5 higher
> 1반: 80 − 55 = 25 || class 1: 80 − 55 = 25 :: 가운데 절반이 퍼진 폭 // The spread of the middle half
> 2반: 75 − 60 = 15 || class 2: 75 − 60 = 15
> 2반이 더 고르다 || class 2 is more consistent :: 최고점은 1반에서 나왔다 // But the top mark is in class 1
^ 범위도 1반 55, 2반 35로 2반이 작아요. // The ranges agree: 55 for class 1 and 35 for class 2.
? 2반에 98점을 받은 전학생이 왔어요. (제3사분위수) + 1.5 × (사분위수 범위)보다 크면 특이한 값이라고 할 때, 98점은 특이한 값일까요? // A new student in class 2 scores 98. A value above Q3 + 1.5 × (interquartile range) counts as an outlier. Is 98 one?
> 75 + 1.5 × 15 = 97.5
> 98 > 97.5 :: 특이한 값이다 // Yes, it is an outlier
? 아이스크림 판매량과 물놀이 사고 수의 산점도를 그렸더니 양의 상관관계가 나왔어요. 아이스크림이 사고의 원인일까요? // A scatter plot shows a positive correlation between ice-cream sales and swimming accidents. Does ice cream cause accidents?
> 더운 날씨 || hot weather :: 둘 다 더운 날에 늘어난다. 함께 늘어도 원인은 아닐 수 있다 // Both rise on hot days. Rising together does not make one the cause
! 상자가 길면 학생이 많다 :: 어느 구간에나 학생이 약 {1|4} 씩 있다. 길면 넓게 흩어진 것이다 // A longer box holds more students :: Each part holds about {1|4} of them. Longer means more spread out
* 선은 가운데, 상자의 길이는 흩어진 정도. // The line is the centre, the length of the box is the spread.
---
: 두 반의 시험 결과가 나왔어요. 예순 명의 점수를 하나하나 보는 대신, 그림 두 개로 비교해 봅시다. // Two classes have their results. Instead of reading sixty marks, let's compare two pictures.
$ 40 | 55 | 65 | 80 | 95 :: 일 반의 상자그림이에요. 다섯 개의 숫자가 학생들을 네 무리로 나눠요. // This is class one. Five numbers cut the students into four groups.
? 상자의 오른쪽 부분이 왼쪽보다 길어요. 그쪽에 학생이 더 많다는 뜻일까요? // The right part of the box is longer. Are there more students in it?
: 아니에요! 네 무리에는 학생이 똑같이 사분의 일씩 있어요. 길다는 건 그만큼 띄엄띄엄 흩어져 있다는 뜻이에요. // No! Each group has the same number, a quarter. Longer means they are more spread out.
$ 65, 70 :: 가운데 선을 보면 일 반은 육십오, 이 반은 칠십. 이 반이 조금 앞서요. // The middle lines are sixty-five and seventy. Class two is slightly ahead.
$ 80 − 55 = 25, 75 − 60 = 15 :: 상자의 길이는 일 반이 이십오, 이 반이 십오. 이 반의 점수가 더 옹기종기 모여 있네요. // The boxes are twenty-five and fifteen long. Class two is packed closer together.
$ 95 > 85 :: 하지만 최고점은 일 반에서 나왔어요. 어느 반이 더 잘했다고 한마디로 말하기는 어렵죠? // Yet the top mark is in class one. It is hard to say in one word who did better, right?
: 그래서 비교할 때는 두 문장을 써요. 가운데는 어떤가, 흩어진 정도는 어떤가. 시험에서도 이렇게 답하면 만점이에요. // So write two sentences when you compare: one about the centre, one about the spread. That earns full marks on a test.
: 그림을 읽고 근거를 숫자로 말하기. 이것이 통계로 이야기하는 방법이랍니다. // Read the picture and back it up with numbers. That is how you argue with statistics.
`;
})(typeof window !== 'undefined' ? window : globalThis);
