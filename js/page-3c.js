/* 중3 핵심 정리 페이지 (5~7단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.g3u5 = `
# 삼각비의 뜻
~ 에베레스트산의 높이는 줄자로 잰 게 아니에요. 멀리서 각도를 재고 계산했지요. 그 비밀 도구가 바로 삼각비! // Nobody measured Everest with a tape. They measured angles from far away and calculated. The secret tool is trigonometry!
~ 각 하나만 정해지면 삼각형이 크든 작든 변의 비가 똑같다. 이것이 전부예요. // Fix one angle and the ratios of the sides are the same for triangles of any size. That is the whole idea.
= 세 가지 비 // Three ratios
@ rt; 4; 3; 5; A :: 기준각 A의 맞은편이 높이 3, 옆이 밑변 4, 직각의 맞은편이 빗변 5 // Opposite A is the height 3, beside it the base 4, facing the right angle the hypotenuse 5
$ sin A = {높이|빗변},  cos A = {밑변|빗변},  tan A = {높이|밑변} // sin A = {opposite|hypotenuse},  cos A = {adjacent|hypotenuse},  tan A = {opposite|adjacent}
% 이름 ; 나누는 것 ; 위 그림 / sin A ; 높이 ÷ 빗변 ; {3|5} / cos A ; 밑변 ÷ 빗변 ; {4|5} / tan A ; 높이 ÷ 밑변 ; {3|4} // name ; divide ; in the picture / sin A ; opposite ÷ hypotenuse ; {3|5} / cos A ; adjacent ÷ hypotenuse ; {4|5} / tan A ; opposite ÷ adjacent ; {3|4}
= 기준각이 바뀌면 // Change the angle
+ 꼭대기에 있는 각 B에서 보면 맞은편은 4, 옆은 3이에요. 그래서 sin B = {4|5}, cos B = {3|5}. A의 sin이 B의 cos이 돼요! // Seen from the top angle B, the opposite side is 4 and the adjacent one 3. So sin B = {4|5} and cos B = {3|5}: the sine of A is the cosine of B!
- 기준각에 동그라미를 쳐요. // Circle the angle you are using.
- 직각의 맞은편에 "빗변", 기준각의 맞은편에 "높이", 남은 변에 "밑변"이라고 써요. // Label the hypotenuse, then the opposite side, then the adjacent one.
- 필요한 두 변을 나눠요. // Divide the two sides you need.
= 하나를 알면 모두 // One gives them all
$ sin^2 A + cos^2 A = 1
+ 삼각비 하나를 알면 그 비로 직각삼각형을 그리고, 피타고라스 정리로 남은 변을 구하면 돼요. // Given one ratio, draw a triangle with those sides and use Pythagoras for the third.
? 빗변 5, 높이 3, 밑변 4일 때 sin A는? // The hypotenuse is 5, the opposite side 3 and the adjacent 4. Find sin A.
> sin A = {높이|빗변} || sin A = {opposite|hypotenuse}
> {3|5}
? 빗변 13, 높이 5일 때 cos A, tan A는? // The hypotenuse is 13 and the opposite side 5. Find cos A and tan A.
@ rt; ; 5; 13; A
> 밑변^2 = 13^2 - 5^2 = 144 → 12 || base^2 = 13^2 - 5^2 = 144 → 12
> cos A = {12|13},  tan A = {5|12}
? tan A = {3|4} 일 때 sin A는? // If tan A = {3|4}, find sin A.
> 높이 3, 밑변 4로 그린다 || draw opposite 3, adjacent 4
> 빗변 = 5 || hypotenuse = 5 :: 9 + 16 = 25
> sin A = {3|5}
? 직선 y = {4|3}x + 4 가 x축과 이루는 예각을 A라 할 때 sin A의 값은? // The line y = {4|3}x + 4 makes an acute angle A with the x-axis. Find sin A.
> x절편 -3, y절편 4 || x-intercept -3, y-intercept 4 :: 두 축과 직선이 직각삼각형을 만든다 // The axes and the line form a right triangle
> 밑변 3, 높이 4 → 빗변 5 || base 3, height 4 → hypotenuse 5
> sin A = {4|5}
^ tan A = {4|3} 은 바로 직선의 기울기예요! // And tan A = {4|3} is the slope of the line!
! sin A = {밑변|빗변} :: 기준각의 맞은편인 높이를 쓴다 // sin A = {adjacent|hypotenuse} :: Use the side opposite the angle
! 삼각형이 두 배로 커지면 sin도 두 배 :: 위아래가 같이 커져 비는 그대로 // Double the triangle and sin doubles :: Top and bottom grow together, so it is unchanged
! tan A = {3|4} 이면 높이는 꼭 3이다 :: 비가 3 : 4 라는 뜻이다. 6과 8일 수도 있다 // tan A = {3|4} means the height is 3 :: It means a ratio 3 : 4, perhaps 6 and 8
& 세 변이 6, 8, 10이고 6이 A의 맞은편이면 sin A는? :: {3|5} // Sides 6, 8, 10 with 6 opposite A. sin A? :: {3|5}
& cos A = {5|13}이면 sin A는? :: {12|13} // cos A = {5|13}. sin A? :: {12|13}
& ∠C = 90°일 때 sin A와 같은 것은? :: cos B // With ∠C = 90°, sin A equals? :: cos B
* 맞은편 ÷ 빗변, 옆 ÷ 빗변, 맞은편 ÷ 옆. 기준각부터 정한다. // Opposite over hypotenuse, adjacent over hypotenuse, opposite over adjacent. Pick the angle first.
# 특수각을 외우는 법
~ 색종이로 정사각형을 대각선으로 접어 보세요. 45° 삼각형! 정삼각형을 반으로 접으면? 30°와 60°! 외울 것은 이 두 장뿐이에요. // Fold a square along its diagonal: a 45° triangle! Fold an equilateral triangle in half: 30° and 60°! Those two folds are all you need.
~ 까먹어도 괜찮아요. 10초면 다시 그려서 알아낼 수 있으니까요. // Forgot? Never mind. Redraw them in ten seconds.
= 두 삼각형 // Two triangles
@ rt; 1; 1; √(2); 45°
@ rt; √(3); 1; 2; 30° :: 정사각형의 절반과 정삼각형의 절반 // Half a square and half an equilateral triangle
% 각 ; sin ; cos ; tan / 30° ; {1|2} ; {√(3)|2} ; {√(3)|3} / 45° ; {√(2)|2} ; {√(2)|2} ; 1 / 60° ; {√(3)|2} ; {1|2} ; √(3) // angle ; sin ; cos ; tan / 30° ; {1|2} ; {√(3)|2} ; {√(3)|3} / 45° ; {√(2)|2} ; {√(2)|2} ; 1 / 60° ; {√(3)|2} ; {1|2} ; √(3)
= 1, 2, 3 외우기 // The 1, 2, 3 trick
$ sin 30°, sin 45°, sin 60° = {√(1)|2}, {√(2)|2}, {√(3)|2}
+ sin은 √ 안이 1, 2, 3으로 커지고 cos은 3, 2, 1로 작아져요. tan은 sin ÷ cos으로 만들면 돼요. // Under the root sin goes 1, 2, 3 and cos goes 3, 2, 1. Make tan as sin ÷ cos.
= 변의 길이 구하기 // Finding sides
- 30° 삼각형은 짧은 변 : 긴 변 : 빗변 = 1 : √(3) : 2 // The 30° triangle has short : long : hypotenuse = 1 : √(3) : 2
- 45° 삼각형은 1 : 1 : √(2) // The 45° triangle has 1 : 1 : √(2)
- 아는 변이 몇 배인지 보고 나머지에도 같은 수를 곱해요. // See the scale from the known side and apply it to the others.
? sin 30° + cos 60° 는? // sin 30° + cos 60°?
> {1|2} + {1|2} :: 둘 다 같은 삼각형의 같은 비 // The same ratio in the same triangle
> 1
? tan 45° − sin^2 60° 는? // tan 45° − sin^2 60°?
> sin^2 60° = ({√(3)|2})^2 = {3|4} :: sin^2 60° 는 (sin 60°)^2 // sin^2 60° means (sin 60°)^2
> 1 - {3|4} = {1|4}
? 빗변이 10이고 한 각이 30°인 직각삼각형의 높이(30°의 맞은편)는? // A right triangle has hypotenuse 10 and an angle of 30°. Find the side opposite 30°.
> 10 × sin 30° :: 1 : √(3) : 2 의 5배 // 5 times 1 : √(3) : 2
> 10 × {1|2} = 5
? sin (2x − 10°) = {1|2} 를 만족하는 예각 x는? (2x − 10°도 예각) // Find the acute x with sin (2x − 10°) = {1|2}, where 2x − 10° is acute too.
> sin 30° = {1|2} → 2x - 10° = 30° :: 예각 중 sin이 {1|2}인 것은 30°뿐 // Only 30° among acute angles
> 2x = 40°
> x = 20°
! sin 30° + sin 30° = sin 60° :: {1|2} + {1|2} = 1 이고 sin 60° = {√(3)|2} // sin 30° + sin 30° = sin 60° :: That is 1, while sin 60° = {√(3)|2}
! sin 60° = {1|2} :: 큰 각의 맞은편이 더 길다. {√(3)|2} // sin 60° = {1|2} :: The larger angle faces the longer side: {√(3)|2}
! sin^2 60° = sin 3600° :: 값을 제곱한 것이다 // sin^2 60° = sin 3600° :: It is the value squared
& cos 45° × sin 45°는? :: {1|2} // cos 45° × sin 45°? :: {1|2}
& tan 60° × tan 30°는? :: 1 // tan 60° × tan 30°? :: 1
& 한 변이 6인 정삼각형의 높이는? :: 3√(3) // Height of an equilateral triangle of side 6? :: 3√(3)
* 정사각형의 절반 1 : 1 : √(2), 정삼각형의 절반 1 : √(3) : 2. // Half a square 1 : 1 : √(2); half an equilateral triangle 1 : √(3) : 2.
# 0°와 90°
~ 놀이터 미끄럼틀을 바닥에 완전히 눕히면 높이는 0, 수직으로 세우면 밑변이 0이에요. 삼각형이 사라지는 순간의 값이 0°와 90°의 삼각비! // Lay a slide flat and its height is 0; stand it upright and its base is 0. Those vanishing moments give the ratios at 0° and 90°.
~ 빗변의 길이를 1로 맞추면 나눗셈도 사라져서 그림만 보고 읽을 수 있어요. // Fix the hypotenuse at 1 and even the division disappears: just read the picture.
= 반지름이 1인 사분원 // A quarter circle of radius 1
@ gr; -0.25,1.6,-0.15,1.2; O0,0,1,1; G0,0,0.8,0.6; G0.8,0,0.8,0.6; G0,0,0.8,0; p0.8,0.6,(cos A, sin A) :: 빗변이 1이면 높이가 곧 sin A, 밑변이 곧 cos A // With hypotenuse 1, the height is sin A and the base is cos A
+ 각 A가 점점 작아져 0°가 되면 높이는 0, 밑변은 1. 점점 커져 90°가 되면 높이는 1, 밑변은 0이에요. // As A shrinks to 0° the height becomes 0 and the base 1. As it grows to 90° the height becomes 1 and the base 0.
% 각 ; sin ; cos ; tan / 0° ; 0 ; 1 ; 0 / 90° ; 1 ; 0 ; 없다 // angle ; sin ; cos ; tan / 0° ; 0 ; 1 ; 0 / 90° ; 1 ; 0 ; none
= tan 90°가 없는 까닭 // Why there is no tan 90°
$ tan 90° = {1|0} ? → 0으로 나눌 수 없다 // tan 90° = {1|0} ? → you cannot divide by 0
+ 89°이면 tan은 약 57, 89.9°이면 약 573, 89.99°이면 약 5730! 끝없이 커져서 어떤 수로도 정할 수 없어요. // At 89° tan is about 57, at 89.9° about 573, at 89.99° about 5730! It grows without end, so no number fits.
= 크기 비교 // Comparing sizes
- 0°에서 90°까지 sin은 0에서 1로 커져요. // From 0° to 90° sin grows from 0 to 1.
- cos은 1에서 0으로 작아져요. // cos shrinks from 1 to 0.
- tan은 0에서 끝없이 커져요. // tan grows from 0 without limit.
- 45°에서 sin과 cos이 같고 tan은 1이에요. // At 45° sin equals cos and tan is 1.
? sin 90° + cos 0° 는? // sin 90° + cos 0°?
> sin 90° = 1,  cos 0° = 1
> 1 + 1 = 2
? cos 90° × tan 45° 는? // cos 90° × tan 45°?
> cos 90° = 0,  tan 45° = 1
> 0 × 1 = 0
? 0°에서 90°까지 커질 때 sin, cos, tan은 어떻게 변할까요? // How do sin, cos and tan change from 0° to 90°?
> 높이가 커진다 → sin은 0에서 1로 || the height grows → sin goes from 0 to 1
> 밑변이 줄어든다 → cos은 1에서 0으로 || the base shrinks → cos goes from 1 to 0
> tan은 0에서 끝없이 커진다 || tan grows from 0 without end
? 45° < A < 90° 일 때 sin A, cos A, tan A를 작은 것부터 쓰세요. // For 45° < A < 90°, order sin A, cos A, tan A from the smallest.
> 45°에서 sin = cos, 그 뒤로 sin은 커지고 cos은 작아진다 || equal at 45°, then sin grows and cos shrinks → cos A < sin A
> sin A < 1,  tan A > 1 :: 45°를 넘으면 tan은 1보다 크다 // Beyond 45° tan is greater than 1
> cos A < sin A < tan A
! sin 0° = 1, cos 0° = 0 :: 눕히면 높이가 0. sin 0° = 0, cos 0° = 1 // sin 0° = 1, cos 0° = 0 :: Flat means height 0: sin 0° = 0, cos 0° = 1
! tan 90° = 0 :: 값이 없다. 0인 것은 tan 0° // tan 90° = 0 :: It has no value; tan 0° is the one that is 0
! 각이 커지면 삼각비도 모두 커진다 :: cos은 작아진다 // All ratios grow with the angle :: cos shrinks
& sin 0° + cos 90°는? :: 0 // sin 0° + cos 90°? :: 0
& sin 50°와 cos 50° 중 큰 것은? :: sin 50° // Larger: sin 50° or cos 50°? :: sin 50°
& sin A = cos A인 예각은? :: 45° // Acute A with sin A = cos A? :: 45°
* 빗변이 1이면 높이 = sin, 밑변 = cos. 눕히면 0과 1, 세우면 1과 0. // With hypotenuse 1, height = sin and base = cos. Flat: 0 and 1. Upright: 1 and 0.
# 길이 구하기
~ 우리 학교 앞 나무는 몇 미터일까요? 올라갈 필요 없어요. 걸음 수와 각도 하나면 충분해요! // How tall is the tree in front of the school? No climbing needed. A few steps and one angle will do!
~ 등대지기, 비행사, 게임 개발자가 매일 쓰는 계산이에요. // Sailors, pilots and game developers do this every day.
= 비를 곱셈으로 // Turn ratios into products
$ 높이 = 빗변 × sin A,  밑변 = 빗변 × cos A,  높이 = 밑변 × tan A // opposite = hypotenuse × sin A,  adjacent = hypotenuse × cos A,  opposite = adjacent × tan A
% 아는 것 ; 구할 것 ; 쓰는 것 / 빗변 ; 높이 ; sin / 빗변 ; 밑변 ; cos / 밑변 ; 높이 ; tan // known ; wanted ; use / hypotenuse ; opposite ; sin / hypotenuse ; adjacent ; cos / adjacent ; opposite ; tan
- 직각삼각형을 그리고 아는 것을 모두 써넣어요. // Draw the right triangle and write in all you know.
- 아는 변과 구할 변이 어떤 비인지 골라요. // Which ratio joins the known and the wanted side?
- 곱해서 구해요. 사람의 눈높이가 있으면 마지막에 더해요. // Multiply. If there is an eye height, add it last.
= 직각이 없으면 만들기 // No right angle? Make one
+ 보통 삼각형도 수선을 하나 내리면 직각삼각형 두 개로 바뀌어요. 이때 특수각이 쪼개지지 않게 내리는 것이 요령이에요. // One perpendicular turns any triangle into two right ones. Drop it so that the special angle is not split.
@ gr; -0.5,11,-1.2,6.2; G0,0,10,0; G0,0,3,5.196; G3,5.196,10,0; G3,0,3,5.196; p3,5.196,A; p0,0,B; p10,0,C; p3,0,H :: AB = 6, BC = 10, ∠B = 60° : 수선 AH를 내린다 // AB = 6, BC = 10, ∠B = 60°: drop the perpendicular AH
? 나무에서 20 m 떨어져 올려다본 각이 45°입니다. 눈높이가 1.5 m일 때 나무의 높이는? // From 20 m away the top of a tree is seen at 45°. The eye is 1.5 m up. How tall is the tree?
> 20 × tan 45° = 20 :: 밑변을 알고 높이를 구한다 // Base known, height wanted
> 20 + 1.5 = 21.5 m :: 눈 아래의 높이를 더한다 // Add the part below the eye
? 연줄 50 m가 땅과 30°를 이룹니다. 연의 높이는? // A 50 m kite string makes 30° with the ground. How high is the kite?
@ rt; ; ?; 50; 30°
> 50 × sin 30° :: 빗변을 알고 높이를 구한다 // Hypotenuse known, height wanted
> 50 × {1|2} = 25 m
? 두 변이 6, 10이고 끼인각이 60°인 삼각형의 나머지 변은? // Two sides are 6 and 10 with 60° between them. Find the third side.
> 높이 = 6 × sin 60° = 3√(3) || height = 6 × sin 60° = 3√(3)
> 밑변의 조각 = 6 × cos 60° = 3 → 나머지 10 - 3 = 7 || base piece = 6 × cos 60° = 3 → rest 10 - 3 = 7
> (3√(3))^2 + 7^2 = 27 + 49 = 76
> √(76) = 2√(19)
? 높이를 모르는 탑을 어떤 곳에서 보면 30°, 탑 쪽으로 20 m 다가가서 보면 60°입니다. 탑의 높이는? (눈높이는 무시) // A tower is seen at 30°, and after walking 20 m towards it, at 60°. How tall is it? (Ignore eye height.)
> 높이 h: 먼 곳에서 탑까지 {h|tan 30°} = √(3)h || height h: far distance {h|tan 30°} = √(3)h
> 가까운 곳에서 탑까지 {h|tan 60°} = {√(3)|3}h || near distance {h|tan 60°} = {√(3)|3}h
> √(3)h - {√(3)|3}h = {2√(3)|3}h = 20 :: 두 거리의 차가 20 m // The distances differ by 20 m
> h = 20 × {3|2√(3)} = 10√(3) m
! 눈높이를 더하지 않는다 :: 각은 눈에서 잰 것이다 // Forget the eye height :: The angle was measured from the eye
! 빗변을 아는데 tan을 쓴다 :: tan에는 빗변이 없다 // Use tan when the hypotenuse is known :: tan has no hypotenuse in it
! 직각이 없는 삼각형에 바로 sin A = {높이|빗변} 을 쓴다 :: 수선을 내려 직각삼각형을 만든다 // Use sin A = {opposite|hypotenuse} without a right angle :: Drop a perpendicular first
& 빗변 8, 각 60°일 때 밑변은? :: 4 // Hypotenuse 8, angle 60°. Adjacent side? :: 4
& 10 m 떨어진 곳에서 60°로 보이는 높이는? (눈높이 무시) :: 10√(3) m // Seen at 60° from 10 m away (ignore eye height)? :: 10√(3) m
& 6 m 사다리가 땅과 45°이면 닿는 높이는? :: 3√(2) m // A 6 m ladder at 45°. Height? :: 3√(2) m
* 빗변을 알면 sin과 cos, 밑변을 알면 tan. 직각이 없으면 수선을 내린다. // Hypotenuse known: sin and cos. Base known: tan. No right angle: drop a perpendicular.
# 삼각형의 넓이
~ 연못이 가운데 있어 높이를 잴 수 없는 삼각형 땅. 하지만 두 변과 그 사이의 각은 잴 수 있어요. 그거면 충분해요! // A triangular plot has a pond in the middle, so its height cannot be measured. But two sides and the angle between them can. That is enough!
~ 높이를 sin이 대신 재 주거든요. // The sine measures the height for you.
= 공식 // The formula
$ S = {1|2}ab sin C
@ tri; ; 30°; ; 8; ; 5 :: 두 변 8, 5와 그 사이의 각 30° : 높이는 5 × sin 30° // Sides 8 and 5 with 30° between: the height is 5 × sin 30°
+ 밑변 a, 높이 b sin C. 결국 {1|2} × 밑변 × 높이 와 똑같은 식이에요. // Base a and height b sin C: it is still {1|2} × base × height.
= 둔각이면 // If the angle is obtuse
$ S = {1|2}ab sin (180° − C)
+ 수선이 삼각형 밖에 떨어져요. 그때 바깥에 생기는 각이 180° − C 라서 그 sin을 써요. // The perpendicular lands outside, where the angle is 180° − C, so use its sine.
= 사각형에도 // For quadrilaterals too
% 도형 ; 넓이 / 이웃한 변 a, b, 끼인각 x인 평행사변형 ; ab sin x / 두 대각선 a, b가 각 x로 만나는 사각형 ; {1|2}ab sin x / 한 변이 a인 정삼각형 ; {√(3)|4}a^2 // shape ; area / parallelogram with sides a, b and angle x ; ab sin x / quadrilateral whose diagonals a, b meet at x ; {1|2}ab sin x / equilateral triangle of side a ; {√(3)|4}a^2
- 두 변 사이에 낀 각인지 확인해요. // Check that the angle lies between the two sides.
- 둔각이면 180°에서 빼요. // If obtuse, subtract from 180°.
- 곱하고 반으로 나눠요. // Multiply and halve.
? 두 변 8, 5, 끼인각 30°인 삼각형의 넓이는? // Two sides are 8 and 5 with 30° between. Find the area.
> {1|2} × 8 × 5 × sin 30°
> 20 × {1|2} = 10
? 두 변 6, 4, 끼인각 120°이면? // And sides 6 and 4 with 120°?
> sin (180° - 120°) = sin 60° = {√(3)|2} :: 둔각이므로 180°에서 뺀다 // Obtuse: subtract from 180°
> {1|2} × 6 × 4 × {√(3)|2} = 6√(3)
? 한 변이 4인 정삼각형의 넓이는? // Find the area of an equilateral triangle of side 4.
> {1|2} × 4 × 4 × sin 60° :: 세 각이 모두 60° // All angles are 60°
> 8 × {√(3)|2} = 4√(3)
? 반지름이 6인 원에 내접하는 정육각형의 넓이는? // Find the area of a regular hexagon inscribed in a circle of radius 6.
> 중심에서 정삼각형 6개로 나눈다 || cut into 6 equilateral triangles from the centre :: 360° ÷ 6 = 60°
> 한 개 = {1|2} × 6 × 6 × {√(3)|2} = 9√(3) || one = {1|2} × 6 × 6 × {√(3)|2} = 9√(3)
> 6 × 9√(3) = 54√(3)
! 끼인각이 아닌 각의 sin을 쓴다 :: 두 변 사이의 각이어야 한다 // Use an angle not between the sides :: It must be the included angle
! {1|2}ab cos C :: 높이는 sin이다 // {1|2}ab cos C :: The height comes from sin
! 평행사변형도 {1|2}ab sin x :: 삼각형 두 개이므로 ab sin x // A parallelogram is {1|2}ab sin x :: Two triangles, so ab sin x
& 두 변 10, 6, 끼인각 45°는? :: 15√(2) // Sides 10 and 6 with 45°? :: 15√(2)
& 두 변 4, 3, 끼인각 150°는? :: 3 // Sides 4 and 3 with 150°? :: 3
& 한 변이 5, 8이고 끼인각 60°인 평행사변형은? :: 20√(3) // Parallelogram with sides 5 and 8 at 60°? :: 20√(3)
* {1|2} × 두 변 × 끼인각의 sin. 둔각이면 180°에서 뺀다. // {1|2} × two sides × sin of the angle between. Obtuse: subtract from 180°.`;

  W.g3u6 = `
# 현의 성질
~ 피자를 칼로 한 번 쭉 자르면 생기는 곧은 선, 그것이 현이에요. 가운데를 지나면 가장 길어요. 바로 지름! // Make one straight cut across a pizza: that line is a chord. Through the centre it is longest: the diameter!
~ 중심에서 현까지 똑바로 선을 내리면 숨어 있던 직각삼각형이 나타나요. // Drop a line straight from the centre to the chord and a hidden right triangle appears.
= 핵심 그림 하나 // One key picture
@ ci; ch; 10; 6; 8 :: 반지름 10, 거리 6, 현의 절반 8 // Radius 10, distance 6, half-chord 8
$ (현의 절반)^2 + (거리)^2 = (반지름)^2 // (half-chord)^2 + (distance)^2 = (radius)^2
+ 중심에서 현에 내린 수선은 현을 똑같이 둘로 나눠요. 거꾸로 현의 수직이등분선은 언제나 중심을 지나요. // The perpendicular from the centre cuts the chord in half. In reverse, a chord’s perpendicular bisector always passes through the centre.
= 거리와 길이 // Distance and length
% 두 현 ; 결론 / 중심에서 거리가 같다 ; 길이가 같다 / 길이가 같다 ; 중심에서 거리가 같다 / 중심에 더 가깝다 ; 더 길다 // two chords ; conclusion / equally far from the centre ; equally long / equally long ; equally far from the centre / nearer to the centre ; longer
= 푸는 순서 // Steps
- 중심에서 현에 수선을 내려요. // Drop the perpendicular from the centre.
- 중심과 현의 끝을 이어 반지름을 그려요. // Join the centre to an end of the chord: a radius.
- 피타고라스 정리로 구하고, 현은 두 배 해요. // Use Pythagoras, and double for the whole chord.
? 반지름 10, 중심에서 현까지의 거리 6일 때 현의 길이는? // The radius is 10 and the chord is 6 from the centre. Find the chord.
> 10^2 - 6^2 = 64 → 절반 8 || 10^2 - 6^2 = 64 → half is 8
> 2 × 8 = 16
? 현의 길이 24, 중심까지의 거리 5일 때 반지름은? // A chord of length 24 is 5 from the centre. Find the radius.
> 24 ÷ 2 = 12
> 12^2 + 5^2 = 169 → 13
? 깨진 접시: 현 8, 현의 가운데에서 호까지의 높이 2일 때 반지름은? // A broken plate: chord 8, height 2 from its middle to the arc. Find the radius.
> 중심까지의 거리 = r - 2,  절반 = 4 || distance to centre = r - 2,  half = 4
> r^2 = (r - 2)^2 + 4^2
> r^2 = r^2 - 4r + 4 + 16 → 4r = 20 :: r^2이 지워진다 // r^2 cancels
> r = 5
? 반지름이 6인 원을 접어 호가 중심을 지나게 했을 때 접은 선(현)의 길이는? // A circle of radius 6 is folded so that the arc passes through the centre. How long is the crease?
> 접은 선은 중심까지의 반지름을 이등분한다 → 거리 3 || the crease halves the radius → distance 3 :: 접으면 양쪽이 겹치므로 // Folding matches the two sides
> 6^2 - 3^2 = 27 → 절반 3√(3) || 6^2 - 3^2 = 27 → half is 3√(3)
> 6√(3)
! 현의 길이 = 8 에서 멈춘다 :: 절반이므로 두 배 한다 // Stop at 8 for the chord :: That is half; double it
! 24^2 + 5^2 = r^2 :: 현의 절반 12를 쓴다 // 24^2 + 5^2 = r^2 :: Use half the chord, 12
! 중심에서 멀수록 현이 길다 :: 멀수록 짧다 // Farther from the centre means longer :: It means shorter
& 반지름 5, 현 8이면 거리는? :: 3 // Radius 5, chord 8. Distance? :: 3
& 반지름 7인 원의 가장 긴 현은? :: 14 // Longest chord of a circle of radius 7? :: 14
& 중심에서 거리가 같은 두 현, 하나가 9이면? :: 9 // Two chords equally far from the centre, one is 9. The other? :: 9
* 수선을 내리면 현이 반으로. 절반, 거리, 반지름이 직각삼각형. // The perpendicular halves the chord: half-chord, distance and radius make a right triangle.
# 접선의 성질
~ 자전거 바퀴가 땅에 닿는 곳은 딱 한 점이에요. 바퀴살은 그 점에서 땅과 똑바로 직각! 원에 살짝 닿는 직선이 접선이에요. // A bicycle wheel touches the road at one point, and the spoke there stands at 90° to the road. A line that just touches is a tangent.
~ 아이스크림콘에 공을 넣은 옆모습을 떠올려 보세요. 콘의 양쪽 길이가 같죠? // Picture a ball sitting in an ice cream cone, seen from the side: both edges reach it at the same length.
= 두 가지 사실 // Two facts
@ ci; tan; 12; 5; 13 :: 접점에서 반지름과 접선은 90° // At the point of contact radius and tangent meet at 90°
$ OA ⊥ PA,  PA = PB
$ ∠APB + ∠AOB = 180°
+ 사각형 OAPB의 네 각의 합 360°에서 직각 두 개를 빼면 180°가 남으니까요. // The four angles of OAPB make 360°, less two right angles leaves 180°.
= 원에 외접하는 다각형 // Shapes around a circle
$ AB + CD = AD + BC
+ 꼭짓점마다 두 접선의 길이가 같아요. 네 꼭짓점의 조각을 마주 보는 변끼리 모으면 양쪽이 똑같아져요. // At each corner the two tangents are equal. Gather the pieces on opposite sides and both totals match.
- 접점에 직각 표시부터 해요. // Mark the right angles first.
- 한 점에서 나온 두 접선에 같은 길이를 써요. // Write equal lengths on tangents from the same point.
- 피타고라스 정리나 둘레의 식을 세워요. // Use Pythagoras or an equation for the perimeter.
% 도형 ; 관계 / 외접 사각형 ; 마주 보는 변의 합이 같다 / 외접 삼각형 ; 접선의 길이 = (둘레의 절반) − (맞은편 변) // shape ; relation / quadrilateral around a circle ; opposite sides have equal sums / triangle around a circle ; tangent length = half the perimeter − opposite side
? 반지름 5, OP = 13일 때 접선 PA의 길이는? // The radius is 5 and OP = 13. Find the tangent PA.
@ ci; tan; ?; 5; 13
> ∠OAP = 90° → OP가 빗변 || ∠OAP = 90° → OP is the hypotenuse
> 13^2 - 5^2 = 144
> 12
? PA, PB가 접선이고 ∠APB = 50° 일 때 ∠AOB는? // PA and PB are tangents and ∠APB = 50°. Find ∠AOB.
> ∠APB + ∠AOB = 180° :: 직각 두 개를 뺀 나머지 // What is left after two right angles
> 180° - 50° = 130°
? 원에 외접하는 사각형의 변이 차례로 7, 9, 8, x 입니다. x는? // A quadrilateral around a circle has sides 7, 9, 8, x in order. Find x.
> 7 + 8 = 9 + x :: 마주 보는 변끼리 더한다 // Add opposite sides
> x = 6
? 세 변이 3, 4, 5인 직각삼각형에 내접하는 원의 반지름은? // Find the radius of the circle inside a 3, 4, 5 right triangle.
> 직각 쪽의 접선의 길이 = r || tangents at the right angle = r :: 반지름과 정사각형을 이룬다 // They form a square with the radii
> 나머지 접선: 3 - r, 4 - r || the other tangents: 3 - r, 4 - r
> (3 - r) + (4 - r) = 5 :: 빗변은 두 접선을 이은 것 // The hypotenuse joins two of them
> r = 1
! OP = 13, OA = 5 → PA^2 = 13^2 + 5^2 :: 직각은 A에 있으므로 OP가 빗변. 뺀다 // PA^2 = 13^2 + 5^2 :: The right angle is at A, so OP is the hypotenuse: subtract
! ∠AOB = 2∠APB :: 합이 180°이다 // ∠AOB = 2∠APB :: They add to 180°
! 외접 사각형에서 이웃한 변의 합이 같다 :: 마주 보는 변의 합이다 // Neighbouring sides have equal sums :: Opposite sides do
& 반지름 6, PA = 8이면 OP는? :: 10 // Radius 6, PA = 8. OP? :: 10
& ∠APB = 60°이면 △PAB는? :: 정삼각형 // ∠APB = 60°. △PAB is? :: Equilateral
& 외접 사각형의 변이 5, 6, 9, x면? :: 8 // Sides 5, 6, 9, x around a circle. x? :: 8
* 접점에서 직각, 한 점에서 그은 두 접선은 같다. // A right angle at the point of contact; equal tangents from one point.
# 원주각의 성질
~ 원 모양 극장의 무대를 둥근 벽에 붙은 자리에서 본다면, 어느 자리에서나 무대가 똑같은 각도로 보여요! 신기하죠? // Watch a stage from seats along the wall of a round theatre: from every seat it fills the same angle! Strange, isn’t it?
~ 게다가 그 각은 한가운데에서 본 각의 정확히 절반이에요. // And that angle is exactly half of what you see from the centre.
= 원주각과 중심각 // Inscribed and central angles
@ ci; in; 100°; 50° :: 같은 호를 볼 때 중심에서 100°, 원 위에서 50° // The same arc: 100° from the centre, 50° from the circle
$ (원주각) = {1|2} × (중심각) // inscribed angle = {1|2} × central angle
% 사실 ; 까닭 / 같은 호의 원주각은 모두 같다 ; 모두 같은 중심각의 절반 / 지름에 대한 원주각은 90° ; 180°의 절반 / 호의 길이와 원주각은 정비례 ; 중심각과 호가 정비례 // fact ; reason / angles on the same arc are equal ; all are half of one central angle / the angle on a diameter is 90° ; half of 180° / arc length is proportional to the angle ; as with central angles
= 원주각을 찾는 눈 // Spotting them
- 각의 두 변이 원과 만나는 두 점을 찾아 그 사이의 호를 색칠해요. // Find where the arms of the angle meet the circle and colour the arc between.
- 같은 호를 보는 다른 각을 찾아요. // Look for other angles on the same arc.
- 지름이 보이면 90°를 표시해요. // If you see a diameter, mark 90°.
= 네 점이 한 원 위에 // Four points on one circle
+ 직선 AB의 같은 쪽에 있는 두 점 P, Q에서 ∠APB = ∠AQB 이면 A, B, P, Q는 한 원 위에 있어요. 원주각의 성질을 거꾸로 쓴 거예요. // If P and Q lie on the same side of AB and ∠APB = ∠AQB, then A, B, P, Q lie on one circle: the property in reverse.
? 중심각이 120°일 때 원주각은? // The central angle is 120°. Find the inscribed angle.
@ ci; in; 120°; ?
> 원주각은 중심각의 절반 || the inscribed angle is half
> 120° ÷ 2 = 60°
? AB가 지름이고 ∠PAB = 35° 일 때 ∠PBA는? // AB is a diameter and ∠PAB = 35°. Find ∠PBA.
> ∠APB = 90° :: 지름에 대한 원주각 // The angle on a diameter
> 180° - 90° - 35° = 55°
? 원주각이 원 전체의 {1|6} 인 호를 볼 때 그 크기는? // An inscribed angle stands on an arc that is {1|6} of the circle. How large is it?
> 중심각 = 360° × {1|6} = 60° || central angle = 360° × {1|6} = 60°
> 60° ÷ 2 = 30°
? 두 현 AB, CD가 원 안의 점 P에서 만나고, 호 AC의 원주각이 20°, 호 BD의 원주각이 35°일 때 ∠APC는? // Chords AB and CD cross at P inside the circle. The inscribed angles on arcs AC and BD are 20° and 35°. Find ∠APC.
> A와 D를 잇는다 → ∠ADC = 20°,  ∠DAB = 35° || join A and D → ∠ADC = 20°,  ∠DAB = 35° :: 각각 호 AC와 호 BD의 원주각 // They stand on arcs AC and BD
> ∠APC = ∠ADC + ∠DAB :: △APD의 외각 // Exterior angle of △APD
> 20° + 35° = 55°
! 원주각이 40°이면 중심각은 20° :: 중심각이 두 배, 80° // Inscribed 40° means central 20° :: The central angle is double: 80°
! 같은 현이면 원주각도 언제나 같다 :: 현의 반대쪽에서 보면 합이 180°가 된다 // The same chord always gives the same angle :: From the other side they add to 180°
! 중심을 지나지 않는 현에 90°를 쓴다 :: 지름일 때만 90° // Use 90° for any chord :: Only for a diameter
& 원주각 70°이면 중심각은? :: 140° // Inscribed 70°. Central? :: 140°
& 호의 길이가 3배면 원주각은? :: 3배 // Arc three times as long. The angle? :: Three times
& 반원에 대한 원주각은? :: 90° // Angle in a semicircle? :: 90°
* 원주각은 중심각의 절반. 같은 호면 모두 같고, 지름이면 90°. // Half the central angle; equal on the same arc; 90° on a diameter.
# 원에 내접하는 사각형
~ 아무 사각형이나 그리고 네 꼭짓점을 지나는 원을 그려 보세요. 잘 안 되죠? 특별한 사각형만 원 안에 쏙 들어가요. 그 조건은 단 하나! // Draw any quadrilateral and try to put a circle through all four corners. Not easy! Only special ones fit, and there is a single condition.
~ 마주 보는 두 각을 더하면 180°. 이것만 맞으면 합격이에요. // Opposite angles must add to 180°. Pass that test and you are in.
= 두 가지 성질 // Two properties
@ ci; quad; 80°; 100° :: 마주 보는 두 각 80° + 100° = 180° // Opposite angles: 80° + 100° = 180°
$ ∠A + ∠C = 180°,  ∠B + ∠D = 180°
+ 한 외각은 이웃한 내각과 합이 180°, 맞은편 내각도 그 내각과 합이 180°. 그래서 외각 = 맞은편 내각! // An exterior angle and the opposite interior angle both make 180° with the same angle, so they are equal!
= 내접하는지 확인하기 // Will it fit in a circle?
% 확인할 것 ; 내접한다? / 마주 보는 각의 합이 180° ; 예 / 외각이 맞은편 내각과 같다 ; 예 / 한 변을 같은 쪽에서 본 두 각이 같다 ; 예 / 정사각형, 직사각형, 등변사다리꼴 ; 언제나 예 // check ; does it fit? / opposite angles add to 180° ; yes / an exterior angle equals the opposite interior angle ; yes / two angles on the same side of an edge are equal ; yes / square, rectangle, isosceles trapezium ; always yes
- 네 꼭짓점이 모두 원 위에 있는지 먼저 봐요. 중심이 꼭짓점이면 안 돼요. // First see that all four corners are on the circle, not at the centre.
- 마주 보는 각을 찾아 180°에서 빼요. // Find the opposite angle and subtract from 180°.
- 외각이 보이면 바로 맞은편으로 옮겨요. // Carry any exterior angle straight across.
? 원에 내접하는 사각형의 한 각이 80°이면 맞은편 각은? // One angle of a cyclic quadrilateral is 80°. Find the opposite one.
> 마주 보는 각의 합은 180° || opposite angles add to 180°
> 180° - 80° = 100°
? 한 외각이 95°일 때 맞은편 내각은? // An exterior angle is 95°. Find the opposite interior angle.
> 이웃한 내각 = 180° - 95° = 85° || the adjacent interior angle = 180° - 95° = 85°
> 180° - 85° = 95° :: 외각과 똑같다 // The same as the exterior angle
? 네 각이 차례로 x, 2x, 100°, y 인 사각형이 원에 내접할 때 x, y는? // The angles of a cyclic quadrilateral in order are x, 2x, 100°, y. Find x and y.
> x + 100° = 180° → x = 80° :: 첫째와 셋째가 마주 본다 // First and third are opposite
> 2x + y = 180° → 160° + y = 180°
> y = 20°
? 원에 내접하는 사각형 ABCD에서 AB가 지름이고 ∠BAC = 25° 일 때 ∠D는? // In cyclic ABCD, AB is a diameter and ∠BAC = 25°. Find ∠D.
> ∠ACB = 90° :: 지름에 대한 원주각 // The angle on a diameter
> ∠B = 180° - 90° - 25° = 65°
> ∠D = 180° - 65° = 115°
! 이웃한 두 각의 합이 180° :: 마주 보는 각이다 // Neighbouring angles add to 180° :: Opposite ones do
! 마주 보는 두 각이 같다 :: 합이 180°이다. 같은 것은 평행사변형 // Opposite angles are equal :: They add to 180°; equality is for parallelograms
! 중심 O를 꼭짓점으로 하는 사각형에도 쓴다 :: 네 꼭짓점이 모두 원 위에 있어야 한다 // Use it with the centre O as a corner :: All four corners must be on the circle
& 한 각이 73°이면 맞은편은? :: 107° // One angle 73°. Opposite? :: 107°
& 원에 내접하는 평행사변형은? :: 직사각형 // A parallelogram inscribed in a circle is a? :: Rectangle
& 각이 차례로 70°, 90°, 110°, 90°면 내접할까? :: 그렇다. 70° + 110° = 180° // Angles 70°, 90°, 110°, 90° in order. Cyclic? :: Yes: 70° + 110° = 180°
* 마주 보는 각의 합 180°, 외각 = 맞은편 내각. // Opposite angles make 180°; exterior = opposite interior.
# 접선과 현이 이루는 각
~ 원 위의 점 P가 원을 따라 미끄러져 점 A로 다가가요. 각은 계속 그대로인데, P가 A에 도착하는 순간 선분 PA는 접선이 돼 버려요! // A point P slides along the circle towards A. The angle never changes, and at the instant P reaches A the line PA becomes the tangent!
~ 그래서 접선과 현이 만드는 각도 원주각과 똑같답니다. // That is why the angle between tangent and chord equals the inscribed angle.
= 성질 // The property
$ ∠BAT = ∠ACB
+ AT는 A에서의 접선, AB는 현이에요. 그 사이의 각은 "각 안쪽에 있는 호 AB"를 원 위에서 바라본 각과 같아요. // AT is the tangent at A and AB a chord. The angle between them equals the inscribed angle on the arc AB that lies inside the angle.
@ ci; in; 130°; 65° :: 호 AB의 원주각 65° = 접선과 현이 이루는 각 // The inscribed angle 65° on arc AB = the tangent–chord angle
= 짝을 찾는 순서 // Finding the partner
- 접점 A에서 접선과 현을 색칠해요. // Colour the tangent and the chord at A.
- 그 사이에 끼인 호를 찾아요. // Find the arc trapped between them.
- 그 호를 마주 보는, 현의 반대쪽 꼭짓점의 각이 짝이에요. // Its partner is the angle at the vertex across the chord, looking at that arc.
= 모두 이어진다 // It all connects
% 접선과 현의 각 ; 호의 원주각 ; 중심각 / 90° ; 90° ; 180° (현이 지름) / 65° ; 65° ; 130° / x ; x ; 2x // tangent–chord angle ; inscribed angle ; central angle / 90° ; 90° ; 180° (chord is a diameter) / 65° ; 65° ; 130° / x ; x ; 2x
? 접선과 현 AB가 이루는 각이 65°일 때, 그 안쪽 호를 보는 원주각은? // The tangent makes 65° with chord AB. Find the inscribed angle on the arc inside.
> 접선과 현의 각 = 안쪽 호의 원주각 || tangent–chord angle = inscribed angle on that arc
> 65°
? 위 호의 중심각은? // What is the central angle of that arc?
> 중심각은 원주각의 2배 || the central angle is double
> 65° × 2 = 130°
? 접선 AT와 현 AB가 40°이고 AB = AC 입니다. (B, C는 원 위) ∠BAC는? // Tangent AT makes 40° with chord AB, and AB = AC with B, C on the circle. Find ∠BAC.
> ∠ACB = 40° :: 접선과 현의 성질 // The tangent–chord property
> ∠ABC = 40° :: AB = AC 이므로 밑각이 같다 // Base angles, as AB = AC
> 180° - 40° - 40° = 100°
? 원 밖의 점 P에서 그은 접선 PA와, 원과 B, C에서 차례로 만나는 직선이 있습니다. ∠P = 30°, ∠PAB = 45° 일 때 ∠BAC는? // From P, PA is a tangent and a line meets the circle at B then C. ∠P = 30° and ∠PAB = 45°. Find ∠BAC.
> ∠ACB = ∠PAB = 45° :: 접선과 현의 성질 // The tangent–chord property
> △APC: ∠PAC = 180° - 30° - 45° = 105° :: C에서의 각이 45° // The angle at C is 45°
> ∠BAC = 105° - 45° = 60°
! 접선과 현의 각은 중심각과 같다 :: 원주각과 같다. 중심각은 두 배 // It equals the central angle :: It equals the inscribed angle; the central one is double
! 바깥쪽 호를 본다 :: 각의 안쪽에 있는 호이다 // Look at the arc outside the angle :: Use the arc inside it
! 접선이 아닌 직선에도 쓴다 :: 한 점에서만 만나는 접선일 때만 // Use it for any line :: Only for a tangent
& 접선과 현이 52°이면 중심각은? :: 104° // Tangent–chord 52°. Central angle? :: 104°
& 접선과 현이 90°이면 그 현은? :: 지름 // Tangent–chord 90°. The chord is? :: A diameter
& 원주각이 38°인 호의 현과 접선의 각은? :: 38° // Inscribed angle 38°. Tangent–chord angle? :: 38°
* 접선과 현의 각 = 그 안쪽 호의 원주각. // Tangent–chord angle = inscribed angle on the arc inside it.`;

  W.g3u7 = `
# 산포도
~ 두 양궁 선수의 평균 점수가 똑같이 8점이에요. 한 명은 8, 8, 8, 다른 한 명은 6, 8, 10. 중요한 경기에 누구를 내보낼까요? // Two archers both average 8. One scores 8, 8, 8, the other 6, 8, 10. Whom do you send to the big match?
~ 평균은 똑같은데 느낌은 전혀 다르죠. 그 차이를 숫자로 만든 것이 산포도예요. // Same mean, very different feeling. Measures of spread turn that feeling into a number.
= 흩어진 정도 // How spread out
@ tb; 선수 1//archer 1,8,8,8/선수 2//archer 2,6,8,10 :: 평균은 모두 8 // Both have mean 8
$ (편차) = (변량) − (평균) // deviation = value − mean
+ 편차가 +이면 평균보다 크고, −이면 평균보다 작아요. 모두 더하면 언제나 0! // A positive deviation is above the mean, a negative one below. They always add to 0!
= 세 가지 도구 // Three tools
% 이름 ; 뜻 ; 단위 / 범위 ; 가장 큰 값 − 가장 작은 값 ; 원래 단위 / 분산 ; 편차를 제곱한 것의 평균 ; 단위의 제곱 / 표준편차 ; √(분산) ; 원래 단위 // name ; meaning ; unit / range ; largest − smallest ; same unit / variance ; mean of squared deviations ; unit squared / standard deviation ; √(variance) ; same unit
= 읽는 방법 // Reading it
- 평균으로 "대체로 어느 정도인지"를 봐요. // The mean tells the general level.
- 표준편차로 "얼마나 고른지"를 봐요. 작을수록 고르게 모여 있어요. // The standard deviation tells how even it is: smaller is more even.
- 둘은 서로 다른 이야기예요. 평균이 높다고 고른 것은 아니에요. // They tell different stories. A high mean does not mean even.
? 자료 4, 6, 8 의 편차를 구하세요. // Find the deviations of 4, 6, 8.
> 평균 = 18 ÷ 3 = 6 || mean = 18 ÷ 3 = 6
> -2, 0, 2 :: 합은 0 // They add to 0
? 편차가 −3, 1, x, 4 일 때 x는? // The deviations are −3, 1, x, 4. Find x.
> -3 + 1 + x + 4 = 0 :: 편차의 합은 0 // Deviations add to 0
> x = -2
? 두 반의 평균이 모두 70점, 표준편차가 5점과 12점입니다. 더 고른 반은? // Two classes both average 70, with standard deviations 5 and 12. Which is more even?
> 5 < 12 :: 표준편차가 작을수록 고르다 // Smaller means more even
> 표준편차가 5점인 반 || the class with 5
? 학생 5명의 편차가 −4, 2, 0, x, 3이고 평균이 65점일 때, 편차가 x인 학생의 점수는? // Five deviations are −4, 2, 0, x, 3 and the mean is 65. Find the score of the student with deviation x.
> -4 + 2 + 0 + x + 3 = 0
> x = -1
> 65 + (-1) = 64 :: 변량 = 평균 + 편차 // Value = mean + deviation
! 편차 = 평균 − 변량 :: 변량 − 평균. 순서가 바뀌면 부호가 바뀐다 // Deviation = mean − value :: It is value − mean; swapping flips the sign
! 평균이 같으면 같은 자료이다 :: 흩어진 정도는 다를 수 있다 // Same mean, same data :: The spread can differ
! 표준편차가 크면 점수가 높다 :: 들쭉날쭉하다는 뜻이다 // A large standard deviation means high scores :: It means uneven ones
& 자료 5, 5, 5의 표준편차는? :: 0 // Standard deviation of 5, 5, 5? :: 0
& 평균 72, 편차 −6인 점수는? :: 66 // Mean 72, deviation −6. Score? :: 66
& 편차의 평균은 언제나? :: 0 // The mean of the deviations is always? :: 0
* 편차의 합은 0. 표준편차가 작을수록 고르다. // Deviations add to 0. A smaller standard deviation is more even.
# 분산 구하는 순서
~ 편차를 그냥 더하면 0이 돼서 아무것도 알 수 없어요. 그래서 수학자들은 꾀를 냈지요. "제곱해 버리자! 그럼 마이너스가 사라져!" // Add the deviations and you just get 0. So mathematicians had a trick: “Square them! The minus signs vanish!”
~ 단계는 다섯, 표를 하나 그리면 절대 헷갈리지 않아요. // Five steps, and with a small table you cannot get lost.
= 다섯 단계 // Five steps
- 평균을 구해요. // Find the mean.
- 변량마다 평균을 빼 편차를 구해요. 합이 0인지 확인! // Subtract the mean from each. Check that they add to 0!
- 편차를 각각 제곱해요. // Square each.
- 제곱한 것의 평균이 분산이에요. // The mean of the squares is the variance.
- √ 를 씌우면 표준편차예요. // Its square root is the standard deviation.
@ tb; 변량//value,2,4,6,8/편차//deviation,−3,−1,1,3/제곱//square,9,1,1,9 :: 제곱의 합 20, 분산 20 ÷ 4 = 5 // Squares add to 20, variance 20 ÷ 4 = 5
= 지름길 // A shortcut
$ (분산) = (제곱의 평균) − (평균의 제곱) // variance = (mean of squares) − (square of mean)
+ 2, 4, 6, 8 로 확인! 제곱의 평균 = (4 + 16 + 36 + 64) ÷ 4 = 30, 평균의 제곱 = 25, 30 − 25 = 5. 똑같아요! // Check with 2, 4, 6, 8: mean of squares (4 + 16 + 36 + 64) ÷ 4 = 30, square of mean 25, and 30 − 25 = 5. The same!
% 언제 ; 쓰면 좋은 방법 / 평균이 자연수 ; 편차를 제곱하기 / 평균이 소수나 분수 ; 지름길 / 합과 제곱의 합만 안다 ; 지름길 // when ; best method / the mean is whole ; square the deviations / the mean is a decimal ; shortcut / only the sum and sum of squares are known ; shortcut
? 2, 4, 6, 8 의 분산은? // Find the variance of 2, 4, 6, 8.
> 평균 = 20 ÷ 4 = 5 || mean = 20 ÷ 4 = 5
> 편차 -3, -1, 1, 3 → 제곱 9, 1, 1, 9 || deviations -3, -1, 1, 3 → squares 9, 1, 1, 9
> 20 ÷ 4 = 5
? 위 자료의 표준편차는? // What is its standard deviation?
> √(분산) || √(variance) :: 제곱했던 것을 되돌린다 // Undo the squaring
> √(5)
? 5개 자료의 합이 20, 제곱의 합이 90일 때 분산은? // Five values have sum 20 and sum of squares 90. Find the variance.
> 평균 = 20 ÷ 5 = 4 || mean = 20 ÷ 5 = 4
> 제곱의 평균 = 90 ÷ 5 = 18 || mean of squares = 90 ÷ 5 = 18
> 18 - 4^2 = 2
? 자료 3, 5, x, y, 7의 평균이 5, 분산이 2일 때 xy의 값은? // 3, 5, x, y, 7 have mean 5 and variance 2. Find xy.
> 15 + x + y = 25 → x + y = 10
> 제곱의 평균 = 2 + 5^2 = 27 → 제곱의 합 135 || mean of squares = 2 + 5^2 = 27 → sum of squares 135
> x^2 + y^2 = 135 - (9 + 25 + 49) = 52
> 10^2 - 2xy = 52 → xy = 24 :: x^2 + y^2 = (x + y)^2 − 2xy
^ x = 4, y = 6 이면 합 10, 곱 24. 정말 있어요! // x = 4, y = 6 has sum 10 and product 24. They exist!
! 편차의 평균을 분산이라고 한다 :: 그것은 언제나 0. 제곱의 평균이다 // The variance is the mean deviation :: That is always 0; use the squares
! 분산에서 멈추고 표준편차라고 쓴다 :: √ 를 씌워야 한다 // Stop at the variance and call it the standard deviation :: Take the root
! (제곱의 평균) − (평균) :: 평균도 제곱해서 뺀다 // Mean of squares − mean :: Subtract the mean squared
& 1, 3, 5의 분산은? :: {8|3} // Variance of 1, 3, 5? :: {8|3}
& 분산이 49이면 표준편차는? :: 7 // Variance 49. Standard deviation? :: 7
& 제곱의 평균 40, 평균 6이면 분산은? :: 4 // Mean of squares 40, mean 6. Variance? :: 4
* 평균 → 편차 → 제곱 → 평균 → √. // Mean → deviations → squares → mean → √.
# 자료를 똑같이 바꾸면
~ 시험이 너무 어려워서 선생님이 모두에게 5점씩 더해 줬어요. 평균은 5점 올랐는데, 점수 차이는? 1점도 안 변했어요! // The test was too hard, so the teacher gave everyone 5 extra points. The mean rose by 5, but the gaps between scores did not change at all!
~ 그럼 점수를 모두 2배로 하면? 이번엔 차이도 2배로 벌어져요. // Now double every score: this time the gaps double too.
= 한눈에 보기 // At a glance
% 모든 값에 ; 평균 ; 분산 ; 표준편차 / + b ; + b ; 그대로 ; 그대로 / × a ; × a ; × a^2 ; × ∣a∣ / × a + b ; × a + b ; × a^2 ; × ∣a∣ // every value ; mean ; variance ; st. deviation / + b ; + b ; same ; same / × a ; × a ; × a^2 ; × ∣a∣ / × a + b ; × a + b ; × a^2 ; × ∣a∣
@ nl; 0; 12; 1; c1; c2; c3; c8; c9; c10; t2:처음//before; t9:+7 :: 1, 2, 3 에 7을 더하면 통째로 옮겨질 뿐 간격은 그대로 // Add 7 to 1, 2, 3: they slide together and the gaps stay
= 까닭 // Why
- 모두에 b를 더하면 평균도 b 커져요. // Add b to all and the mean grows by b.
- 편차 = (값 + b) − (평균 + b), b가 지워져요. // Deviation = (value + b) − (mean + b): b cancels.
- 모두 a배 하면 편차도 a배, 제곱하면 a^2배! // Multiply all by a: deviations are a times, their squares a^2 times!
= 음수를 곱해도 // Even with a negative
+ 모두 −2배 하면 자료가 뒤집히지만 벌어진 정도는 2배예요. 표준편차는 절대로 음수가 되지 않으니 ∣a∣를 곱해요. // Times −2 the data flip over, but the spread is 2 times. A standard deviation is never negative, so multiply by ∣a∣.
? 평균 60, 표준편차 8인 점수에 모두 5점씩 더하면? // Scores with mean 60 and standard deviation 8 all gain 5. What now?
> 평균 60 + 5 = 65 || mean 60 + 5 = 65
> 표준편차는 그대로 8 || standard deviation stays 8 :: 간격이 변하지 않는다 // The gaps do not change
? 평균 10, 분산 4인 자료를 모두 3배 하면? // Data with mean 10 and variance 4 are all tripled. What now?
> 평균 10 × 3 = 30 || mean 10 × 3 = 30
> 분산 4 × 3^2 = 36 || variance 4 × 3^2 = 36
? a, b, c의 평균이 5, 분산이 2일 때 2a + 1, 2b + 1, 2c + 1 의 평균과 분산은? // a, b, c have mean 5 and variance 2. Find the mean and variance of 2a + 1, 2b + 1, 2c + 1.
> 평균 2 × 5 + 1 = 11 || mean 2 × 5 + 1 = 11
> 분산 2 × 2^2 = 8 || variance 2 × 2^2 = 8 :: 1을 더한 것은 상관없다 // The + 1 does not matter
? A반 20명과 B반 20명의 평균이 모두 70점이고 분산이 각각 16, 36입니다. 두 반을 합친 40명의 분산은? // Classes A and B of 20 each both average 70, with variances 16 and 36. Find the variance of all 40.
> 전체 평균도 70 || the overall mean is also 70 :: 평균이 같으므로 편차도 그대로 쓸 수 있다 // Equal means, so the deviations still apply
> 편차 제곱의 합 = 20 × 16 + 20 × 36 = 1040 || sum of squared deviations = 20 × 16 + 20 × 36 = 1040
> 1040 ÷ 40 = 26
! 5를 더하면 표준편차도 5 커진다 :: 간격이 그대로이므로 변하지 않는다 // Adding 5 raises the standard deviation by 5 :: The gaps stay, so it does not change
! 3배 하면 분산도 3배 :: 제곱하므로 9배 // Tripling triples the variance :: It is squared: 9 times
! 평균이 다른 두 반도 분산을 평균 내면 된다 :: 평균이 같을 때만 // Average the variances even when means differ :: Only when the means are equal
& 표준편차 6인 자료를 반으로 줄이면? :: 3 // Standard deviation 6, all halved? :: 3
& 분산 5인 자료에 10씩 더하면? :: 5 // Variance 5, add 10 to all? :: 5
& 표준편차 4인 자료를 −2배 하면? :: 8 // Standard deviation 4, times −2? :: 8
* 더하기는 평균만, 곱하기는 평균과 표준편차 모두 바꾼다. 분산은 a^2배. // Adding moves only the mean. Multiplying scales both; the variance by a^2.
# 사분위수와 상자그림
~ 우리 반 30명의 키를 그림 한 장, 상자 하나로 보여 줄 수 있다면? 상자그림은 자료의 "얼굴 사진"이에요. // What if one little box could show the heights of 30 students? A box plot is a portrait of the data.
~ 숫자 다섯 개만 있으면 그릴 수 있어요. // Five numbers are all it takes.
= 네 토막으로 나누기 // Cut into quarters
@ bx; 1,3,6,9,12 :: 1, 3, 4, 6, 8, 9, 12 의 상자그림 // Box plot of 1, 3, 4, 6, 8, 9, 12
- 작은 것부터 줄을 세워요. // Line them up in order.
- 한가운데 값이 Q2(중앙값)예요. // The middle one is Q2, the median.
- Q2를 뺀 아래쪽 절반의 중앙값이 Q1, 위쪽 절반의 중앙값이 Q3예요. // Q1 is the median of the lower half without Q2, and Q3 that of the upper half.
- 최솟값, Q1, Q2, Q3, 최댓값 다섯 개로 그려요. // Draw with minimum, Q1, Q2, Q3 and maximum.
= 토막마다 약 25% // About 25% in each piece
$ (사분위범위) = Q3 − Q1 // interquartile range = Q3 − Q1
% 부분 ; 들어 있는 자료 / 왼쪽 수염 ; 약 25% / 상자 ; 약 50% / 오른쪽 수염 ; 약 25% // part ; share of the data / left whisker ; about 25% / box ; about 50% / right whisker ; about 25%
+ 토막이 길다고 사람이 많은 게 아니에요. 같은 25%가 넓게 퍼져 있다는 뜻이에요! // A long piece does not hold more data. It is the same 25%, spread more widely!
= 왜 범위 말고 사분위범위? // Why not just the range?
+ 한 명만 아주 크거나 작아도 범위는 확 변하지만, 가운데 절반만 보는 사분위범위는 끄떡없어요. // One extreme value changes the range a lot, but the interquartile range looks only at the middle half and stands firm.
? 1, 3, 4, 6, 8, 9, 12 의 Q1, Q2, Q3는? // Find Q1, Q2, Q3 of 1, 3, 4, 6, 8, 9, 12.
> 7개 중 넷째 → Q2 = 6 || 4th of 7 → Q2 = 6
> 1, 3, 4 → Q1 = 3
> 8, 9, 12 → Q3 = 9
? 상자그림의 사분위범위는? // Find the interquartile range from the box plot.
@ bx; 2,5,8,12,15
> Q1 = 5,  Q3 = 12 :: 상자의 왼쪽 끝과 오른쪽 끝 // The ends of the box
> 12 - 5 = 7
? 위 그림에서 12 이상인 자료는 전체의 약 몇 %일까요? // In that plot, about what share of the data is 12 or more?
> 12 = Q3 :: 상자의 오른쪽 끝 // The right end of the box
> 약 25% || about 25%
? 10개의 자료 2, 4, 5, 7, 8, 10, 11, 13, 15, 20 의 사분위범위는? // Find the interquartile range of 2, 4, 5, 7, 8, 10, 11, 13, 15, 20.
> Q2 = (8 + 10) ÷ 2 = 9 :: 짝수 개이면 가운데 두 수의 평균 // Even count: average the middle two
> 아래 다섯 개 2, 4, 5, 7, 8 → Q1 = 5 || lower five 2, 4, 5, 7, 8 → Q1 = 5
> 위 다섯 개 10, 11, 13, 15, 20 → Q3 = 13 || upper five 10, 11, 13, 15, 20 → Q3 = 13
> 13 - 5 = 8
! 줄 세우지 않고 가운데를 찾는다 :: 반드시 크기순으로 먼저 // Take the middle without sorting :: Always sort first
! 상자가 길면 자료가 많다 :: 넓게 퍼져 있을 뿐이다 // A longer box holds more data :: It is only more spread out
! 상자 가운데의 선은 평균이다 :: 중앙값이다 // The line in the box is the mean :: It is the median
& 최솟값 3, 최댓값 20이면 범위는? :: 17 // Minimum 3, maximum 20. Range? :: 17
& Q1 이하인 자료는 약 몇 %? :: 25% // About what share is at or below Q1? :: 25%
& 2, 4, 6, 8의 Q1은? :: 3 // Q1 of 2, 4, 6, 8? :: 3
* 줄 세워 네 토막. 상자에는 가운데 50%가 들어 있다. // Sort and cut into quarters. The box holds the middle 50%.
# 산점도
~ 아이스크림이 많이 팔리는 날에는 물놀이 사고도 많아요. 그럼 아이스크림이 위험한 걸까요? 아니죠! 범인은 더운 날씨예요. // On days when more ice cream is sold there are more swimming accidents. Is ice cream dangerous? No! The culprit is hot weather.
~ 산점도는 두 가지가 함께 움직이는지 보여 주지만, 누가 원인인지는 말해 주지 않아요. // A scatter plot shows whether two things move together, but not which one is the cause.
= 점 하나가 한 사람 // One dot, one person
+ 가로축에 하나, 세로축에 다른 하나를 놓고 사람마다 점을 하나씩 찍어요. 공부 시간 3, 점수 70이면 점 (3, 70)! // Put one thing on each axis and mark a dot for each person. Studied 3 hours, scored 70? The dot (3, 70)!
@ gr; 0,9,0,8; p1,1.5; p2,2; p2.5,3.2; p3.5,3; p4,4.4; p5,4.6; p6,6; p7,5.8; p7.5,7 :: 오른쪽 위로 모인다 → 양의 상관관계 // Rising to the right → positive correlation
= 세 가지 모양 // Three patterns
% 모양 ; 이름 ; 예 / 오른쪽 위로 ; 양의 상관관계 ; 키와 신발 크기 / 오른쪽 아래로 ; 음의 상관관계 ; 산의 높이와 기온 / 흩어져 있다 ; 상관관계가 없다 ; 시력과 수학 점수 // pattern ; name ; example / rising right ; positive ; height and shoe size / falling right ; negative ; altitude and temperature / scattered ; none ; eyesight and maths marks
- 전체의 흐름이 위인지 아래인지 봐요. // See whether the trend is up or down.
- 한 직선에 가까이 모일수록 강한 상관관계예요. // The closer to a line, the stronger it is.
- 혼자 떨어진 점이 있으면 까닭을 생각해 봐요. // If a dot stands alone, ask why.
= 상관은 원인이 아니다 // Correlation is not cause
+ 두 가지가 함께 커진다면 가능성은 셋이에요. 하나가 원인이거나, 숨은 제3의 원인이 있거나, 그냥 우연이거나! // If two things grow together there are three possibilities: one causes the other, a hidden third thing causes both, or it is chance!
? 그림은 어떤 상관관계일까요? // What correlation does this show?
@ sp; 1,2/2,2.6/3,4/4,4.2/5,5.6/6,5.4/7,7
> 점들이 오른쪽 위로 모인다 || the dots rise to the right
> 양의 상관관계 || positive correlation
? 산의 높이와 기온은? // Altitude and temperature?
> 높이 올라갈수록 기온이 내려간다 || higher up it is colder
> 음의 상관관계 || negative correlation
? 신발 크기와 수학 점수의 산점도에서 초등학생 전체를 조사했더니 양의 상관이 나왔습니다. 발이 크면 수학을 잘할까요? // In a survey of all primary pupils, shoe size and maths marks correlate positively. Do big feet help with maths?
> 학년이 높을수록 발도 크고 배운 것도 많다 || older pupils have bigger feet and have learned more :: 숨은 원인은 나이 // The hidden cause is age
> 아니다. 원인이 아니다 || No, it is not the cause
? 중간고사 x점, 기말고사 y점의 산점도에서 직선 y = x 위쪽에 있는 점은 어떤 학생일까요? 두 점수의 평균이 80점 이상인 학생은 어떤 직선으로 찾을까요? // Midterm x and final y are plotted. Who lies above the line y = x? Which line finds those averaging 80 or more?
> y > x → 기말고사를 더 잘 본 학생 || y > x → those who did better in the final
> {x + y|2} ≥ 80 → x + y ≥ 160
> 직선 x + y = 160 과 그 위쪽 || the line x + y = 160 and above it
! 상관관계가 있으면 하나가 원인이다 :: 숨은 원인이나 우연일 수도 있다 // Correlation means one causes the other :: It may be a hidden cause or chance
! 직선이 가파를수록 강한 상관관계 :: 직선에 가까이 모일수록 강하다 // Steeper means stronger :: Closer to a line means stronger
! 음의 상관관계는 상관이 없다는 뜻이다 :: 반대로 움직이는 관계가 있다 // Negative means no correlation :: It means they move in opposite ways
& 자동차의 속력과 걸리는 시간은? :: 음의 상관관계 // Speed and travel time? :: Negative
& 점들이 동그랗게 흩어져 있으면? :: 상관관계가 없다 // Dots scattered in a round cloud? :: No correlation
& 책의 쪽수와 무게는? :: 양의 상관관계 // Pages and weight of books? :: Positive
* 위로 가면 양, 아래로 가면 음, 모일수록 강하다. 원인인지는 따로 따진다. // Up is positive, down negative, tighter is stronger. Cause is another question.`;
})(typeof window !== 'undefined' ? window : globalThis);
