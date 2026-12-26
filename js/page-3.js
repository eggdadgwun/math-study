/* 중3 핵심 정리 페이지 (1~2단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.g3u1 = `
# 제곱근의 뜻과 표현
~ 넓이가 9인 정사각형의 한 변은 3이에요. 그럼 넓이가 5인 정사각형의 한 변은? 2는 너무 작고 3은 너무 커요. 2.2? 2.23? 끝이 안 나요! // A square of area 9 has side 3. What about area 5? 2 is too small, 3 too big. 2.2? 2.23? It never ends!
~ 끝나지 않는 이 수에 이름을 붙인 기호가 √ 예요. √(5)라고 쓰면 단 두 글자로 정확한 값이 돼요. // The sign √ gives this endless number a name. Write √(5) and you have the exact value in two strokes.
= 제곱근이란 // What a square root is
+ 제곱해서 a가 되는 수를 a의 제곱근이라고 해요. 3^2 = 9, (−3)^2 = 9 이므로 9의 제곱근은 3과 −3, 두 개예요. // A square root of a is a number whose square is a. Since 3^2 = 9 and (−3)^2 = 9, the number 9 has two square roots, 3 and −3.
@ rc; √(5); √(5); 5 :: 넓이가 5인 정사각형의 한 변이 √(5) // A square of area 5 has side √(5)
% a ; a의 제곱근 ; 개수 / 양수 (예: 5) ; √(5), −√(5) ; 2개 / 0 ; 0 ; 1개 / 음수 (예: −4) ; 없다 ; 0개 // a ; square roots of a ; how many / positive (such as 5) ; √(5), −√(5) ; 2 / 0 ; 0 ; 1 / negative (such as −4) ; none ; 0
+ 음수의 제곱근이 없는 까닭은 양수든 음수든 제곱하면 절대로 음수가 되지 않기 때문이에요. // Negative numbers have none because no real number squared is ever negative.
= 말 한마디 차이 // One word makes the difference
$ 5의 제곱근 = ±√(5),  제곱근 5 = √(5) // the square roots of 5 = ±√(5),  the number √5 = √(5)
+ "5의 제곱근"은 제곱해서 5가 되는 수를 모두 찾으라는 말이고, "제곱근 5"는 기호 √(5)를 읽은 말이라 양수 하나예요. // “The square roots of 5” asks for every number whose square is 5. “Root 5” just reads the sign √(5), which means the positive one alone.
- √ 안의 수가 어떤 수의 제곱이면 √ 를 벗겨요. √(49) = 7 // If the number inside is a perfect square, take the sign off: √(49) = 7
- 복잡하면 먼저 간단히 해요. √(81) = 9 // Simplify first: √(81) = 9
- 그다음 "제곱근"을 구하는지 "값"을 구하는지 확인해요. // Then check whether you are asked for the value or for its square roots.
? 49의 제곱근을 모두 구하세요. // Find all square roots of 49.
> 7^2 = 49,  (-7)^2 = 49 :: 제곱해서 49가 되는 수를 찾는다 // Look for numbers whose square is 49
> 7, -7
? √(49) 의 값은? // What is the value of √(49)?
> √(49)는 49의 제곱근 가운데 양수 || √(49) is the positive square root of 49
> 7 :: −7은 −√(49)라고 쓴다 // −7 is written −√(49)
? √(81) 의 제곱근은? // What are the square roots of √(81)?
> √(81) = 9 :: 먼저 간단히 한다 // Simplify first
> 9의 제곱근 = 3, -3 || square roots of 9 = 3, -3 :: 한 번 더 제곱근을 찾는다 // Take square roots once more
? 가로 5, 세로 4인 직사각형과 넓이가 같은 정사각형의 한 변의 길이를 구하세요. // Find the side of a square with the same area as a 5 by 4 rectangle.
> 5 × 4 = 20
> x^2 = 20 :: 한 변을 x라 한다 // Let the side be x
> x = √(20) :: 길이이므로 양수만 // A length, so only the positive root
! √(49) = ±7 :: √ 는 양수 하나만 뜻한다. √(49) = 7 // √(49) = ±7 :: The sign √ means the positive root only: 7
! √(81) 의 제곱근은 ±9 이다 :: √(81) = 9 이므로 9의 제곱근 ±3 // The square roots of √(81) are ±9 :: √(81) = 9, whose square roots are ±3
! −4의 제곱근은 −2이다 :: (−2)^2 = 4 이다. 음수의 제곱근은 없다 // A square root of −4 is −2 :: (−2)^2 = 4; negative numbers have none
& 64의 제곱근은? :: 8, −8 // Square roots of 64? :: 8 and −8
& 제곱근 64는? :: 8 // Value of √(64)? :: 8
& 넓이가 7인 정사각형의 한 변은? :: √(7) // Side of a square of area 7? :: √(7)
* a의 제곱근은 ±√(a) 두 개, √(a)는 그중 양수 하나. // a has two square roots ±√(a); the sign √(a) means the positive one.
# 제곱근의 성질
~ 제곱하고 다시 제곱근을 씌우면 원래 수로 돌아올까요? −7을 넣어 보세요. 제곱하면 49, 제곱근을 씌우면 7. 어, 마이너스가 사라졌다! // Square a number, then take the root: do you get back where you began? Try −7. Squared it is 49, and the root is 7. The minus has vanished!
~ √ 는 "양수만 나오는 출구"예요. 이 성질 하나가 시험에 가장 많이 나와요. // √ is an exit that only lets non-negative numbers out. No property is tested more often.
= 네 가지 계산 // Four calculations
% 식 ; 값 ; 까닭 / (√(7))^2 ; 7 ; 제곱해서 7이 되는 수를 제곱했다 / (−√(7))^2 ; 7 ; 음수의 제곱은 양수 / √(7^2) ; 7 ; √(49) = 7 / √((−7)^2) ; 7 ; 역시 √(49) // expression ; value ; why / (√(7))^2 ; 7 ; we square the number whose square is 7 / (−√(7))^2 ; 7 ; a negative squared is positive / √(7^2) ; 7 ; √(49) = 7 / √((−7)^2) ; 7 ; again √(49)
= 문자가 있을 때 // With letters
$ √(a^2) = ∣a∣
@ nl; -8; 8; 4; c-7; c7; t-7:−7; t7:7 :: −7도 7도 0에서의 거리는 7 // Both −7 and 7 are 7 away from 0
- √ 안의 제곱을 벗길 식(괄호 안)을 확인해요. // See what is being squared.
- 그 식이 양수인지 음수인지 판단해요. // Decide whether it is positive or negative.
- 양수면 그대로, 음수면 −를 붙여 꺼내요. // If positive, bring it out as it is; if negative, bring it out with a minus sign.
+ "−를 붙인다"는 음수를 만든다는 뜻이 아니에요. a = −7 이면 −a = 7, 오히려 양수가 되는 거예요! // Adding a minus does not make it negative. If a = −7 then −a = 7, which is positive!
= 자연수가 되려면 // Making a root a whole number
+ √(12x)가 자연수가 되려면 12x가 어떤 수의 제곱이어야 해요. 12 = 2^2 × 3 에서 3이 짝이 없으니 x = 3이 가장 작은 답이에요. // For √(12x) to be whole, 12x must be a perfect square. In 12 = 2^2 × 3 the 3 has no partner, so the smallest x is 3.
? √((−5)^2) 의 값은? // What is √((−5)^2)?
> (-5)^2 = 25
> √(25) = 5 :: 결과는 언제나 0 이상 // The result is never negative
? a < 0 일 때 √(a^2) + ∣a∣ 를 간단히 하세요. // Simplify √(a^2) + ∣a∣ when a < 0.
> √(a^2) = -a :: a가 음수이므로 −를 붙여 꺼낸다 // a is negative, so it comes out with a minus
> ∣a∣ = -a
> -a + (-a) = -2a
^ a = −3 을 넣으면 3 + 3 = 6, −2 × (−3) = 6. 맞아요! // With a = −3: 3 + 3 = 6 and −2 × (−3) = 6. Correct!
? 1 < x < 4 일 때 √((x − 1)^2) + √((x − 4)^2) 는? // For 1 < x < 4, simplify √((x − 1)^2) + √((x − 4)^2).
> x - 1 > 0 → √((x - 1)^2) = x - 1 :: 양수는 그대로 // Positive: as it is
> x - 4 < 0 → √((x - 4)^2) = -(x - 4) = 4 - x :: 음수는 −를 붙여서 // Negative: with a minus
> (x - 1) + (4 - x) = 3 :: x가 사라진다! // x disappears!
? √(60x) 가 자연수가 되는 가장 작은 자연수 x는? // Find the smallest natural number x making √(60x) a whole number.
> 60 = 2^2 × 3 × 5
> x = 3 × 5 = 15 :: 짝이 없는 3과 5에 짝을 준다 // Give the lonely 3 and 5 a partner
> √(60 × 15) = √(900) = 30
! √((−5)^2) = −5 :: √ 의 값은 음수가 될 수 없다. 5 // √((−5)^2) = −5 :: A root is never negative: 5
! √(a^2) = a 라고 언제나 쓴다 :: a가 음수이면 −a // Always write √(a^2) = a :: If a is negative it is −a
! −√(3^2) = 3 :: 마이너스가 √ 밖에 있으면 그대로 남는다. −3 // −√(3^2) = 3 :: A minus outside stays: −3
& (−√(11))^2 은? :: 11 // (−√(11))^2? :: 11
& x > 2 일 때 √((2 − x)^2) 는? :: x − 2 // √((2 − x)^2) for x > 2? :: x − 2
& √(18x)가 자연수가 되는 가장 작은 x는? :: 2 // Smallest x making √(18x) whole? :: 2
* √(a^2) = ∣a∣. 안이 음수면 −를 붙여 꺼낸다. // √(a^2) = ∣a∣. If the inside is negative, bring it out with a minus.
# 크기 비교
~ 4와 √(15), 누가 더 클까요? 하나는 맨몸, 하나는 √ 우산을 썼어요. 공평하게 비교하려면 둘 다 우산을 씌우면 돼요! // Which is larger, 4 or √(15)? One stands bare, the other under a √ umbrella. To compare fairly, put both under the umbrella!
~ 4 = √(16) 이니까 √(15)보다 아주 조금 커요. // 4 = √(16), so it is just a little larger than √(15).
= 원리 // The idea
$ 0 < a < b → √(a) < √(b)
+ 넓이가 큰 정사각형이 한 변도 길어요. 그래서 √ 안의 수만 비교하면 돼요. // A square with larger area has a longer side. So just compare the numbers inside.
@ nl; 2; 5; 1; c2.236; c3.162; c3.873; t2.236:√(5); t3.162:√(10); t3.873:√(15) :: √(5), √(10), √(15) 의 자리 // Where √(5), √(10) and √(15) sit
= 세 가지 방법 // Three methods
% 언제 ; 방법 ; 예 / 수 하나와 근호 하나 ; 모두 √ 안으로 ; 3 = √(9) < √(10) / 양수끼리 ; 각각 제곱 ; (2√(3))^2 = 12 < 13 = (√(13))^2 / 더하기 빼기가 있을 때 ; 빼서 부호 보기 ; (√(5) + 1) − 3 = √(5) − 2 > 0 // when ; method ; example / a number and a root ; put both under √ ; 3 = √(9) < √(10) / two positives ; square both ; (2√(3))^2 = 12 < 13 = (√(13))^2 / sums and differences ; subtract and see the sign ; (√(5) + 1) − 3 = √(5) − 2 > 0
= 음수는 거꾸로 // Negatives turn around
+ √(2) < √(3) 이지만 −√(2) > −√(3) 이에요. 0에서 더 먼 쪽이 작아지니까요. // √(2) < √(3), but −√(2) > −√(3): the one farther from 0 is smaller.
= 어느 두 정수 사이? // Between which integers?
- 안의 수를 사이에 두는 제곱수 두 개를 찾아요. 16 < 20 < 25 // Find the squares on each side: 16 < 20 < 25
- √ 를 씌워요. 4 < √(20) < 5 // Take roots: 4 < √(20) < 5
- 더 자세히 알고 싶으면 4.4^2 = 19.36, 4.5^2 = 20.25 처럼 좁혀 가요. // To go finer, squeeze: 4.4^2 = 19.36, 4.5^2 = 20.25.
? 4와 √(15) 의 크기를 비교하세요. // Compare 4 and √(15).
> 4 = √(16) :: √ 안으로 넣는다 // Put it under the root
> √(16) > √(15) → 4 > √(15)
? √(20) 은 어떤 두 자연수 사이에 있을까요? // Between which natural numbers is √(20)?
> 16 < 20 < 25
> 4 < √(20) < 5 :: √(16) = 4, √(25) = 5
? √(5) + 1 과 3 의 크기를 비교하세요. // Compare √(5) + 1 and 3.
> (√(5) + 1) - 3 = √(5) - 2 :: 빼 본다 // Subtract
> √(5) > √(4) = 2 → √(5) - 2 > 0
> √(5) + 1 > 3 :: 뺀 값이 양수이면 앞이 크다 // Positive difference: the first is larger
? 3 < √(2x) < 5 를 만족하는 자연수 x는 모두 몇 개일까요? // How many natural numbers x satisfy 3 < √(2x) < 5?
> 9 < 2x < 25 :: 모두 양수이므로 각각 제곱한다 // All positive, so square each part
> 4.5 < x < 12.5
> 5, 6, 7, …, 12 → 8개 || 5, 6, 7, …, 12 → 8 of them :: 12 − 5 + 1 = 8
! 15 > 4 이므로 √(15) > 4 :: 둘 다 √ 안으로 넣고 비교한다. √(15) < √(16) // 15 > 4, so √(15) > 4 :: Put both under a root first: √(15) < √(16)
! −√(7) > −√(5) :: 음수는 거꾸로. −√(7) < −√(5) // −√(7) > −√(5) :: Negatives reverse: −√(7) < −√(5)
! 0.5 > √(0.5) :: 0.5 = √(0.25) 이므로 √(0.5)가 더 크다 // 0.5 > √(0.5) :: 0.5 = √(0.25), so √(0.5) is larger
& 6과 √(35) 중 큰 것은? :: 6 // Larger: 6 or √(35)? :: 6
& √(50)은 어떤 두 자연수 사이? :: 7과 8 // √(50) lies between? :: 7 and 8
& 2√(5)와 √(19)는? :: √(20) > √(19) 이므로 2√(5) // 2√(5) or √(19)? :: √(20) > √(19), so 2√(5)
* 모두 √ 안으로 넣거나, 제곱하거나, 빼 본다. // Put both under √, square them, or subtract.
# 무리수와 실수
~ 수직선 위에 분수를 모두 찍으면 빈틈이 없을 것 같죠? 그런데 √(2)의 자리는 텅 비어 있어요. 분수로는 절대 닿을 수 없는 구멍이에요! // Mark every fraction on the number line and surely there are no gaps? Yet the spot for √(2) stays empty, a hole no fraction can ever reach!
~ 그 구멍을 메우는 수가 무리수, 다 메워진 선이 실수예요. // Irrational numbers fill those holes, and the completed line is the real numbers.
= 수의 가족 // The family of numbers
% 이름 ; 특징 ; 예 / 유리수 ; 분수로 쓸 수 있다 ; 3, −{1|2}, 0.25, 0.333… / 무리수 ; 분수로 쓸 수 없다 ; √(2), π, 0.1010010001… / 실수 ; 유리수와 무리수를 합친 것 ; 수직선 위의 모든 수 // name ; feature ; examples / rational ; can be a fraction ; 3, −{1|2}, 0.25, 0.333… / irrational ; cannot be a fraction ; √(2), π, 0.1010010001… / real ; rational and irrational together ; every point of the line
+ 소수로 보면 더 쉬워요. 끝나거나 되풀이되면 유리수, 끝나지도 되풀이되지도 않으면 무리수예요. // Decimals make it clear: ending or repeating is rational; neither is irrational.
= √(2)를 수직선에 옮기기 // Placing √(2) on the line
@ gr; -1.8,2.2,-1.6,1.6; G0,0,1,1; G1,0,1,1; O0,0,1.41421,1.41421; p1,1,(1,1); p1.41421,0 :: 정사각형의 대각선 √(2)를 컴퍼스로 내려놓는다 // Swing the diagonal √(2) of a unit square down with a compass
- 한 변이 1인 정사각형의 대각선을 그어요. 1^2 + 1^2 = 2 이므로 길이는 √(2)예요. // Draw the diagonal of a unit square: 1^2 + 1^2 = 2, so its length is √(2).
- 0에 컴퍼스 침을 꽂고 대각선만큼 벌려요. // Put the compass point at 0 and open it to the diagonal.
- 빙글 돌려 수직선과 만나는 점이 √(2)와 −√(2)! // Swing it to the line: there are √(2) and −√(2)!
= 정수 부분과 소수 부분 // Whole part and decimal part
$ (소수 부분) = (수) − (정수 부분) // decimal part = number − whole part
+ √(10) = 3.162… 이면 정수 부분은 3, 소수 부분은 0.162…. 끝없는 소수라 다 쓸 수 없으니 √(10) − 3 이라고 정확히 써요. // √(10) = 3.162… has whole part 3 and decimal part 0.162…. We cannot write it all, so we write it exactly as √(10) − 3.
? √(16), √(7), 0.333…, π 가운데 무리수는? // Which are irrational: √(16), √(7), 0.333…, π?
> √(16) = 4,  0.333… = {1|3} :: 이 둘은 유리수 // These two are rational
> √(7), π :: 끝나지도 되풀이되지도 않는다 // They neither end nor repeat
? 한 변이 1인 정사각형의 대각선을 수직선에 옮기면 0에서 얼마나 떨어질까요? // The diagonal of a unit square is moved to the number line from 0. How far does it reach?
> 1^2 + 1^2 = 2
> √(2) :: 약 1.414 // About 1.414
? √(10) 의 정수 부분과 소수 부분은? // Find the whole and decimal parts of √(10).
> 9 < 10 < 16 → 3 < √(10) < 4
> 정수 부분 3 || whole part 3
> 소수 부분 √(10) - 3 || decimal part √(10) - 3
? 5 − √(3) 의 정수 부분 a와 소수 부분 b를 구하세요. // Find the whole part a and decimal part b of 5 − √(3).
> 1 < √(3) < 2
> -2 < -√(3) < -1 :: −를 붙이면 순서가 뒤집힌다 // A minus reverses the order
> 3 < 5 - √(3) < 4 → a = 3
> b = (5 - √(3)) - 3 = 2 - √(3)
^ √(3)이 약 1.732이므로 5 − √(3)은 약 3.268, b는 약 0.268. 맞아요! // √(3) is about 1.732, so 5 − √(3) is about 3.268 and b about 0.268. Correct!
! √ 가 있으면 무조건 무리수이다 :: √(9) = 3 은 유리수 // Anything with √ is irrational :: √(9) = 3 is rational
! 끝없는 소수는 모두 무리수이다 :: 0.333…처럼 되풀이되면 유리수 // Every endless decimal is irrational :: Repeating ones like 0.333… are rational
! 5 − √(3) 의 정수 부분은 5 − 1 = 4 :: 범위를 다시 구해야 한다. 3 // Whole part of 5 − √(3) is 5 − 1 = 4 :: Work out the range again: it is 3
& √({4|9})는 유리수? 무리수? :: 유리수 {2|3} // √({4|9}): rational or not? :: Rational, {2|3}
& √(30)의 소수 부분은? :: √(30) − 5 // Decimal part of √(30)? :: √(30) − 5
& 두 무리수의 합은 언제나 무리수? :: 아니다. √(2) + (−√(2)) = 0 // Is the sum of two irrationals always irrational? :: No: √(2) + (−√(2)) = 0
* 끝나지도 되풀이되지도 않으면 무리수. 유리수와 합치면 실수. // Neither ending nor repeating: irrational. Together with the rationals: the real numbers.
# 곱셈, 나눗셈, 유리화
~ √(72)라는 덩치 큰 수, 알고 보면 6√(2)예요. 짐 속에 숨은 제곱수를 꺼내면 가벼워지거든요. // The bulky √(72) is just 6√(2). Take out the hidden square and it becomes light.
~ 그리고 분모에 앉은 √ 를 내보내는 마술, 유리화까지! // And then rationalizing: the trick that moves √ out of the denominator!
= 곱하기와 나누기 // Multiplying and dividing
$ √(a) × √(b) = √(ab),  √(a) ÷ √(b) = √({a|b})
+ 근호끼리는 안의 수끼리, 밖의 수는 밖의 수끼리 계산해요. 2√(3) × 5√(2) = 10√(6) // Work inside with inside and outside with outside: 2√(3) × 5√(2) = 10√(6)
= 꺼내기와 넣기 // Taking out and putting in
$ √(a^2 × b) = a√(b)  (a > 0, b > 0)
- 안의 수를 소인수분해해요. 72 = 2^3 × 3^2 // Factor the inside: 72 = 2^3 × 3^2
- 짝이 되는 것을 묶어요. 72 = (2 × 3)^2 × 2 // Pair the factors: 72 = (2 × 3)^2 × 2
- 짝은 하나씩 밖으로, 남은 것은 안에. 6√(2) // Each pair sends one out; leftovers stay: 6√(2)
@ tb; √(8),√(12),√(18),√(20),√(45),√(50),√(72)/2√(2),2√(3),3√(2),2√(5),3√(5),5√(2),6√(2) :: 자주 나오는 변신 // Common makeovers
= 분모의 유리화 // Rationalizing
% 분모 ; 곱하는 것 ; 결과 / √(a) ; √(a) ; 분모가 a / √(a) + b ; √(a) − b ; 분모가 a − b^2 / √(a) − √(b) ; √(a) + √(b) ; 분모가 a − b // denominator ; multiply by ; result / √(a) ; √(a) ; denominator a / √(a) + b ; √(a) − b ; denominator a − b^2 / √(a) − √(b) ; √(a) + √(b) ; denominator a − b
+ 위아래에 같은 수를 곱하는 것은 1을 곱하는 것! 모습만 바뀌고 값은 그대로예요. // Multiplying top and bottom by the same number is multiplying by 1: new look, same value.
? √(72) 를 a√(b) 꼴로 나타내세요. // Write √(72) as a√(b).
> 72 = 36 × 2 :: 가장 큰 제곱수를 찾는다 // Find the largest square factor
> √(36 × 2) = 6√(2)
? {6|√(3)} 의 분모를 유리화하세요. // Rationalize {6|√(3)}.
> {6 × √(3)|√(3) × √(3)} :: 위아래에 √(3)을 곱한다 // Multiply top and bottom by √(3)
> = {6√(3)|3} = 2√(3) :: 6과 3을 약분한다 // Cancel 6 and 3
? {1|√(5) − 2} 의 분모를 유리화하세요. // Rationalize {1|√(5) − 2}.
> {√(5) + 2|(√(5) − 2)(√(5) + 2)} :: 부호가 반대인 √(5) + 2 를 곱한다 // Multiply by √(5) + 2, with the opposite sign
> (√(5) - 2)(√(5) + 2) = 5 - 4 = 1 :: 합과 차의 곱 = 제곱의 차 // Sum times difference = difference of squares
> √(5) + 2
? √(2) = 1.414 로 계산할 때 {3|√(2)} 의 값을 구하세요. // Using √(2) = 1.414, find {3|√(2)}.
> {3|√(2)} = {3√(2)|2} :: 1.414로 나누기보다 유리화가 훨씬 쉽다 // Far easier than dividing by 1.414
> 3 × 1.414 = 4.242
> 4.242 ÷ 2 = 2.121
! √(18) = 9√(2) :: 9는 3^2 이므로 3만 나온다. 3√(2) // √(18) = 9√(2) :: 9 is 3^2, so only 3 comes out: 3√(2)
! {1|√(5) − 2} 에 √(5) 만 곱한다 :: 분모에 √ 가 남는다. √(5) + 2 를 곱한다 // Multiply {1|√(5) − 2} by √(5) only :: A root remains; use √(5) + 2
! −3√(2) = √(−18) :: 음수는 √ 안으로 넣지 않는다. −√(18) // −3√(2) = √(−18) :: A minus stays outside: −√(18)
& √(48)은? :: 4√(3) // √(48)? :: 4√(3)
& {10|√(5)}은? :: 2√(5) // {10|√(5)}? :: 2√(5)
& √(6) × √(3)은? :: √(18) = 3√(2) // √(6) × √(3)? :: √(18) = 3√(2)
* 제곱인 인수는 밖으로. 분모의 √ 는 위아래에 같은 수를 곱해 없앤다. // Squares come out. Clear a root below by multiplying top and bottom alike.
# 덧셈과 뺄셈
~ 사과 3개 + 사과 5개 = 사과 8개. 그럼 √(2) 3개 + √(2) 5개는? √(2) 8개! √ 덧셈은 과일 세기와 똑같아요. // 3 apples + 5 apples = 8 apples. So 3 of √(2) + 5 of √(2)? 8 of √(2)! Adding roots is counting fruit.
~ 하지만 √(2)와 √(3)은 사과와 배예요. 합쳐서 √(5)라는 새 과일이 되지 않아요! // But √(2) and √(3) are apples and pears. They do not merge into a new fruit called √(5)!
= 같은 것끼리만 // Only like with like
$ m√(a) + n√(a) = (m + n)√(a)
@ bar; 3:√(2) × 3; 5:√(2) × 5 :: 같은 길이 √(2)를 이어 붙이면 8개 // Join pieces of the same length √(2): 8 of them
+ √(9) + √(16) = 3 + 4 = 7 인데 √(25) = 5 예요. 그래서 √(a) + √(b) 는 √(a + b)가 될 수 없어요. // √(9) + √(16) = 3 + 4 = 7, yet √(25) = 5. So √(a) + √(b) cannot be √(a + b).
= 달라 보여도 같은 가족 // Relatives in disguise
- 먼저 √ 안의 제곱수를 모두 꺼내요. √(12) = 2√(3), √(27) = 3√(3) // First take out all squares: √(12) = 2√(3), √(27) = 3√(3)
- 분모에 √ 가 있으면 유리화해요. // Rationalize any root below.
- 안의 수가 같은 것끼리 모아요. // Collect equal roots.
= 분배법칙 // Expanding
$ √(a)(√(b) + √(c)) = √(ab) + √(ac)
+ 곱하기, 나누기를 먼저 하고 더하기, 빼기를 나중에 하는 순서도 그대로예요. // Multiply and divide first, add and subtract later, just as always.
? 3√(2) + 5√(2) − √(2) 는? // 3√(2) + 5√(2) − √(2)?
> (3 + 5 - 1)√(2) :: √(2)는 1√(2) // √(2) means 1√(2)
> 7√(2)
? √(12) + √(27) 은? // √(12) + √(27)?
> √(12) = 2√(3),  √(27) = 3√(3) :: 제곱수 4와 9를 꺼낸다 // Take out the squares 4 and 9
> 2√(3) + 3√(3) = 5√(3)
? √(8) + {4|√(2)} − √(18) 은? // √(8) + {4|√(2)} − √(18)?
> √(8) = 2√(2),  √(18) = 3√(2)
> {4|√(2)} = {4√(2)|2} = 2√(2) :: 유리화 // Rationalize
> 2√(2) + 2√(2) - 3√(2) = √(2)
? √(3)(√(6) − 2) + 4√(3) − √(2) 를 간단히 하세요. // Simplify √(3)(√(6) − 2) + 4√(3) − √(2).
> √(18) - 2√(3) + 4√(3) - √(2) :: 괄호를 먼저 푼다 // Expand first
> 3√(2) - 2√(3) + 4√(3) - √(2) :: √(18) = 3√(2)
> 2√(2) + 2√(3) :: 더는 합칠 수 없다 // These cannot be merged further
! √(2) + √(3) = √(5) :: 약 1.41 + 1.73 = 3.14 이고 √(5)는 약 2.24 // √(2) + √(3) = √(5) :: About 1.41 + 1.73 = 3.14, but √(5) is about 2.24
! 5√(3) − √(3) = 5 :: √(3)은 1개이므로 4√(3) // 5√(3) − √(3) = 5 :: √(3) is one of them: 4√(3)
! 3 + 2√(2) = 5√(2) :: 3에는 √(2)가 없어 합칠 수 없다 // 3 + 2√(2) = 5√(2) :: The 3 has no √(2), so they stay apart
& √(50) − √(8)은? :: 5√(2) − 2√(2) = 3√(2) // √(50) − √(8)? :: 5√(2) − 2√(2) = 3√(2)
& √(20) + √(5)는? :: 3√(5) // √(20) + √(5)? :: 3√(5)
& √(2)(√(8) + 1)은? :: 4 + √(2) // √(2)(√(8) + 1)? :: 4 + √(2)
* 먼저 a√(b) 꼴로 줄이고, √ 안이 같은 것끼리만 모은다. // Simplify to a√(b), then collect only equal roots.`;

  W.g3u2 = `
# 곱셈 공식
~ 42 × 38을 3초 만에 암산하는 친구가 있어요. 비밀은 (40 + 2)(40 − 2) = 1600 − 4 = 1596. 곱셈 공식을 아는 거예요! // A friend works out 42 × 38 in three seconds. The secret: (40 + 2)(40 − 2) = 1600 − 4 = 1596. That is a special product!
~ 공식은 네 개뿐이고, 모두 그림 하나로 설명돼요. // There are only four, and one picture explains them all.
= 전개의 기본 // The basic expansion
$ (a + b)(c + d) = ac + ad + bc + bd
+ 가로 a + b, 세로 c + d 인 직사각형을 네 조각으로 자른 것이에요. 조각을 하나도 빠뜨리지 않으면 돼요. // It is a rectangle a + b by c + d cut into four pieces. Just do not lose a piece.
@ tb; ×,a,b/c,ac,bc/d,ad,bd :: 곱셈 표의 네 칸을 모두 더한다 // Add all four boxes
= 네 공식 // The four formulas
% 이름 ; 공식 ; 기억할 점 / 합의 제곱 ; (a + b)^2 = a^2 + 2ab + b^2 ; ab가 두 번 / 차의 제곱 ; (a − b)^2 = a^2 − 2ab + b^2 ; 끝은 +b^2 / 합과 차의 곱 ; (a + b)(a − b) = a^2 − b^2 ; 가운데가 사라진다 / x가 있는 곱 ; (x + a)(x + b) = x^2 + (a + b)x + ab ; 합과 곱 // name ; formula ; remember / square of a sum ; (a + b)^2 = a^2 + 2ab + b^2 ; ab twice / square of a difference ; (a − b)^2 = a^2 − 2ab + b^2 ; ends in +b^2 / sum times difference ; (a + b)(a − b) = a^2 − b^2 ; the middle vanishes / with x ; (x + a)(x + b) = x^2 + (a + b)x + ab ; sum and product
$ (ax + b)(cx + d) = acx^2 + (ad + bc)x + bd
= 고르는 방법 // Which one?
- 똑같은 괄호가 두 번 → 제곱 공식 // The same bracket twice → a square
- 부호만 다른 괄호 → 제곱의 차 // Same terms, one opposite sign → difference of squares
- 그 밖에는 네 번 곱하고 가운데를 모으기 // Otherwise multiply four times and collect the middle
? (x + 5)^2 을 전개하세요. // Expand (x + 5)^2.
@ rc; x + 5; x + 5; (x + 5)^2
> x^2 + 2 × x × 5 + 5^2 :: (a + b)^2 에 a = x, b = 5 // Use (a + b)^2 with a = x, b = 5
> x^2 + 10x + 25
? (3x − 2)(3x + 2) 를 전개하세요. // Expand (3x − 2)(3x + 2).
> (3x)^2 - 2^2 :: 합과 차의 곱 // Sum times difference
> 9x^2 - 4 :: 3도 제곱한다 // Square the 3 too
? (2x − 1)(x + 4) 를 전개하세요. // Expand (2x − 1)(x + 4).
> 2x^2 + 8x - x - 4 :: 네 번 곱한다 // Four products
> 2x^2 + 7x - 4 :: 가운데를 모은다 // Collect the middle
? (x + 2y − 3)(x + 2y + 3) 을 전개하세요. // Expand (x + 2y − 3)(x + 2y + 3).
> A = x + 2y → (A - 3)(A + 3) :: 똑같은 부분을 한 글자로 본다 // Treat the common part as one letter
> = A^2 - 9
> = (x + 2y)^2 - 9 :: A를 되돌린다 // Put A back
> = x^2 + 4xy + 4y^2 - 9
! (x + 5)^2 = x^2 + 25 :: 가운데 10x 가 빠졌다 // (x + 5)^2 = x^2 + 25 :: The middle 10x is missing
! (x − 3)^2 = x^2 − 6x − 9 :: (−3)^2 = 9 이므로 +9 // (x − 3)^2 = x^2 − 6x − 9 :: (−3)^2 = 9, so +9
! (3x + 2)(3x − 2) = 3x^2 − 4 :: (3x)^2 = 9x^2 // (3x + 2)(3x − 2) = 3x^2 − 4 :: (3x)^2 = 9x^2
& (x − 7)^2은? :: x^2 − 14x + 49 // (x − 7)^2? :: x^2 − 14x + 49
& (x + 3)(x − 8)은? :: x^2 − 5x − 24 // (x + 3)(x − 8)? :: x^2 − 5x − 24
& (−a + b)^2과 같은 것은? :: (a − b)^2 // (−a + b)^2 equals? :: (a − b)^2
* 제곱에는 2ab, 합과 차의 곱은 a^2 − b^2. // Squares carry 2ab; sum times difference is a^2 − b^2.
# 수의 계산에 이용
~ 계산기 없이 99 × 101? 1초면 9999! 마술사가 아니라 곱셈 공식을 아는 사람이에요. // 99 × 101 without a calculator? One second: 9999! Not a magician, just someone who knows a formula.
~ 친구에게 먼저 문제를 내고 놀라게 해 보세요. // Try it on a friend and enjoy the look on their face.
= 쉬운 수로 바꾸기 // Move to an easy number
% 문제 ; 바꾸기 ; 답 / 102^2 ; (100 + 2)^2 = 10000 + 400 + 4 ; 10404 / 98^2 ; (100 − 2)^2 = 10000 − 400 + 4 ; 9604 / 99 × 101 ; (100 − 1)(100 + 1) = 10000 − 1 ; 9999 // problem ; rewrite ; answer / 102^2 ; (100 + 2)^2 = 10000 + 400 + 4 ; 10404 / 98^2 ; (100 − 2)^2 = 10000 − 400 + 4 ; 9604 / 99 × 101 ; (100 − 1)(100 + 1) = 10000 − 1 ; 9999
- 두 수의 한가운데가 딱 떨어지는 수인지 봐요. // See whether the two numbers have an easy middle.
- 그렇다면 (가운데)^2 − (차이)^2 // If so: (middle)^2 − (distance)^2
- 제곱이면 가까운 쉬운 수에서 더하거나 빼요. // For a square, step from the nearest easy number.
= 거꾸로 쓰기 // Using it backwards
$ 75^2 − 25^2 = (75 + 25)(75 − 25) = 100 × 50 = 5000
+ 넓이의 차를 하나하나 제곱하지 않고 한 번의 곱셈으로 구했어요. // One multiplication replaces two squarings and a subtraction.
= 합과 곱만 알아도 // Knowing only the sum and product
$ x^2 + y^2 = (x + y)^2 − 2xy
$ (x − y)^2 = (x + y)^2 − 4xy
+ x와 y를 따로 구하지 않아도 돼요. (x + y)^2 속에는 x^2 + y^2 말고 2xy가 더 들어 있으니 빼 주면 돼요. // No need to find x and y. (x + y)^2 contains 2xy more than x^2 + y^2, so subtract it.
? 103 × 97 을 쉽게 계산하세요. // Work out 103 × 97 the easy way.
> (100 + 3)(100 - 3) :: 가운데가 100 // The middle is 100
> 10000 - 9 = 9991
? 99^2 을 쉽게 계산하세요. // Work out 99^2 the easy way.
> (100 - 1)^2 = 10000 - 200 + 1
> 9801
? x + y = 7, xy = 10 일 때 x^2 + y^2 은? // If x + y = 7 and xy = 10, find x^2 + y^2.
> x^2 + y^2 = (x + y)^2 - 2xy
> 7^2 - 2 × 10 = 29
^ x = 5, y = 2 로 확인: 25 + 4 = 29 // Check with x = 5, y = 2: 25 + 4 = 29
? x + {1|x} = 4 일 때 x^2 + {1|x^2} 의 값은? // If x + {1|x} = 4, find x^2 + {1|x^2}.
> (x + {1|x})^2 = x^2 + 2 × x × {1|x} + {1|x^2}
> = x^2 + 2 + {1|x^2} :: x × {1|x} = 1 이라 가운데가 2 // x × {1|x} = 1, so the middle is 2
> x^2 + {1|x^2} = 4^2 - 2 = 14
! 102^2 = 10004 :: 가운데 2 × 100 × 2 = 400 을 빠뜨렸다. 10404 // 102^2 = 10004 :: The middle 2 × 100 × 2 = 400 is missing: 10404
! 98^2 = 10000 − 4 :: (100 − 2)^2 은 제곱의 차가 아니다. 9604 // 98^2 = 10000 − 4 :: (100 − 2)^2 is not a difference of squares: 9604
! x^2 + y^2 = (x + y)^2 :: 2xy를 빼야 한다 // x^2 + y^2 = (x + y)^2 :: Subtract 2xy
& 52 × 48은? :: 2500 − 4 = 2496 // 52 × 48? :: 2500 − 4 = 2496
& 65^2 − 35^2은? :: 100 × 30 = 3000 // 65^2 − 35^2? :: 100 × 30 = 3000
& x + y = 5, xy = 6이면 (x − y)^2은? :: 25 − 24 = 1 // x + y = 5, xy = 6: (x − y)^2? :: 25 − 24 = 1
* 쉬운 수에서 조금 더하고 빼고, x^2 + y^2 = (x + y)^2 − 2xy. // Step from an easy number, and x^2 + y^2 = (x + y)^2 − 2xy.
# 인수분해의 순서
~ 레고로 만든 성을 보고 "어떤 블록으로 만들었지?" 하고 거꾸로 분해하는 것, 그게 인수분해예요. // Look at a Lego castle and ask which blocks built it: that is factoring.
~ 무작정 뜯지 말고 순서대로! 순서만 지키면 못 푸는 문제가 확 줄어요. // Do not pull at random. Follow the order and few problems will beat you.
= 전개의 반대 // The reverse of expanding
$ x^2 + 5x + 6 ⇄ (x + 2)(x + 3)
+ 왼쪽에서 오른쪽은 인수분해(곱으로), 오른쪽에서 왼쪽은 전개(합으로)예요. // Left to right is factoring (into a product); right to left is expanding (into a sum).
= 네 단계 // Four steps
- 공통인수를 가장 먼저 묶어요. 6x^2 − 9x = 3x(2x − 3) // First take out any common factor: 6x^2 − 9x = 3x(2x − 3)
- 항이 두 개면 제곱의 차인지 봐요. x^2 − 25 // Two terms: is it a difference of squares? x^2 − 25
- 항이 세 개면 완전제곱식인지, 합과 곱으로 찾는지 봐요. // Three terms: perfect square, or sum and product?
- 괄호 안이 더 나누어지는지 다시 확인해요. // Check whether any bracket factors further.
% 모양 ; 인수분해 / ma + mb ; m(a + b) / a^2 − b^2 ; (a + b)(a − b) / a^2 + 2ab + b^2 ; (a + b)^2 / a^2 − 2ab + b^2 ; (a − b)^2 // shape ; factors / ma + mb ; m(a + b) / a^2 − b^2 ; (a + b)(a − b) / a^2 + 2ab + b^2 ; (a + b)^2 / a^2 − 2ab + b^2 ; (a − b)^2
= 확인은 전개로 // Check by expanding
+ 답을 다시 전개해서 처음 식이 나오면 100점! 인수분해는 스스로 채점할 수 있는 문제예요. // Expand your answer; if the first expression returns, full marks! You can grade factoring yourself.
@ rc; x + 3; x + 2; x^2 + 5x + 6 :: 넓이 x^2 + 5x + 6 의 가로와 세로를 찾는 일 // Finding the sides of a rectangle of area x^2 + 5x + 6
? 6x^2 y − 9xy 를 인수분해하세요. // Factor 6x^2 y − 9xy.
> 공통인수 3xy || common factor 3xy :: 수에서 3, 문자에서 x와 y // 3 from the numbers, x and y from the letters
> 3xy(2x - 3)
? 2x^2 − 18 을 인수분해하세요. // Factor 2x^2 − 18.
> 2(x^2 - 9) :: 공통인수 2를 먼저 // Common factor 2 first
> 2(x + 3)(x - 3) :: 이제 제곱의 차가 보인다 // Now it is a difference of squares
? x^4 − 16 을 인수분해하세요. // Factor x^4 − 16.
> (x^2)^2 - 4^2 = (x^2 + 4)(x^2 - 4)
> (x^2 + 4)(x + 2)(x - 2) :: x^2 − 4 는 한 번 더! x^2 + 4 는 안 된다 // x^2 − 4 goes once more; x^2 + 4 does not
? x^2 − y^2 + 6y − 9 를 인수분해하세요. // Factor x^2 − y^2 + 6y − 9.
> x^2 - (y^2 - 6y + 9) :: 뒤 세 항을 −로 묶는다 // Group the last three with a minus
> x^2 - (y - 3)^2 :: 완전제곱식이 나타났다 // A perfect square appears
> (x + y - 3)(x - y + 3) :: 제곱의 차. 빼는 쪽 괄호의 부호를 조심 // Difference of squares; watch the signs
! 2x^2 − 18 = (2x + 6)(x − 3) 에서 끝낸다 :: 2x + 6 = 2(x + 3) 이므로 2(x + 3)(x − 3) // Stop at 2x^2 − 18 = (2x + 6)(x − 3) :: 2x + 6 = 2(x + 3), so 2(x + 3)(x − 3)
! x^2 + 9 = (x + 3)^2 :: 6x 가 더 생긴다. 제곱의 합은 나눌 수 없다 // x^2 + 9 = (x + 3)^2 :: That adds 6x; a sum of squares does not factor
! x^2 + 3x = x(x + 3x) :: x로 나눈 것만 남긴다. x(x + 3) // x^2 + 3x = x(x + 3x) :: Divide each term by x: x(x + 3)
& 5a^2 − 10a는? :: 5a(a − 2) // 5a^2 − 10a? :: 5a(a − 2)
& 3x^2 − 27은? :: 3(x + 3)(x − 3) // 3x^2 − 27? :: 3(x + 3)(x − 3)
& x^3 − x는? :: x(x + 1)(x − 1) // x^3 − x? :: x(x + 1)(x − 1)
* 공통인수 → 공식 → 합과 곱 → 더 되는지 확인. // Common factor → formula → sum and product → any further?
# x^2 + px + q
~ "곱하면 12, 더하면 7인 두 수는?" 3과 4! 이 수수께끼를 풀 수 있으면 인수분해도 할 수 있어요. // “Which two numbers multiply to 12 and add to 7?” 3 and 4! If you can solve that riddle, you can factor.
~ 스무고개처럼 후보를 하나씩 지워 가면 돼요. // Cross off candidates one by one, like twenty questions.
= 원리 // The idea
$ x^2 + (a + b)x + ab = (x + a)(x + b)
+ x의 계수는 두 수의 합, 상수항은 두 수의 곱이에요. 거꾸로 두 수를 찾으면 끝! // The x coefficient is the sum and the constant the product. Find the two numbers and you are done!
= 부호로 후보 줄이기 // Let the signs narrow it down
% q ; p ; 두 수의 부호 / 양수 ; 양수 ; 둘 다 + / 양수 ; 음수 ; 둘 다 − / 음수 ; 양수 ; 다르고, 절댓값이 큰 쪽이 + / 음수 ; 음수 ; 다르고, 절댓값이 큰 쪽이 − // q ; p ; signs of the numbers / positive ; positive ; both + / positive ; negative ; both − / negative ; positive ; different; the bigger one is + / negative ; negative ; different; the bigger one is −
- 곱이 q가 되는 짝을 모두 적어요. 합부터 찾으면 끝이 없어요! // List all pairs with product q. Starting from the sum would never end!
- 부호를 정해요. // Decide the signs.
- 합이 p인 짝을 골라요. // Pick the pair with sum p.
@ tb; 곱 12//product 12,1 · 12,2 · 6,3 · 4/합//sum,13,8,7 :: x^2 + 7x + 12 의 두 수 찾기 // Finding the pair for x^2 + 7x + 12
? x^2 + 7x + 12 를 인수분해하세요. // Factor x^2 + 7x + 12.
@ rc; x + 4; x + 3; x^2 + 7x + 12
> 곱 12, 합 7 → 3, 4 || product 12, sum 7 → 3, 4
> (x + 3)(x + 4)
? x^2 − 2x − 15 를 인수분해하세요. // Factor x^2 − 2x − 15.
> 곱 -15, 합 -2 || product -15, sum -2 :: 부호가 다르고 큰 쪽이 − // Different signs; the bigger is −
> -5, 3
> (x - 5)(x + 3)
? 넓이가 x^2 + 9x + 20 이고 가로가 x + 5 인 직사각형의 세로는? // A rectangle has area x^2 + 9x + 20 and width x + 5. Find its height.
> 곱 20, 합 9 → 4, 5 || product 20, sum 9 → 4, 5
> (x + 5)(x + 4) → 세로 x + 4 || (x + 5)(x + 4) → height x + 4
? x^2 + kx − 12 가 정수 계수로 인수분해될 때 가장 큰 자연수 k는? // x^2 + kx − 12 factors with whole numbers. What is the largest natural number k?
> 곱이 -12 인 두 수: 12와 -1, 6과 -2, 4와 -3, … || pairs with product -12: 12 and -1, 6 and -2, 4 and -3, …
> 합: 11, 4, 1, … || sums: 11, 4, 1, …
> k = 11 :: (x + 12)(x − 1)
! x^2 + 5x − 6 = (x + 2)(x + 3) :: 곱이 −6이어야 한다. (x + 6)(x − 1) // x^2 + 5x − 6 = (x + 2)(x + 3) :: The product must be −6: (x + 6)(x − 1)
! x^2 − 2x − 15 = (x + 5)(x − 3) :: 합이 +2가 된다. 부호를 바꾼다 // x^2 − 2x − 15 = (x + 5)(x − 3) :: That gives sum +2; swap the signs
! 합부터 찾아 7 = 1 + 6 = 2 + 5 … 라고 적는다 :: 곱의 짝은 몇 개뿐이니 곱부터 // List sums first: 7 = 1 + 6 = 2 + 5 … :: Start with the product; its pairs are few
& x^2 − 9x + 14는? :: (x − 2)(x − 7) // x^2 − 9x + 14? :: (x − 2)(x − 7)
& x^2 + x − 20은? :: (x + 5)(x − 4) // x^2 + x − 20? :: (x + 5)(x − 4)
& x^2 − 11x + 30은? :: (x − 5)(x − 6) // x^2 − 11x + 30? :: (x − 5)(x − 6)
* 곱해서 q, 더해서 p. 곱부터 찾고 부호로 줄인다. // Product q, sum p. Start with the product and use the signs.
# ax^2 + bx + c
~ x^2 앞에 2나 6이 붙으면 갑자기 어려워 보이죠? 대각선 두 개만 그으면 돼요. X자 모양의 비밀 무기! // A 2 or a 6 in front of x^2 looks scary. Just draw two diagonals: your secret X-shaped weapon!
~ 몇 번 틀려도 괜찮아요. 후보를 바꿔 보는 것이 원래 방법이에요. // Missing a few times is fine. Trying candidates is the method.
= 원리 // The idea
$ (ax + b)(cx + d) = acx^2 + (ad + bc)x + bd
+ x^2의 계수를 a × c, 상수항을 b × d로 나누고, 대각선으로 곱해 더한 ad + bc가 가운데 계수가 되면 성공이에요. // Split the x^2 coefficient as a × c and the constant as b × d. If the diagonal products ad + bc give the middle, success.
@ tb; 줄//row,x의 계수//x coeff.,상수//constant,대각선 곱//diagonal/1,2,1,2 × 3 = 6/2,1,3,1 × 1 = 1/합//sum,,,7 :: 2x^2 + 7x + 3 : 6 + 1 = 7 성공! // 2x^2 + 7x + 3: 6 + 1 = 7, success!
- 첫 줄과 둘째 줄에 x^2 의 계수의 약수를 나눠 써요. 2와 1 // Write factors of the x^2 coefficient in two rows: 2 and 1
- 옆에 상수항의 약수를 나눠 써요. 1과 3 // Beside them write factors of the constant: 1 and 3
- 대각선으로 곱해 더해요. 2 × 3 + 1 × 1 = 7 // Multiply diagonally and add: 2 × 3 + 1 × 1 = 7
- 맞으면 가로로 읽어요. (2x + 1)(x + 3) // If right, read across: (2x + 1)(x + 3)
= 헛수고를 줄이는 요령 // Saving effort
% 상황 ; 요령 / 모든 계수에 공통인수가 있다 ; 먼저 묶는다 / x^2의 계수가 음수 ; −를 먼저 묶는다 / 상수항이 음수 ; 두 상수의 부호가 다르다 / 처음 식에 공통인수가 없다 ; 괄호 안에도 공통인수가 없다 // situation ; tip / all coefficients share a factor ; take it out first / x^2 coefficient is negative ; take out − first / constant is negative ; the two constants differ in sign / no common factor at the start ; no bracket has one either
? 2x^2 + 7x + 3 을 인수분해하세요. // Factor 2x^2 + 7x + 3.
> 2 = 2 × 1,  3 = 1 × 3
> 2 × 3 + 1 × 1 = 7 :: 대각선의 합이 가운데 계수 // The diagonal sum is the middle coefficient
> (2x + 1)(x + 3)
? 3x^2 − 5x − 2 를 인수분해하세요. // Factor 3x^2 − 5x − 2.
> 3 = 3 × 1,  -2 = 1 × (-2)
> 3 × (-2) + 1 × 1 = -5
> (3x + 1)(x - 2)
? 6x^2 + x − 2 를 인수분해하세요. // Factor 6x^2 + x − 2.
> 6 = 2 × 3,  -2 = (-1) × 2
> 2 × 2 + 3 × (-1) = 1
> (2x - 1)(3x + 2)
? 4x^2 + 10x − 6 을 인수분해하세요. // Factor 4x^2 + 10x − 6.
> 2(2x^2 + 5x - 3) :: 공통인수 2부터 // Common factor 2 first
> 2 × 3 + 1 × (-1) = 5 :: 2x − 1 과 x + 3 // 2x − 1 and x + 3
> 2(2x - 1)(x + 3)
! (2x + 3)(x + 1) = 2x^2 + 7x + 3 :: 가운데가 2 + 3 = 5 가 된다. 상수의 자리를 바꾼다 // (2x + 3)(x + 1) = 2x^2 + 7x + 3 :: The middle is 2 + 3 = 5; swap the constants
! 대각선으로 읽어 답을 쓴다 :: 확인은 대각선, 답은 가로로 // Read the answer diagonally :: Check diagonally, read across
! 4x^2 + 10x − 6 = (2x − 1)(2x + 6) 에서 끝낸다 :: 2를 더 묶는다. 2(2x − 1)(x + 3) // Stop at (2x − 1)(2x + 6) :: Take out the 2: 2(2x − 1)(x + 3)
& 2x^2 − 5x + 2는? :: (2x − 1)(x − 2) // 2x^2 − 5x + 2? :: (2x − 1)(x − 2)
& 5x^2 + 9x − 2는? :: (5x − 1)(x + 2) // 5x^2 + 9x − 2? :: (5x − 1)(x + 2)
& 4x^2 + 4x − 3은? :: (2x − 1)(2x + 3) // 4x^2 + 4x − 3? :: (2x − 1)(2x + 3)
* 대각선으로 곱해 더한 것이 가운데. 답은 가로로 읽는다. // Diagonal products add to the middle. Read the answer across.
# 완전제곱식이 될 조건
~ x^2 + 10x 라는 퍼즐이 있어요. 딱 한 조각만 더 넣으면 완벽한 정사각형이 돼요. 그 조각은 얼마짜리일까요? // Here is a puzzle, x^2 + 10x. One more piece makes a perfect square. How big is that piece?
~ 답은 25. 절반의 제곱! 이차방정식과 이차함수에서 계속 쓰는 열쇠예요. // The answer is 25: half, squared! You will use this key all through quadratics.
= 빠진 조각 찾기 // The missing piece
$ x^2 + px + ({p|2})^2 = (x + {p|2})^2
@ tb; ×,x,5/x,x^2,5x/5,5x,25 :: 10x를 5x씩 양쪽에 나눠 붙이면 귀퉁이에 25가 빈다 // Split 10x into two 5x strips and a corner of 25 is missing
- x의 계수를 반으로 나눠요. 10 → 5 // Halve the x coefficient: 10 → 5
- 제곱해요. 5 → 25 // Square it: 5 → 25
- 그것이 상수항이면 완전제곱식! // If that is the constant, it is a perfect square!
= 가운데를 구할 때는 두 개 // The middle has two answers
$ x^2 + kx + 36 = (x ± 6)^2 → k = ±12
+ (x + 6)^2 도 (x − 6)^2 도 상수항이 36이에요. 그래서 k는 12와 −12, 둘 다 답이에요. // Both (x + 6)^2 and (x − 6)^2 end in 36, so k can be 12 or −12.
= x^2 에 계수가 있을 때 // With a coefficient on x^2
$ (ax)^2 ± 2 × ax × b + b^2 = (ax ± b)^2
% 식 ; 빠진 것 ; 결과 / x^2 − 8x + □ ; 16 ; (x − 4)^2 / 4x^2 + 12x + □ ; 9 ; (2x + 3)^2 / 9x^2 + □x + 1 ; ±6 ; (3x ± 1)^2 / x^2 + 3x + □ ; {9|4} ; (x + {3|2})^2 // expression ; missing ; result / x^2 − 8x + □ ; 16 ; (x − 4)^2 / 4x^2 + 12x + □ ; 9 ; (2x + 3)^2 / 9x^2 + □x + 1 ; ±6 ; (3x ± 1)^2 / x^2 + 3x + □ ; {9|4} ; (x + {3|2})^2
? x^2 + 10x + k 가 완전제곱식이 되는 k는? // Find k making x^2 + 10x + k a perfect square.
> 10 ÷ 2 = 5
> k = 5^2 = 25 :: (x + 5)^2
? x^2 + kx + 36 이 완전제곱식이 되는 k는? // Find k making x^2 + kx + 36 a perfect square.
> 36 = 6^2 = (-6)^2
> k = 2 × (±6) = ±12 :: 두 개 모두 답 // Both work
? 4x^2 − 12x + k 가 완전제곱식이 되는 k는? // Find k making 4x^2 − 12x + k a perfect square.
> 4x^2 = (2x)^2
> 2 × 2x × b = 12x → b = 3 :: 가운데 항에서 b를 찾는다 // Find b from the middle term
> k = 3^2 = 9 :: (2x − 3)^2
? (x + 2)(x + 8) + k 가 완전제곱식이 되는 k는? // Find k making (x + 2)(x + 8) + k a perfect square.
> x^2 + 10x + 16 + k :: 먼저 전개한다 // Expand first
> 16 + k = 25 :: 10의 절반의 제곱 // Half of 10, squared
> k = 9
! x^2 + kx + 36 에서 k = 12 만 답이다 :: −12도 된다 // k = 12 only for x^2 + kx + 36 :: −12 works too
! x^2 + 10x + k 에서 k = 100 :: 먼저 반으로 나눈 뒤 제곱한다 // k = 100 for x^2 + 10x + k :: Halve first, then square
! 4x^2 − 12x + k 에서 k = 36 :: x^2의 계수가 4이므로 (2x − 3)^2, k = 9 // k = 36 for 4x^2 − 12x + k :: The coefficient is 4, so (2x − 3)^2 and k = 9
& x^2 − 14x + k는? :: 49 // x^2 − 14x + k? :: 49
& x^2 + kx + 1은? :: ±2 // x^2 + kx + 1? :: ±2
& 9x^2 + 30x + k는? :: 25 // 9x^2 + 30x + k? :: 25
* 상수항 = (x의 계수의 절반)^2. 가운데를 구할 때는 ±. // Constant = (half the x coefficient)^2. For the middle, ±.`;
})(typeof window !== 'undefined' ? window : globalThis);
