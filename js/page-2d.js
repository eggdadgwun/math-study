/* 중2 핵심 정리 페이지 (8~9단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.g2u8 = `
# 피타고라스 정리
~ 운동장 한쪽 구석에서 반대쪽 구석으로 가고 싶어요. 가장자리를 따라 30 m, 40 m 걸으면 70 m. 가운데를 가로지르면? 딱 50 m! 20 m나 아꼈어요. // You want to cross a playground corner to corner. Along the edges it is 30 m and 40 m, 70 m in all. Straight across? Exactly 50 m! You saved 20 m.
~ 걸어 보지 않고도 50 m인 것을 어떻게 알까요? 인류가 가장 사랑한 정리, 피타고라스 정리 덕분이에요. // How can you know it is 50 without walking? Thanks to the most beloved theorem of all: Pythagoras.
= 정리 // The theorem
@ rt; a; b; c :: 직각을 낀 두 변 a, b와 빗변 c // Legs a and b beside the right angle, and hypotenuse c
$ a^2 + b^2 = c^2
+ 직각을 낀 두 변을 각각 제곱해서 더하면 빗변의 제곱이 돼요. 빗변은 직각의 맞은편에 있는 가장 긴 변이에요. // Square the two sides beside the right angle and add: you get the square of the hypotenuse, the longest side, facing the right angle.
= 빗변 구하기와 다른 변 구하기 // Finding the hypotenuse or a leg
% 구하는 것 ; 식 ; 예 / 빗변 c ; c^2 = a^2 + b^2 (더하기) ; 6, 8 → 36 + 64 = 100 → 10 / 한 변 a ; a^2 = c^2 − b^2 (빼기) ; 빗변 17, 8 → 289 − 64 = 225 → 15 // find ; formula ; example / hypotenuse c ; c^2 = a^2 + b^2 (add) ; 6, 8 → 36 + 64 = 100 → 10 / a leg a ; a^2 = c^2 − b^2 (subtract) ; 17 and 8 → 289 − 64 = 225 → 15
- 직각을 찾고, 그 맞은편 변에 "빗변"이라고 표시해요. // Find the right angle and label the side facing it “hypotenuse”.
- 빗변을 구하면 더하고, 다른 변을 구하면 빼요. // Add to find the hypotenuse; subtract to find a leg.
- 제곱해서 그 수가 되는 양수를 찾아요. // Find the positive number whose square is the result.
@ tb; n,8,9,10,12,13,15,17/n^2,64,81,100,144,169,225,289 :: 자주 쓰는 제곱수 // Squares you will need often
= 직각삼각형 찾아내기 // Hunting for right triangles
+ 직사각형의 대각선, 이등변삼각형의 높이, 사다리꼴의 옆변처럼 숨어 있는 직각삼각형을 찾아내는 것이 실력이에요. 수선을 하나 그으면 나타나요. // The skill is spotting hidden right triangles: the diagonal of a rectangle, the height of an isosceles triangle, the slanted side of a trapezium. One perpendicular line reveals them.
? 두 변이 6, 8인 직각삼각형의 빗변을 구하세요. // The legs are 6 and 8. Find the hypotenuse.
@ rt; 8; 6; ?
> c^2 = 6^2 + 8^2 = 36 + 64 = 100
> c = 10 :: 10 × 10 = 100
? 빗변 17, 한 변 8일 때 나머지 변을 구하세요. // The hypotenuse is 17 and a leg is 8. Find the other leg.
> a^2 = 17^2 - 8^2 :: 빗변이 아닌 변은 뺀다 // For a leg, subtract
> = 289 - 64 = 225
> a = 15 :: 15 × 15 = 225
? 가로 12, 세로 5인 직사각형의 대각선을 구하세요. // Find the diagonal of a 12 by 5 rectangle.
> 대각선이 빗변 || the diagonal is the hypotenuse :: 직사각형의 네 각은 90° // The corners are 90°
> 12^2 + 5^2 = 144 + 25 = 169
> 13
? 두 변이 13, 13이고 밑변이 10인 이등변삼각형의 넓이를 구하세요. // An isosceles triangle has sides 13, 13 and base 10. Find its area.
> 밑변의 절반 = 10 ÷ 2 = 5 || half the base = 10 ÷ 2 = 5 :: 꼭지각에서 내린 수선은 밑변을 이등분한다 // The height from the apex halves the base
> h^2 = 13^2 - 5^2 = 144 :: 빗변이 13인 직각삼각형 // A right triangle with hypotenuse 13
> h = 12
> {1|2} × 10 × 12 = 60
! 빗변 17, 한 변 8이면 17^2 + 8^2 :: 빗변이 아닌 변은 빼서 구한다 // Hypotenuse 17, leg 8: 17^2 + 8^2 :: Subtract to find a leg
! c = 6 + 8 = 14 :: 제곱해서 더한다. 100이므로 10 // c = 6 + 8 = 14 :: Add the squares: 100, so 10
! c^2 = 100 이면 c = 50 :: 100을 반으로 나누는 것이 아니다. 10 × 10 = 100 이므로 10 // c^2 = 100 gives c = 50 :: Do not halve it: 10 × 10 = 100, so 10
& 두 변이 3, 4이면 빗변은? :: 5 // Legs 3 and 4. Hypotenuse? :: 5
& 빗변 10, 한 변 6이면 나머지는? :: 8 // Hypotenuse 10, leg 6. Other leg? :: 8
& 가로 24, 세로 7인 TV의 대각선은? :: 25 // Diagonal of a 24 by 7 screen? :: 25
* 빗변은 제곱의 합, 다른 변은 제곱의 차. // Hypotenuse: add the squares. Leg: subtract them.
# 자주 나오는 세 수
~ 고대 이집트에서는 밧줄에 같은 간격으로 매듭 12개를 짓고 3칸, 4칸, 5칸으로 팽팽히 당겨 직각을 만들었다는 이야기가 있어요. 각도기 없이 정확한 직각이라니! // It is said that in ancient Egypt a rope with 12 equal spaces was pulled tight into sides of 3, 4 and 5 to make a right angle. A perfect corner without a protractor!
~ 3, 4, 5처럼 딱 맞는 자연수 세 개를 알아 두면 계산이 번개처럼 빨라져요. // Know a few whole-number sets like 3, 4, 5 and you will work like lightning.
= 꼭 알아 둘 네 묶음 // Four sets to know
% 세 수 ; 확인 / 3, 4, 5 ; 9 + 16 = 25 / 5, 12, 13 ; 25 + 144 = 169 / 8, 15, 17 ; 64 + 225 = 289 / 7, 24, 25 ; 49 + 576 = 625 // set ; check / 3, 4, 5 ; 9 + 16 = 25 / 5, 12, 13 ; 25 + 144 = 169 / 8, 15, 17 ; 64 + 225 = 289 / 7, 24, 25 ; 49 + 576 = 625
@ rt; 12; 5; 13
@ rt; 4; 3; 5 :: 셋 다 자연수로 딱 떨어지는 직각삼각형 // Right triangles with whole-number sides
= 배수도 모두 가능 // Multiples work too
+ 3, 4, 5를 2배 하면 6, 8, 10, 3배 하면 9, 12, 15. 모두 직각삼각형이에요. 닮은 삼각형이라 각이 변하지 않으니까요. // Double 3, 4, 5 to get 6, 8, 10; triple it to get 9, 12, 15. All are right triangles, because similar triangles keep their angles.
$ (3k)^2 + (4k)^2 = 9k^2 + 16k^2 = 25k^2 = (5k)^2
= 알아보는 요령 // Spotting them
- 두 수의 공통인 수로 나눠 봐요. 15, 20 → 3, 4 (5배) // Divide by the common factor: 15, 20 → 3, 4 (times 5)
- 남은 수가 어느 묶음인지, 빗변이 있는지 확인해요. // See which set it is and whether the hypotenuse is among them.
- 빠진 수를 찾아 다시 곱해요. 5 × 5 = 25 // Take the missing number and multiply back: 5 × 5 = 25
+ 조심! 3, 5가 보인다고 무조건 4는 아니에요. 5가 빗변일 때만 4예요. 두 변이 3과 5라면 빗변의 제곱은 34라서 자연수가 아니에요. // Careful! Seeing 3 and 5 does not always mean 4. That works only when 5 is the hypotenuse. If 3 and 5 are the legs, the hypotenuse squared is 34, not a perfect square.
= 스스로 만들어 보기 // Make your own
+ 홀수 하나를 제곱해서 차이가 1인 두 수로 나눠 보세요. 5^2 = 25 = 12 + 13 → 5, 12, 13! 7^2 = 49 = 24 + 25 → 7, 24, 25! // Square an odd number and split it into two neighbours: 5^2 = 25 = 12 + 13 → 5, 12, 13! 7^2 = 49 = 24 + 25 → 7, 24, 25!
? 두 변이 9, 12일 때 빗변을 구하세요. // The legs are 9 and 12. Find the hypotenuse.
> 9 = 3 × 3,  12 = 3 × 4 :: 3, 4, 5의 3배 // Three times 3, 4, 5
> 3 × 5 = 15
^ 81 + 144 = 225 = 15^2. 맞아요! // 81 + 144 = 225 = 15^2. Correct!
? 빗변 26, 한 변 10일 때 나머지 변을 구하세요. // The hypotenuse is 26 and a leg is 10. Find the other leg.
> 26 = 2 × 13,  10 = 2 × 5 :: 5, 12, 13의 2배 // Twice 5, 12, 13
> 2 × 12 = 24
? 벽에서 7 m 떨어진 곳에 25 m 사다리를 놓았습니다. 닿는 높이를 구하세요. // A 25 m ladder stands 7 m from a wall. How high does it reach?
@ rt; 7; ?; 25
> 사다리가 빗변 || the ladder is the hypotenuse
> 7, 24, 25 → 24 m
^ 625 − 49 = 576 = 24^2 // 625 − 49 = 576 = 24^2
? 위 사다리의 아래쪽이 8 m 더 미끄러져 벽에서 15 m가 되었습니다. 위쪽은 몇 m 내려왔을까요? // The foot of that ladder slides out 8 m more, to 15 m from the wall. How far does the top come down?
> 25 = 5 × 5,  15 = 5 × 3 :: 사다리의 길이는 그대로 25 // The ladder is still 25 long
> 새 높이 = 5 × 4 = 20 || new height = 5 × 4 = 20 :: 3, 4, 5의 5배 // Five times 3, 4, 5
> 24 - 20 = 4
> 4 m
^ 아래는 8 m 움직였는데 위는 4 m만 내려왔어요. 똑같이 움직이지 않아요! // The foot moved 8 m but the top only 4 m. They do not move equally!
! 두 변이 3, 5이면 빗변은 4이다 :: 빗변이 가장 길어야 한다. 9 + 25 = 34 // Legs 3 and 5 give hypotenuse 4 :: The hypotenuse is the longest; here its square is 34
! 5, 12, 13에 1씩 더한 6, 13, 14도 된다 :: 더하면 안 되고 곱해야 한다 // Add 1 to each: 6, 13, 14 works too :: Multiply, never add
! 6, 8, 12는 6, 8, 10과 비슷하니 직각이다 :: 36 + 64 = 100, 144가 아니다 // 6, 8, 12 is nearly 6, 8, 10, so it is right-angled :: 36 + 64 = 100, not 144
& 12, 16, □ (빗변)은? :: 20 // 12, 16, □ (hypotenuse)? :: 20
& 빗변 34, 한 변 16이면 나머지는? :: 30 // Hypotenuse 34, leg 16. Other leg? :: 30
& 9^2 = 81 = 40 + 41 로 만드는 세 수는? :: 9, 40, 41 // Which set comes from 9^2 = 81 = 40 + 41? :: 9, 40, 41
* 3-4-5, 5-12-13, 8-15-17, 7-24-25와 그 배수. // 3-4-5, 5-12-13, 8-15-17, 7-24-25 and their multiples.
# 넓이로 보기
~ a^2 은 "a의 제곱"이라고 읽지만, 한 변이 a인 정사각형의 넓이이기도 해요. 그러면 피타고라스 정리는 타일 이야기가 돼요! // a^2 is read “a squared”, and it really is the area of a square with side a. So the theorem becomes a story about tiles!
~ 작은 정사각형 두 개의 타일을 모두 뜯으면, 큰 정사각형이 빈틈없이 꽉 채워져요. // Take all the tiles from the two small squares and they fill the large one exactly.
= 세 정사각형 // Three squares
$ P + Q = R
+ 직각을 낀 두 변 위의 정사각형 넓이가 P, Q, 빗변 위의 정사각형 넓이가 R이에요. 길이를 몰라도 넓이만으로 계산할 수 있어요! // P and Q are the squares on the legs, R the one on the hypotenuse. You can work with areas alone, without knowing any length!
@ bar; 9:9; 16:16 :: 9 + 16 = 25 : 두 변 위의 넓이를 합치면 빗변 위의 넓이 // 9 + 16 = 25: the two squares together make the one on the hypotenuse
= 정사각형이 아니어도 된다 // Not only squares
+ 세 변 위에 서로 닮은 도형을 그리면 언제나 같은 관계가 성립해요. 넓이는 길이의 제곱에 비례하니까요. // Draw similar shapes on the three sides and the same rule holds, because area is proportional to length squared.
% 세 변 위에 그린 것 ; 관계 / 정사각형 ; P + Q = R / 반원 ; P + Q = R / 정삼각형 ; P + Q = R // shapes on the sides ; rule / squares ; P + Q = R / semicircles ; P + Q = R / equilateral triangles ; P + Q = R
+ 반원으로 확인해 봐요. 지름이 a인 반원의 넓이는 {1|8}πa^2 이에요. 그래서 {1|8}πa^2 + {1|8}πb^2 = {1|8}π(a^2 + b^2) = {1|8}πc^2 // Check with semicircles. With diameter a the area is {1|8}πa^2, so {1|8}πa^2 + {1|8}πb^2 = {1|8}π(a^2 + b^2) = {1|8}πc^2
= 히포크라테스의 초승달 // The moons of Hippocrates
+ 직각삼각형의 세 변에 반원을 그리되 큰 반원을 안쪽으로 접으면 초승달 두 개가 생겨요. 두 초승달의 넓이의 합은 놀랍게도 직각삼각형의 넓이와 똑같아요. 둥근 것과 곧은 것이 딱 맞는 거예요! // Draw semicircles on all three sides and fold the largest inward: two crescent moons appear. Together their area is exactly that of the triangle. Curved equals straight!
- 전체 = 작은 반원 두 개 + 직각삼각형 // Whole = two small semicircles + triangle
- 초승달 두 개 = 전체 − 큰 반원 // Two moons = whole − large semicircle
- 작은 반원 두 개 = 큰 반원이므로, 남는 것은 직각삼각형! // The small two equal the large one, so the triangle is what remains!
? 두 변 위의 정사각형 넓이가 9, 16입니다. 빗변 위의 정사각형의 넓이를 구하세요. // The squares on the legs have areas 9 and 16. Find the square on the hypotenuse.
> P + Q = R :: 9와 16은 이미 넓이이므로 다시 제곱하지 않는다 // 9 and 16 are already areas, so do not square again
> 9 + 16 = 25 :: 이미 넓이이므로 다시 제곱하지 않는다 // They are already areas, so do not square again
? 빗변 위의 정사각형이 50, 한 변 위의 정사각형이 14일 때 나머지의 넓이를 구하세요. // The square on the hypotenuse is 50 and one on a leg is 14. Find the other.
> P + 14 = 50
> P = 36
? 위 문제에서 넓이 36인 정사각형 쪽 변의 길이를 구하세요. // In that triangle, how long is the leg whose square has area 36?
> 한 변 × 한 변 = 36 || side × side = 36
> 6
? 직각을 낀 두 변이 6, 8인 직각삼각형의 세 변을 지름으로 하는 반원을 그려 만든 두 초승달의 넓이의 합을 구하세요. // A right triangle has legs 6 and 8. Find the total area of the two moons made by semicircles on its sides.
> 작은 반원 두 개 = {1|2}π × 3^2 + {1|2}π × 4^2 || two small semicircles = {1|2}π × 3^2 + {1|2}π × 4^2 :: 반지름은 3과 4 // Radii 3 and 4
> = {9|2}π + 8π = {25|2}π
> 큰 반원 = {1|2}π × 5^2 = {25|2}π || large semicircle = {1|2}π × 5^2 = {25|2}π :: 빗변이 10이므로 반지름 5 // Hypotenuse 10, radius 5
> {25|2}π + 24 - {25|2}π = 24 :: 반원끼리 지워지고 직각삼각형 {1|2} × 6 × 8 이 남는다 // The semicircles cancel, leaving the triangle {1|2} × 6 × 8
^ π가 완전히 사라졌어요! // π has vanished completely!
! 넓이가 9, 16이면 9^2 + 16^2 :: 9와 16이 이미 제곱한 값이다 // Areas 9 and 16: use 9^2 + 16^2 :: 9 and 16 are already squares
! 넓이가 25이면 변도 25이다 :: 5 × 5 = 25 이므로 변은 5이다 // Area 25 means side 25 :: 5 × 5 = 25, so the side is 5
! 아무 도형이나 그려도 된다 :: 세 도형이 서로 닮아야 한다 // Any shapes will do :: The three must be similar to each other
& 두 반원의 넓이가 5π, 7π이면 빗변 위의 반원은? :: 12π // Semicircles 5π and 7π on the legs. On the hypotenuse? :: 12π
& 빗변 위 정사각형 100, 한 변이 6이면 다른 정사각형은? :: 64 // Square on hypotenuse 100, one leg 6. The other square? :: 64
& 직각삼각형의 넓이가 30이면 초승달 두 개는? :: 30 // Triangle area 30. The two moons? :: 30
* 두 변 위의 넓이의 합 = 빗변 위의 넓이. 닮은 도형이면 다 된다. // Areas on the legs add to the area on the hypotenuse, for any similar shapes.
# 삼각형의 종류 판별
~ 세 변의 길이만 적힌 쪽지를 받았어요. 7, 24, 25. 그려 보지 않고 직각삼각형인지 알 수 있을까요? // You get a note with three lengths: 7, 24, 25. Can you tell without drawing whether it is a right triangle?
~ 문을 여닫는 것처럼 생각해 보세요. 각이 벌어지면 맞은편 변이 길어지고, 오므리면 짧아져요. // Think of opening and closing a door. Open the angle and the side across from it grows; close it and the side shrinks.
= 가장 긴 변만 보면 된다 // Only the longest side matters
+ 가장 큰 각은 가장 긴 변의 맞은편에 있어요. 그래서 가장 긴 변 c 하나만 비교하면 삼각형의 종류가 정해져요. // The largest angle faces the longest side, so comparing the longest side c settles the type.
% 비교 ; 가장 큰 각 ; 삼각형 / c^2 < a^2 + b^2 ; 90°보다 작다 ; 예각삼각형 / c^2 = a^2 + b^2 ; 90° ; 직각삼각형 / c^2 > a^2 + b^2 ; 90°보다 크다 ; 둔각삼각형 // compare ; largest angle ; triangle / c^2 < a^2 + b^2 ; below 90° ; acute / c^2 = a^2 + b^2 ; 90° ; right / c^2 > a^2 + b^2 ; above 90° ; obtuse
@ tri; ; ; ; 7; 4; 5; obt :: 4, 5, 7 : 49 > 16 + 25 이므로 둔각삼각형 // 4, 5, 7: 49 > 16 + 25, so it is obtuse
= 네 단계 // Four steps
- 삼각형이 되는지 먼저 확인해요. 가장 긴 변 < 나머지 두 변의 합 // First check that it is a triangle: longest < sum of the other two
- 가장 긴 변의 제곱을 구해요. // Square the longest side.
- 나머지 두 변의 제곱을 더해요. // Add the squares of the other two.
- 크기를 비교해요. // Compare.
= 각을 모를 때 변의 범위 // Finding a range for a side
+ "예각삼각형이 되려면 x는?" 같은 문제는 조건이 두 개예요. 삼각형이 되는 조건과 예각이 되는 조건을 모두 써야 해요. // For “what x makes it acute?” you need two conditions: being a triangle, and being acute.
? 세 변이 7, 24, 25인 삼각형의 종류를 말하세요. // What kind of triangle has sides 7, 24, 25?
> 25^2 = 625 :: 가장 긴 변 // The longest side
> 7^2 + 24^2 = 49 + 576 = 625
> 직각삼각형 || right-angled :: 같다 // They are equal
? 세 변이 4, 5, 7인 삼각형의 종류를 말하세요. // And sides 4, 5, 7?
> 7^2 = 49
> 4^2 + 5^2 = 16 + 25 = 41
> 49 > 41 → 둔각삼각형 || 49 > 41 → obtuse
? 세 변이 6, 7, 8인 삼각형의 종류를 말하세요. // And sides 6, 7, 8?
> 8^2 = 64
> 6^2 + 7^2 = 36 + 49 = 85
> 64 < 85 → 예각삼각형 || 64 < 85 → acute
? 세 변이 5, 12, x 이고 x가 가장 긴 변인 둔각삼각형이 되는 자연수 x를 모두 구하세요. // Sides are 5, 12, x with x the longest. Which natural numbers x make it obtuse?
> x < 5 + 12 = 17 :: 삼각형이 되는 조건 // To be a triangle
> x^2 > 5^2 + 12^2 = 169 :: 둔각이 되는 조건 // To be obtuse
> x > 13
> 14, 15, 16 :: 13보다 크고 17보다 작은 자연수 // Between 13 and 17
! 4^2 과 5^2 + 7^2 을 비교한다 :: 반드시 가장 긴 변의 제곱을 혼자 둔다 // Compare 4^2 with 5^2 + 7^2 :: The longest side must stand alone
! 7 < 4 + 5 이므로 예각삼각형이다 :: 그것은 삼각형이 되는 조건이다. 제곱끼리 비교한다 // 7 < 4 + 5, so it is acute :: That only shows it is a triangle; compare the squares
! 1, 2, 4는 16 > 5 이므로 둔각삼각형이다 :: 4 > 1 + 2 이므로 삼각형이 되지 않는다 // 1, 2, 4 is obtuse because 16 > 5 :: 4 > 1 + 2, so there is no triangle at all
& 3, 4, 6은? :: 36 > 25, 둔각삼각형 // 3, 4, 6? :: 36 > 25, obtuse
& 5, 5, 5는? :: 25 < 50, 예각삼각형 // 5, 5, 5? :: 25 < 50, acute
& 9, 12, 15는? :: 직각삼각형 // 9, 12, 15? :: Right-angled
* 가장 긴 변의 제곱이 크면 둔각, 같으면 직각, 작으면 예각. // Longest side squared: larger → obtuse, equal → right, smaller → acute.
# 직각삼각형의 수선의 길이
~ 직각삼각형 모양의 지붕이 있어요. 두 비탈은 3 m, 4 m, 바닥은 5 m. 지붕 꼭대기까지의 높이는 얼마일까요? 올라가서 재지 않아도 돼요. // A roof is a right triangle with slopes of 3 m and 4 m over a 5 m floor. How high is the peak? No need to climb up.
~ 같은 삼각형의 넓이를 두 번 재면 답이 나와요! // Measure the same area twice and the answer falls out!
= 넓이 두 번 재기 // The same area twice
@ gr; -0.5,5.5,-0.6,3; G0,0,5,0; G0,0,1.8,2.4; G1.8,2.4,5,0; G1.8,0,1.8,2.4; =; t1.8,1.2,h; p1.8,2.4; p1.8,0,H :: 빗변을 바닥에 놓으면 높이 h가 보인다 // Lay the hypotenuse on the floor and the height h appears
+ 직각을 낀 변 a를 밑변으로 보면 높이는 b, 넓이는 {1|2}ab 예요. // With leg a as the base, the height is b and the area {1|2}ab.
+ 빗변 c를 밑변으로 보면 높이는 h, 넓이는 {1|2}ch 예요. // With the hypotenuse c as the base, the height is h and the area {1|2}ch.
$ {1|2}ab = {1|2}ch → ab = ch → h = {ab|c}
= 푸는 순서 // Steps
- 세 변 가운데 모르는 변을 피타고라스 정리로 구해요. // Find any missing side with Pythagoras.
- 직각을 낀 두 변의 곱을 구해요. // Multiply the two legs.
- 빗변으로 나눠요. // Divide by the hypotenuse.
= 닮음으로도 확인 // Check with similarity
+ 닮음 단원에서 배운 AH^2 = BH × CH 로 구해도 같아요. 3, 4, 5 에서 조각은 1.8과 3.2, 곱은 5.76 = 2.4^2 이에요. // AH^2 = BH × CH from the similarity unit agrees: for 3, 4, 5 the pieces are 1.8 and 3.2, and their product is 5.76 = 2.4^2.
% 두 변 ; 빗변 ; 수선 h / 3, 4 ; 5 ; {12|5} = 2.4 / 6, 8 ; 10 ; {48|10} = 4.8 / 15, 20 ; 25 ; {300|25} = 12 // legs ; hypotenuse ; height h / 3, 4 ; 5 ; {12|5} = 2.4 / 6, 8 ; 10 ; {48|10} = 4.8 / 15, 20 ; 25 ; {300|25} = 12
? 두 변이 3, 4인 직각삼각형에서 빗변에 내린 수선의 길이를 구하세요. // A right triangle has legs 3 and 4. Find the height to the hypotenuse.
> c = 5 :: 9 + 16 = 25
> 3 × 4 = 5 × h
> h = {12|5} = 2.4
? 두 변이 15, 20일 때는? // And with legs 15 and 20?
> c = 25 :: 3, 4, 5의 5배 // Five times 3, 4, 5
> 15 × 20 = 25 × h
> h = {300|25} = 12
? 빗변 13, 한 변 5인 직각삼각형의 빗변에 내린 수선을 구하세요. // The hypotenuse is 13 and a leg is 5. Find the height to the hypotenuse.
> b^2 = 13^2 - 5^2 = 144 → b = 12 :: 나머지 변부터 // The other leg first
> 5 × 12 = 13 × h
> h = {60|13}
? 직선 y = −{3|4}x + 6 과 원점 사이의 거리를 구하세요. // Find the distance from the origin to the line y = −{3|4}x + 6.
@ gr; -1,9.5,-1,7; P-0.75,6; G0,0,2.88,3.84; =; p8,0,8; y6; p0,6; p2.88,3.84,H
> y절편 6, x절편 8 || y-intercept 6, x-intercept 8 :: 두 축과 직선이 직각삼각형을 만든다 // The axes and the line form a right triangle
> 빗변^2 = 6^2 + 8^2 = 100 → 10 || hypotenuse^2 = 6^2 + 8^2 = 100 → 10
> 6 × 8 = 10 × h :: 원점에서 내린 수선이 거리 h // The perpendicular from the origin is the distance h
> h = 4.8
! h = {a × b|2} :: 넓이가 아니라 길이이다. 빗변으로 나눈다 // h = {a × b|2} :: That is the area; divide by the hypotenuse instead
! 빗변을 모른 채 ab = ch 를 쓴다 :: 피타고라스 정리로 c를 먼저 구한다 // Use ab = ch without knowing c :: Find c first with Pythagoras
! 수선은 빗변을 반으로 나눈다 :: 이등변일 때만 그렇다. 3, 4, 5 에서는 1.8과 3.2 // The height halves the hypotenuse :: Only when the legs are equal; for 3, 4, 5 it gives 1.8 and 3.2
& 두 변 6, 8의 수선은? :: 4.8 // Legs 6 and 8. Height? :: 4.8
& 빗변 10, 수선 4.8이면 넓이는? :: 24 // Hypotenuse 10, height 4.8. Area? :: 24
& 두 변 8, 15의 수선은? :: {120|17} // Legs 8 and 15. Height? :: {120|17}
* 넓이를 두 번 재면 ab = ch. 빗변부터 구한다. // Measure the area twice: ab = ch. Find the hypotenuse first.`;

  W.g2u9 = `
# 합의 법칙과 곱의 법칙
~ 아이스크림 가게에 맛이 5가지, 콘이 3가지 있어요. 매일 다른 것을 먹으면 며칠 동안 먹을 수 있을까요? 8일? 15일? // An ice cream shop has 5 flavours and 3 kinds of cone. Eating a different one every day, how many days would it take? 8? 15?
~ 하나하나 세지 않고 셈하는 두 가지 비법, 더하기와 곱하기! 언제 무엇을 쓰는지가 전부예요. // There are two tricks for counting without listing: adding and multiplying. Knowing which to use is everything.
= 또는 → 더하기 // “Or” → add
+ 동시에 일어날 수 없는 두 가지 가운데 하나를 고를 때는 더해요. 버스 3대 또는 지하철 4대 중 하나를 탄다면 3 + 4 = 7가지예요. // If you pick one of two things that cannot both happen, add. Choosing one of 3 buses or 4 trains gives 3 + 4 = 7 ways.
@ bar; 3:3; 4:4 :: 겹치지 않으니 이어 붙여 7 // They never overlap, so join them: 7
= 그리고 → 곱하기 // “And” → multiply
+ 하나를 고르고 이어서 또 하나를 고를 때는 곱해요. 맛 5가지마다 콘이 3가지씩 있으니 5 × 3 = 15가지! // If you choose one thing and then another, multiply. Each of 5 flavours goes with 3 cones: 5 × 3 = 15!
@ tb; ,A,B,C/1,1A,1B,1C/2,2A,2B,2C/3,3A,3B,3C/4,4A,4B,4C/5,5A,5B,5C :: 맛 1~5와 콘 A, B, C : 5줄 × 3칸 = 15칸 // Flavours 1–5 and cones A, B, C: 5 rows × 3 columns = 15 boxes
= 구별하는 질문 하나 // One question to tell them apart
- "둘 중 하나만 하면 일이 끝나는가?" 네 → 더하기 // “Is the job done after just one of them?” Yes → add
- "둘 다 해야 일이 끝나는가?" 네 → 곱하기 // “Do I need both to finish?” Yes → multiply
% 상황 ; 계산 / 윗옷 4벌과 바지 3벌로 옷 입기 ; 4 × 3 = 12 / 국어책 4권 또는 수학책 3권에서 한 권 고르기 ; 4 + 3 = 7 / 동전 3개 던지기 ; 2 × 2 × 2 = 8 / 주사위 2개 던지기 ; 6 × 6 = 36 // situation ; count / dress in one of 4 tops and one of 3 trousers ; 4 × 3 = 12 / take one book from 4 novels or 3 maths books ; 4 + 3 = 7 / toss 3 coins ; 2 × 2 × 2 = 8 / roll 2 dice ; 6 × 6 = 36
= 겹치면 빼기 // Overlaps: subtract
+ "2의 배수 또는 3의 배수"처럼 6이 양쪽에 다 들어가면 두 번 세게 돼요. 겹친 만큼 한 번 빼 주세요. // In “a multiple of 2 or of 3”, the number 6 is in both and gets counted twice. Take the overlap away once.
? 티셔츠 4벌, 바지 3벌로 옷을 입는 방법은 몇 가지일까요? // In how many ways can you wear one of 4 T-shirts with one of 3 trousers?
> 티셔츠를 입고, 그리고 바지를 입는다 || a T-shirt and trousers :: 둘 다 해야 끝난다 // You need both
> 4 × 3 = 12
? 주사위를 던져 3 이하 또는 6이 나오는 경우는 몇 가지일까요? // How many ways can a die show 3 or less, or a 6?
> 3 이하: 1, 2, 3 → 3가지 || 3 or less: 1, 2, 3 → 3 ways
> 6 → 1가지 || 6 → 1 way
> 3 + 1 = 4 :: 동시에 일어나지 않으므로 더한다 // They cannot both happen, so add
? A에서 B로 가는 길 3개, B에서 C로 가는 길 2개, A에서 C로 바로 가는 길 1개가 있습니다. A에서 C로 가는 방법은? // There are 3 roads from A to B, 2 from B to C, and 1 direct road from A to C. How many ways from A to C?
> B를 거치면 3 × 2 = 6 || through B: 3 × 2 = 6 :: 두 길을 이어서 가야 한다 // Both parts are needed
> 바로 가면 1 || direct: 1
> 6 + 1 = 7 :: 둘 중 하나로만 가므로 더한다 // You take only one of these, so add
? 1부터 20까지의 카드에서 한 장을 뽑을 때, 2의 배수 또는 3의 배수가 나오는 경우는? // One card is drawn from 1 to 20. How many ways is it a multiple of 2 or of 3?
@ vn; 7; 3; 3; 7; 2; 3
> 2의 배수 10개, 3의 배수 6개 || 10 multiples of 2, 6 multiples of 3
> 6, 12, 18 → 3개가 겹친다 || 6, 12, 18 → 3 are in both
> 10 + 6 - 3 = 13 :: 두 번 센 것을 한 번 뺀다 // Take away what was counted twice
! 윗옷 4벌, 바지 3벌이면 4 + 3 = 7 :: 둘 다 입어야 하므로 곱한다. 12 // 4 tops and 3 trousers: 4 + 3 = 7 :: You wear both, so multiply: 12
! "또는"이면 무조건 더하기만 한다 :: 겹치는 것이 있으면 뺀다 // With “or”, just add :: Subtract any overlap
! 동전 3개를 던지면 2 × 3 = 6가지 :: 2 × 2 × 2 = 8가지 // 3 coins give 2 × 3 = 6 outcomes :: 2 × 2 × 2 = 8
& 메뉴 6가지, 음료 4가지에서 하나씩? :: 24가지 // One of 6 dishes and one of 4 drinks? :: 24
& 빨간 공 5개 또는 파란 공 2개 중 하나? :: 7가지 // One ball from 5 red or 2 blue? :: 7
& 주사위 1개와 동전 1개를 던지면? :: 12가지 // Roll one die and toss one coin? :: 12
* 하나만 하면 끝 → 더하기. 둘 다 해야 끝 → 곱하기. // Done after one → add. Need both → multiply.
# 줄 세우기
~ 네 친구가 사진을 찍으려고 한 줄로 서요. 모든 순서로 한 장씩 찍는다면 몇 장이나 찍어야 할까요? 24장! 열 명이면? 무려 3628800장이에요! // Four friends line up for a photo. To take every possible order, how many shots? 24! For ten friends? 3,628,800!
~ 사람이 조금만 늘어도 폭발하듯 커지는 수, 규칙은 아주 간단해요. // The number explodes, yet the rule is simple.
= 의자를 하나씩 채우기 // Fill one chair at a time
@ ce; 4,3,2,1 :: 첫 자리 4명, 다음은 남은 3명, 2명, 1명 // First chair 4 choices, then 3, 2, 1 left
$ 4 × 3 × 2 × 1 = 24
+ 한 명이 앉으면 고를 수 있는 사람이 한 명씩 줄어들어요. n명이면 n × (n − 1) × … × 2 × 1 이에요. // Each person seated leaves one fewer to choose from. For n people it is n × (n − 1) × … × 2 × 1.
+ 몇 명만 뽑아 세우면 의자의 수만큼만 곱하고 멈춰요. 5명 중 3명이면 5 × 4 × 3 = 60. // If only some are lined up, multiply only as many numbers as there are chairs: 3 out of 5 gives 5 × 4 × 3 = 60.
= 자리가 정해진 사람 // Someone with a fixed place
+ "A가 맨 앞에 선다"면 A는 이미 정해졌으니 나머지만 세워요. 4명이면 3 × 2 × 1 = 6가지. // If “A stands first”, A is settled; arrange the rest. With 4 people that is 3 × 2 × 1 = 6.
= 이웃하게 세우기 // Standing next to each other
- 이웃해야 하는 사람들을 끈으로 묶어 한 명처럼 생각해요. // Tie the neighbours together and treat them as one person.
- 묶음을 포함해 한 줄로 세워요. // Line up everyone, counting the bundle as one.
- 묶음 안에서 자리를 바꾸는 방법을 곱해요. // Multiply by the orders inside the bundle.
@ bar; 2:A B; 1:C; 1:D :: A와 B를 묶으면 세 덩어리 // Tie A and B: three items to arrange
= 자연수 만들기 // Making numbers
+ 숫자 카드로 자연수를 만들 때는 맨 앞자리에 0이 올 수 없어요. 조건이 까다로운 자리부터 채우는 것이 요령이에요. // When making numbers from digit cards, 0 cannot come first. Fill the fussiest place first.
? 4명을 한 줄로 세우는 방법은 몇 가지일까요? // In how many ways can 4 people line up?
@ ce; 4,3,2,1
> 자리마다 고를 수 있는 사람: 4명, 3명, 2명, 1명 || choices for each place: 4, 3, 2, 1 :: 앞에 선 사람은 다시 설 수 없다 // Nobody can stand twice
> 4 × 3 × 2 × 1 = 24
? 5명 중 3명을 뽑아 한 줄로 세우는 방법은? // In how many ways can 3 out of 5 people line up?
@ ce; 5,4,3
> 첫째 5명, 둘째 4명, 셋째 3명 || first 5, second 4, third 3 :: 한 명씩 줄어든다 // One fewer each time
> 5 × 4 × 3 = 60 :: 의자가 세 개이므로 세 수만 곱한다 // Three chairs, three numbers
? 부모와 아이 2명이 한 줄로 설 때 부모가 이웃하는 방법은? // Two parents and two children stand in a row with the parents together. How many ways?
> 부모를 한 묶음으로 → 3덩어리 || tie the parents → 3 items
> 3 × 2 × 1 = 6 :: 세 덩어리를 세운다 // Arrange the three items
> 2 × 1 = 2 :: 묶음 안에서 엄마 아빠의 순서 // Orders inside the bundle
> 6 × 2 = 12
? 0, 1, 2, 3, 4 의 카드 5장 중 3장을 뽑아 만들 수 있는 세 자리 짝수는 몇 개일까요? // From cards 0, 1, 2, 3, 4, how many three-digit even numbers can be made with 3 cards?
> 일의 자리는 0, 2, 4 || the units digit is 0, 2 or 4
> 0일 때: 4 × 3 = 12 || with 0: 4 × 3 = 12 :: 백의 자리 1, 2, 3, 4 // Hundreds: 1, 2, 3, 4
> 2일 때: 3 × 3 = 9 || with 2: 3 × 3 = 9 :: 백의 자리는 0과 2를 뺀 3가지, 십의 자리는 남은 3가지 // Hundreds: not 0 or 2, so 3; tens: 3 left
> 4일 때: 3 × 3 = 9 || with 4: 3 × 3 = 9
> 12 + 9 + 9 = 30
^ 0이 두 가지 자리(맨 앞, 일의 자리)에서 특별해서 나누어 세었어요. // We split the cases because 0 is special in two places.
! 4명을 세우는 방법은 4 × 4 = 16 :: 한 명씩 줄어든다. 4 × 3 × 2 × 1 = 24 // Lining up 4: 4 × 4 = 16 :: One fewer each time: 4 × 3 × 2 × 1 = 24
! 묶음 안의 순서를 곱하지 않는다 :: AB와 BA는 다르므로 2를 곱한다 // Forget the order inside the bundle :: AB and BA differ, so multiply by 2
! 맨 앞자리에도 0을 넣는다 :: 012는 세 자리 수가 아니다 // Put 0 in the first place :: 012 is not a three-digit number
& 3명을 한 줄로? :: 6가지 // 3 people in a row? :: 6
& 6명 중 2명을 한 줄로? :: 30가지 // 2 out of 6 in a row? :: 30
& A, B, C, D에서 A가 맨 뒤이면? :: 6가지 // A, B, C, D with A last? :: 6
* 자리마다 하나씩 줄여 곱한다. 이웃하면 묶고, 묶음 안도 곱한다. // Multiply, one fewer each time. Neighbours: tie them, then multiply by the orders inside.
# 대표 뽑기
~ 반장과 부반장을 뽑을 때는 "민지 반장, 준호 부반장"과 "준호 반장, 민지 부반장"이 달라요. 그런데 청소 당번 2명을 뽑을 때는? 순서가 바뀌어도 똑같은 두 사람이죠! // Choosing a president and a vice-president, “Mina first, Juno second” differs from the reverse. But for two cleaners? The same two people either way!
~ 순서가 의미 있는가? 이 질문 하나가 답을 2배로 바꿔요. // Does the order matter? That one question changes the answer by a factor of 2.
= 자격이 다르면 줄 세우기 // Different jobs: like lining up
$ n × (n − 1)
+ 6명 중 회장과 부회장이면 회장 6명, 부회장은 남은 5명, 6 × 5 = 30가지예요. // President and vice-president from 6: 6 choices, then 5, so 6 × 5 = 30.
= 자격이 같으면 나누기 // Same job: divide
$ {n × (n − 1)|2}
@ tb; ,A,B,C,D/A,,1,2,3/B,,,4,5/C,,,,6/D,,,, :: 4명 중 2명 : 표의 절반만 센다 → 6가지 // 2 out of 4: count only half the table → 6
+ (A, B)와 (B, A)가 같은 뽑기이므로 두 번씩 센 것을 2로 나눠요. // (A, B) and (B, A) are the same choice, so halve the count.
+ 대표 3명이면? 세 명이 줄 서는 방법 3 × 2 × 1 = 6 번씩 겹치니까 {n × (n − 1) × (n − 2)|6} 이에요. // For 3 representatives, each trio is counted 3 × 2 × 1 = 6 times, so {n × (n − 1) × (n − 2)|6}.
= 변장한 대표 뽑기 // Choosing in disguise
% 문제 ; 사실은 / 모두 한 번씩 악수 ; 두 명 뽑기 / 모두 한 번씩 경기 ; 두 팀 뽑기 / 원 위의 점으로 선분 만들기 ; 두 점 뽑기 / 원 위의 점으로 삼각형 만들기 ; 세 점 뽑기 // problem ; really is / everyone shakes hands once ; choosing 2 people / every team plays every other ; choosing 2 teams / segments from points on a circle ; choosing 2 points / triangles from points on a circle ; choosing 3 points
? 6명 중 회장과 부회장을 뽑는 방법은 몇 가지일까요? // In how many ways can a president and vice-president be chosen from 6?
> 회장 6명, 부회장은 남은 5명 || president 6 choices, vice-president 5 left :: 한 사람이 둘 다 할 수 없다 // One person cannot be both
> 6 × 5 = 30 :: 자격이 다르므로 순서가 있다 // The jobs differ, so order matters
? 6명 중 대표 2명을 뽑는 방법은? // In how many ways can 2 representatives be chosen from 6?
> 6 × 5 = 30 :: 먼저 순서가 있다고 센다 // First count with order
> 30 ÷ 2 = 15 :: 자격이 같으므로 두 번씩 센 것을 나눈다 // Same job: each pair was counted twice
? 8개 팀이 서로 한 번씩 모두 경기하면 몇 경기일까요? // 8 teams each play every other team once. How many games?
> 한 경기 = 두 팀 뽑기 || one game = choosing two teams
> {8 × 7|2} = 28
? 남학생 4명, 여학생 3명 중에서 남학생 대표 2명과 여학생 대표 1명을 뽑는 방법은? // From 4 boys and 3 girls, choose 2 boys and 1 girl as representatives. How many ways?
> {4 × 3|2} = 6 :: 남학생 2명은 자격이 같다 // The two boys have the same job
> 3 :: 여학생 1명 // One girl
> 6 × 3 = 18 :: 둘 다 뽑아야 하므로 곱한다 // Both are needed, so multiply
! 대표 2명도 6 × 5 = 30 :: 자격이 같으면 2로 나눈다. 15 // 2 representatives from 6: 30 :: Same job, so halve it: 15
! 회장과 부회장도 2로 나눈다 :: 자격이 다르므로 나누지 않는다 // Halve for president and vice-president :: Different jobs: do not halve
! 대표 3명이면 3으로 나눈다 :: 3 × 2 × 1 = 6 으로 나눈다 // For 3 representatives divide by 3 :: Divide by 3 × 2 × 1 = 6
& 10명이 모두 악수하면? :: 45번 // Handshakes among 10 people? :: 45
& 5명 중 대표 3명은? :: 10가지 (안 뽑힐 2명을 고르는 것과 같다) // 3 representatives from 5? :: 10, the same as choosing the 2 left out
& 원 위의 점 6개로 만드는 삼각형은? :: 20개 // Triangles from 6 points on a circle? :: 20
* 자격이 다르면 n(n − 1), 같으면 2로 나눈다. // Different jobs: n(n − 1). Same job: halve it.
# 확률의 성질
~ 일기예보의 "비 올 확률 30%"는 "안 올 확률 70%"와 똑같은 말이에요. 확률은 언제나 합쳐서 1(100%)이 되는 짝을 데리고 다녀요. // “30% chance of rain” says the same as “70% chance of no rain”. Every probability has a partner, and together they make 1 (100%).
~ 이 짝을 이용하면 어려운 문제가 한 줄로 풀려요! // Use the partner and hard problems shrink to one line!
= 확률의 뜻 // What probability is
$ p = {그 일이 일어나는 경우의 수|모든 경우의 수} // p = {number of favourable outcomes|number of all outcomes}
+ 단, 모든 경우가 똑같은 정도로 일어날 때만 이렇게 셀 수 있어요. "복권은 되거나 안 되거나니까 {1|2}"은 틀린 말이에요! // This works only if all outcomes are equally likely. “A lottery either wins or not, so {1|2}” is wrong!
= 0과 1 사이 // Between 0 and 1
@ nl; 0; 1; 1; c0; c1; c0.5; t0.5:반반//even :: 0은 절대 불가능, 1은 반드시. 이 밖으로는 나갈 수 없다 // 0 is impossible, 1 is certain, and nothing lies outside
% 사건 ; 확률 / 주사위에서 7이 나온다 ; 0 / 주사위에서 짝수가 나온다 ; {1|2} / 주사위에서 6 이하가 나온다 ; 1 // event ; probability / a die shows 7 ; 0 / a die shows an even number ; {1|2} / a die shows 6 or less ; 1
= 일어나지 않을 확률 // Not happening
$ (A가 일어나지 않을 확률) = 1 − (A의 확률) // P(not A) = 1 − P(A)
@ bar; 3:0.3; 7:0.7 :: 비 올 확률과 오지 않을 확률을 합치면 1 // Rain and no rain together make 1
= "적어도"가 보이면 뒤집기 // See “at least”? Flip it
- "적어도 하나"의 반대는 "하나도 없다"예요. // The opposite of “at least one” is “none”.
- "하나도 없을" 확률을 구해요. 보통 훨씬 쉬워요. // Find the probability of “none”. It is usually far easier.
- 1에서 빼요. // Subtract from 1.
? 비가 올 확률이 0.3일 때 오지 않을 확률을 구하세요. // The probability of rain is 0.3. Find the probability of no rain.
> 온다 + 오지 않는다 = 1 || rain + no rain = 1 :: 반드시 둘 중 하나가 일어난다 // Exactly one of them must happen
> 1 - 0.3 = 0.7
? 주사위 한 개를 던져 7이 나올 확률을 구하세요. // One die is rolled. Find the probability of a 7.
> 7이 나오는 경우 0가지 || 0 ways to get a 7
> {0|6} = 0 :: 절대 일어나지 않는다 // It can never happen
? 동전 3개를 던져 적어도 하나가 앞면일 확률을 구하세요. // Three coins are tossed. Find the probability of at least one head.
> 모든 경우 = 2 × 2 × 2 = 8 || all outcomes = 2 × 2 × 2 = 8
> 하나도 앞면이 아닐 확률 = {1|8} || no heads: {1|8} :: 뒤, 뒤, 뒤 한 가지 // Only tails, tails, tails
> 1 - {1|8} = {7|8}
? 주사위 두 개를 던져 나온 눈의 수의 곱이 짝수일 확률을 구하세요. // Two dice are rolled. Find the probability that the product is even.
> 곱이 짝수 = 적어도 하나가 짝수 || even product = at least one even number
> 둘 다 홀수일 확률 = {3 × 3|6 × 6} = {1|4} || both odd: {3 × 3|6 × 6} = {1|4} :: 반대의 경우 // The opposite case
> 1 - {1|4} = {3|4}
^ 직접 세어도 36 − 9 = 27, {27|36} = {3|4} // Counting directly: 36 − 9 = 27, and {27|36} = {3|4}
! 확률이 {7|6} 이 나왔다 :: 1보다 클 수 없으므로 어딘가 잘못 셌다 // I got a probability of {7|6} :: It can never exceed 1, so something was miscounted
! "적어도 하나가 앞면"의 반대는 "모두 앞면"이다 :: 반대는 "하나도 앞면이 아니다"이다 // The opposite of “at least one head” is “all heads” :: It is “no heads”
! 동전 두 개를 던지면 앞면의 개수가 0, 1, 2이므로 각각 {1|3} :: 1개인 경우가 두 배 많다. {1|4}, {1|2}, {1|4} // Two coins give 0, 1 or 2 heads, so {1|3} each :: One head is twice as likely: {1|4}, {1|2}, {1|4}
& 당첨될 확률이 {1|50} 이면 안 될 확률은? :: {49|50} // Winning has probability {1|50}. Losing? :: {49|50}
& 1부터 10까지에서 소수를 뽑을 확률은? :: {4|10} = {2|5} // Drawing a prime from 1 to 10? :: {4|10} = {2|5}
& 동전 2개에서 적어도 하나가 뒷면일 확률은? :: {3|4} // At least one tail with 2 coins? :: {3|4}
* 확률은 0부터 1까지. "적어도 하나" = 1 − "하나도 없음". // From 0 to 1. “At least one” = 1 − “none”.
# 연속하여 뽑기
~ 주머니에 빨간 사탕 3개와 파란 사탕 2개가 있어요. 하나 꺼내 먹고 또 하나 꺼내면, 두 번째에는 주머니 사정이 달라져 있어요! // A bag holds 3 red and 2 blue sweets. Eat one and take another: the bag is no longer the same!
~ 다시 넣었나, 안 넣었나? 이 한마디가 두 번째 확률을 바꿔요. // Did you put it back or not? That little detail changes the second probability.
= 잇달아 일어나면 곱하기 // One after the other: multiply
$ (둘 다 일어날 확률) = (첫째 확률) × (그 상태에서 둘째 확률) // P(both) = P(first) × P(second, as things then stand)
+ 확률 {3|5} 인 일이 일어난 뒤, 그중 다시 {2|4} 만큼만 일어나는 거예요. "~의 얼마"는 곱셈이죠. // Out of {3|5} of the time, only {2|4} go on to the second. “A part of a part” is multiplication.
= 넣기와 안 넣기 // Put back or keep
@ tr; {3|5}; {2|5}; {2|4}; {2|4}; {3|4}; {1|4} :: 다시 넣지 않을 때 : 위로 가면 빨강, 아래로 가면 파랑 // Not put back: up is red, down is blue
% 두 번 뽑기 ; 첫째 빨강 ; 둘째도 빨강 ; 둘 다 빨강 / 다시 넣는다 ; {3|5} ; {3|5} ; {9|25} / 다시 넣지 않는다 ; {3|5} ; {2|4} ; {3|10} // drawing twice ; first red ; second red ; both red / put back ; {3|5} ; {3|5} ; {9|25} / not put back ; {3|5} ; {2|4} ; {3|10}
+ 넣지 않으면 전체가 5개에서 4개로 줄고, 빨강을 꺼냈으니 빨강도 3개에서 2개로 줄어요. 둘 다 바꾸는 것을 잊지 마세요. // Without replacing, the total drops from 5 to 4, and if a red came out, reds drop from 3 to 2. Change both numbers.
= 길이 여러 개면 더하기 // Several paths: add
- 원하는 결과가 되는 길을 모두 찾아요. (빨파, 파빨) // Find every path to the result you want. (RB, BR)
- 길마다 확률을 곱해요. // Multiply along each path.
- 길끼리는 더해요. // Add the paths.
= 먼저 뽑는 게 유리할까? // Is it better to draw first?
+ 제비뽑기에서 먼저 뽑으나 나중에 뽑으나 당첨될 확률은 똑같아요! 아래 셋째 예제에서 직접 확인해 보세요. // In a draw, going first or later gives exactly the same chance! See the third example below.
? 빨강 3개, 파랑 2개에서 넣지 않고 2개를 꺼낼 때 모두 빨강일 확률을 구하세요. // From 3 red and 2 blue, two are drawn without putting back. Find the probability that both are red.
> 첫째: {3|5} || first: {3|5}
> 둘째: {2|4} || second: {2|4} :: 전체도 빨강도 하나씩 줄었다 // One fewer in all and one fewer red
> {3|5} × {2|4} = {6|20} = {3|10}
? 위에서 꺼낸 공을 다시 넣는다면? // What if the first is put back?
> 둘째도 {3|5} || second: still {3|5} :: 처음과 똑같은 상태 // The bag is as it was
> {3|5} × {3|5} = {9|25}
? 제비 10개 중 당첨이 2개입니다. A가 먼저, B가 나중에 뽑을 때(넣지 않음) B가 당첨될 확률을 구하세요. // 2 of 10 tickets win. A draws first, then B, without putting back. Find the probability that B wins.
> A 당첨, B 당첨: {2|10} × {1|9} = {2|90} || A wins, B wins: {2|10} × {1|9} = {2|90}
> A 꽝, B 당첨: {8|10} × {2|9} = {16|90} || A loses, B wins: {8|10} × {2|9} = {16|90}
> {2|90} + {16|90} = {18|90} = {1|5} :: 두 길을 더한다 // Add the two paths
^ A가 당첨될 확률도 {2|10} = {1|5}. 순서는 상관없어요! // A’s chance is {2|10} = {1|5} too. Order does not matter!
? A와 B가 과녁을 맞힐 확률이 각각 {2|3}, {3|4} 입니다. 두 사람이 한 번씩 쏠 때 적어도 한 명이 맞힐 확률은? // A and B hit a target with probabilities {2|3} and {3|4}. Each shoots once. Find the probability that at least one hits.
> A가 못 맞힘: {1|3},  B가 못 맞힘: {1|4} || A misses: {1|3},  B misses: {1|4}
> 둘 다 못 맞힘: {1|3} × {1|4} = {1|12} || both miss: {1|3} × {1|4} = {1|12}
> 1 - {1|12} = {11|12} :: "적어도"는 1에서 뺀다 // “At least”: subtract from 1
! 넣지 않는데 둘째도 {3|5} 로 계산한다 :: 전체와 그 색을 모두 줄인다 // Not put back, yet using {3|5} again :: Reduce both the total and that colour
! 첫째가 파랑인데 둘째 빨강을 {2|4} 로 한다 :: 빨강은 줄지 않았으므로 {3|4} // First blue, then red as {2|4} :: No red was removed, so {3|4}
! 잇달아 일어나는 확률을 더한다 :: 잇달아는 곱하고, 다른 길끼리 더한다 // Add the probabilities along a path :: Multiply along a path, add between paths
& 동전을 두 번 던져 모두 앞면일 확률은? :: {1|4} // Two heads in two tosses? :: {1|4}
& 빨강 3, 파랑 2에서 넣지 않고 두 개, 색이 다를 확률은? :: {3|5} × {2|4} + {2|5} × {3|4} = {3|5} // 3 red, 2 blue, two drawn without replacing: different colours? :: {3|5} × {2|4} + {2|5} × {3|4} = {3|5}
& 비 올 확률이 이틀 모두 0.5이면 이틀 다 올 확률은? (서로 영향이 없을 때) :: 0.25 // Rain with probability 0.5 on each of two independent days. Both? :: 0.25
* 길을 따라 곱하고, 길끼리 더한다. 넣지 않으면 두 수를 모두 줄인다. // Multiply along a path, add between paths. Not put back: reduce both numbers.`;
})(typeof window !== 'undefined' ? window : globalThis);
