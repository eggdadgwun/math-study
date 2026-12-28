/* 서술형 연습 10문제 (중2 1~5단원) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@g2u1
= 순환소수를 분수로 // A repeating decimal as a fraction
A 순환소수 0.2363636…을 기약분수로 나타내세요. 어떤 두 식을 빼는지 분명히 쓰세요. // Write the repeating decimal 0.2363636… as a fraction in lowest terms. Show clearly which two equations you subtract.
+ x = 0.2363636…이라 놓음 // Let x = 0.2363636…
+ 1000x = 236.3636…, 10x = 2.3636…
+ 990x = 234
+ x = {234|990} = {13|55}
= 유한소수가 되는 분수 // Fractions that terminate
A 분수 {n|15}이 유한소수가 되게 하는 1부터 14까지의 자연수 n을 모두 구하고, 그때의 소수를 쓰세요. // Find every natural number n from 1 to 14 for which {n|15} is a terminating decimal, and write each decimal.
+ 15 = 3 × 5이고 분모에 2와 5만 남아야 함 // 15 = 3 × 5, and only 2s and 5s may stay in the denominator
+ n은 3의 배수여야 함 // So n must be a multiple of 3
+ n = 3, 6, 9, 12
+ 0.2, 0.4, 0.6, 0.8
= 0.999…는 1일까 // Is 0.999… equal to 1?
C 친구가 “0.999…는 1에 아주 가깝지만 1보다 조금 작아.”라고 말합니다. 0.999… = 1임을 두 가지 방법으로 설명하세요. // A friend says, “0.999… is very close to 1 but a little less.” Explain in two ways that 0.999… = 1.
+ x = 0.999…이면 10x − x = 9에서 x = 1 // If x = 0.999…, then 10x − x = 9 gives x = 1
+ {1|3} = 0.333…의 양쪽에 3을 곱하면 1 = 0.999… // Multiply {1|3} = 0.333… by 3 to get 1 = 0.999…
+ 두 수가 다르면 사이에 다른 수가 있어야 하는데 하나도 없음 // Two different numbers would have another number between them, but there is none
+ 두 가지 방법을 모두 분명히 씀 // Both methods are clearly written
= 소수의 계산 // Adding repeating decimals
A 0.555… + 0.121212…를 분수로 바꾸어 계산하고, 결과를 순환소수로 나타내세요. // Add 0.555… + 0.121212… by changing them to fractions, then write the answer as a repeating decimal.
+ 0.555… = {5|9}, 0.121212… = {12|99} = {4|33}
+ {5|9} + {4|33} = {55|99} + {12|99} = {67|99}
+ {67|99} = 0.676767…
= 곱해서 자연수 만들기 // Making a natural number
T 순환소수 1.8333…에 어떤 자연수 a를 곱하면 자연수가 됩니다. 가장 작은 a를 구하고, 같은 방법으로 1.8333…에 곱해 유한소수가 되게 하는 가장 작은 자연수 b도 구하세요. // Multiplying the repeating decimal 1.8333… by a natural number a gives a natural number. Find the smallest a. Also find the smallest natural number b that makes the product a terminating decimal.
+ x = 1.8333…에서 100x − 10x = 183.33… − 18.33… = 165 // With x = 1.8333…, 100x − 10x = 183.33… − 18.33… = 165
+ x = {165|90} = {11|6}
+ 분모 6을 없애야 하므로 a = 6 // The denominator 6 must cancel, so a = 6
+ 유한소수는 분모의 3만 없애면 되므로 b = 3 // For a terminating decimal only the 3 must cancel, so b = 3
= 왜 반드시 순환할까 // Why must it repeat?
C {1|7}을 직접 나누면 끝없이 이어집니다. 나머지를 생각하여, 끝나지 않는 분수의 소수는 왜 반드시 되풀이되는지 설명하세요. // Dividing 1 by 7 never ends. Think about the remainders to explain why a fraction whose decimal does not end must repeat.
+ 7로 나눈 나머지는 1, 2, 3, 4, 5, 6뿐, 0이면 끝남 // Dividing by 7 leaves only remainders 1 to 6; a remainder of 0 would end it
+ 많아야 여섯 번 만에 같은 나머지가 다시 나옴 // Within six steps some remainder must come back
+ 같은 나머지가 나오면 그 뒤의 계산이 똑같이 되풀이됨 // From the same remainder, the same digits follow
+ 다른 분모도 나머지의 종류가 정해져 있어 마찬가지 // Any denominator has a limited number of remainders, so the same is true
= 잘못 본 분모와 분자 // Misreading a fraction
A 기약분수를 소수로 나타내는데 유나는 분모를 잘못 보아 0.888…, 서우는 분자를 잘못 보아 0.454545…로 답했습니다. 두 사람 모두 기약분수로 고쳐 생각할 때 처음의 분수를 구하고 순환소수로 나타내세요. // A fraction in lowest terms is to be written as a decimal. Yuna misread the denominator and got 0.888…; Seo-u misread the numerator and got 0.454545…. Taking both answers as fractions in lowest terms, find the original fraction and its decimal.
+ 유나: 0.888… = {8|9}, 분자 8은 맞음 // Yuna: 0.888… = {8|9}, so the numerator 8 is right
+ 서우: 0.454545… = {45|99} = {5|11}, 분모 11은 맞음 // Seo-u: 0.454545… = {45|99} = {5|11}, so the denominator 11 is right
+ 처음의 분수는 {8|11} // The original fraction is {8|11}
+ {8|11} = 0.727272…
= 소수점 아래 숫자의 합 // Adding the digits
T {5|13} = 0.384615384615…입니다. 소수점 아래 첫째 자리부터 100째 자리까지의 숫자의 합을 구하세요. // {5|13} = 0.384615384615…. Find the sum of the first 100 digits after the decimal point.
+ 순환마디는 384615, 여섯 자리 // The repeating block 384615 has six digits
+ 한 마디의 합 3 + 8 + 4 + 6 + 1 + 5 = 27 // One block adds to 3 + 8 + 4 + 6 + 1 + 5 = 27
+ 100 = 6 × 16 + 4, 마디 16개와 네 자리 // 100 = 6 × 16 + 4: 16 blocks and 4 more digits
+ 27 × 16 + 3 + 8 + 4 + 6 = 453
= 눈금자와 분수 // Rulers and fractions
R 1 m 막대를 똑같이 여러 도막으로 나누고, 한 도막의 길이를 소수(m)로 적으려고 합니다. // A 1 m stick is cut into equal pieces, and the length of one piece is written as a decimal in metres.
~ bar; 1:{1|8}; 1:{1|8}; 1:{1|8}; 1:{1|8}; 1:{1|8}; 1:{1|8}; 1:{1|8}; 1:{1|8}
?A 8도막, 11도막, 12도막으로 나눌 때 한 도막의 길이를 소수로 나타내세요. // Write the length of one piece as a decimal for 8, 11 and 12 pieces.
+ {1|8} = 0.125
+ {1|11} = 0.0909…
+ {1|12} = 0.08333…
?T 2도막부터 20도막까지 나눌 때, 길이가 유한소수로 끝나는 경우를 모두 찾으세요. // For 2 to 20 pieces, find every number of pieces that gives a terminating decimal.
+ 도막 수의 소인수가 2와 5뿐이어야 함 // The number of pieces may have only 2 and 5 as prime factors
+ 2, 4, 8, 16 // Powers of 2: 2, 4, 8, 16
+ 5, 10, 20 // With a 5: 5, 10, 20
+ 모두 7가지 // 7 cases in all
?C 목수가 눈금을 정확히 표시하려면 12도막보다 16도막이 편한 까닭을 소수와 관련지어 설명하세요. // Use decimals to explain why a carpenter finds 16 equal pieces easier to mark exactly than 12.
+ {1|16} = 0.0625로 딱 끝남 // {1|16} = 0.0625 ends exactly
+ {1|12}은 0.08333…으로 끝나지 않아 어림해야 함 // {1|12} = 0.08333… never ends, so it must be rounded
+ 16은 반으로 네 번 접기만 해도 만들 수 있음 // 16 pieces can also be made by halving four times
= 계산기의 화면 // What a calculator shows
R 계산기는 소수점 아래 아홉 자리까지만 보여 줍니다. 어떤 분수를 넣었더니 0.369369369가 나왔습니다. // A calculator shows only nine decimal places. For some fraction it shows 0.369369369.
?A 이 수가 순환소수 0.369369…라면 기약분수로 얼마일까요? // If the number is the repeating decimal 0.369369…, what is it as a fraction in lowest terms?
+ 1000x − x = 369
+ x = {369|999}
+ 9로 약분하면 {41|111} // Divide by 9: {41|111}
?T 화면에 똑같이 0.369369369가 나오는 다른 수를 하나 만들고, 두 수의 차이가 아주 작음을 보이세요. // Make a different number that shows 0.369369369 on this calculator, and show that the two are very close.
+ 유한소수 0.369369369도 화면에 똑같이 나옴 // The terminating decimal 0.369369369 looks the same
+ 분수로는 {369369369|1000000000} // As a fraction it is {369369369|1000000000}
+ 차이는 0.000000000369…로 10억분의 1보다 작음 // They differ by 0.000000000369…, less than one billionth
?C 화면만 보고 어떤 수가 유리수인지 판단할 수 없는 까닭을 설명하세요. // Explain why the screen alone cannot tell you whether a number is rational.
+ 화면은 처음 몇 자리만 보여 줌 // The screen shows only the first few digits
+ 뒤에서 되풀이가 깨져 순환하지 않을 수도 있음 // The pattern might break later and never repeat
+ 유리수는 두 정수의 비로 나타낼 수 있는지로 판단함 // A number is rational only if it can be written as a ratio of integers
@g2u2
= 지수법칙으로 간단히 // Using the exponent laws
A (−2x^2 y)^3 × 3xy^2 ÷ 6x^4 y^3을 간단히 하고, x = 2, y = −1일 때의 값을 구하세요. // Simplify (−2x^2 y)^3 × 3xy^2 ÷ 6x^4 y^3, then evaluate it when x = 2 and y = −1.
+ (−2x^2 y)^3 = −8x^6 y^3
+ −8x^6 y^3 × 3xy^2 = −24x^7 y^5
+ −24x^7 y^5 ÷ 6x^4 y^3 = −4x^3 y^2
+ −4 × 2^3 × (−1)^2 = −32
= 사다리꼴 밭의 넓이 // Area of a trapezoid field
A 윗변이 (2a + 3b) m, 아랫변이 (4a − b) m, 높이가 6a m인 사다리꼴 밭의 넓이를 식으로 나타내세요. // A trapezoid field has parallel sides (2a + 3b) m and (4a − b) m and height 6a m. Write an expression for its area.
+ 두 변의 합 (2a + 3b) + (4a − b) = 6a + 2b // Sum of the parallel sides: (2a + 3b) + (4a − b) = 6a + 2b
+ 넓이 {1|2} × 6a × (6a + 2b) = 3a(6a + 2b) // Area: {1|2} × 6a × (6a + 2b) = 3a(6a + 2b)
+ 18a^2 + 6ab
= 더하기와 곱하기 구별하기 // Adding or multiplying exponents?
C a^3 × a^4, (a^3)^4, a^3 + a^4를 각각 어떻게 다루어야 하는지, 뜻을 풀어 써서 차이를 설명하세요. // Explain the difference between a^3 × a^4, (a^3)^4 and a^3 + a^4 by writing out what each one means.
+ a^3 × a^4는 a를 3번, 또 4번 곱해 모두 7번: a^7 // a^3 × a^4 multiplies a three times and then four times: a^7
+ (a^3)^4는 a^3을 네 번 곱함: a^12 // (a^3)^4 multiplies a^3 four times: a^12
+ a^3 + a^4는 동류항이 아니라 더 간단히 할 수 없음 // a^3 + a^4 are not like terms, so it cannot be combined
+ a = 2이면 128, 4096, 24로 모두 다름 // When a = 2 they are 128, 4096 and 24, all different
= 빛이 가는 거리 // How far light travels
A 빛은 1초에 3 × 10^5 km를 갑니다. 태양에서 지구까지의 거리는 1.5 × 10^8 km입니다. 햇빛이 지구까지 오는 데 걸리는 시간은 몇 초이고, 몇 분 몇 초일까요? // Light travels 3 × 10^5 km each second. The Sun is 1.5 × 10^8 km from Earth. How many seconds does sunlight take to reach us? Give the time in minutes and seconds.
+ (1.5 × 10^8) ÷ (3 × 10^5)
+ 1.5 ÷ 3 = 0.5, 10^8 ÷ 10^5 = 10^3
+ 0.5 × 1000 = 500초 // 0.5 × 1000 = 500 seconds
+ 500 = 60 × 8 + 20, 8분 20초 // 500 = 60 × 8 + 20, so 8 minutes 20 seconds
= 밑을 같게 만들기 // Making the bases equal
T 4^(x + 1) × 8 = 2^11을 만족하는 x를 구하세요. 또 2^30과 3^20 중 어느 쪽이 큰지 지수를 같게 하여 비교하세요. // Find x if 4^(x + 1) × 8 = 2^11. Then compare 2^30 and 3^20 by making the exponents equal.
+ 4^(x + 1) = 2^(2x + 2), 8 = 2^3
+ 2x + 2 + 3 = 11에서 x = 3 // 2x + 2 + 3 = 11 gives x = 3
+ 2^30 = (2^3)^10 = 8^10
+ 3^20 = (3^2)^10 = 9^10
+ 8 < 9이므로 3^20이 더 큼 // 8 < 9, so 3^20 is larger
= 약분의 실수 // A cancelling mistake
C 한 학생이 (6x^2 + 3x) ÷ 3x = 2x + 3x라고 썼습니다. 무엇이 잘못되었는지 설명하고 바르게 계산하세요. // A student wrote (6x^2 + 3x) ÷ 3x = 2x + 3x. Explain what went wrong and give the correct answer.
+ 나누는 식은 모든 항에 똑같이 적용해야 함 // The division must be applied to every term
+ 학생은 첫 항만 나누고 둘째 항은 그대로 둠 // The student divided only the first term
+ 3x ÷ 3x = 1이므로 답은 2x + 1 // 3x ÷ 3x = 1, so the answer is 2x + 1
+ x = 1이면 9 ÷ 3 = 3, 2x + 1도 3이라 맞음 // At x = 1 the original is 9 ÷ 3 = 3, and 2x + 1 is also 3
= 상자의 높이 구하기 // Finding the height of a box
A 부피가 (12x^2 y + 18xy^2) cm³이고 밑면이 가로 3x cm, 세로 2y cm인 직육면체 상자의 높이를 구하세요. 또 x = 4, y = 3일 때 상자의 높이와 부피를 구하세요. // A box has volume (12x^2 y + 18xy^2) cm³ and a base 3x cm by 2y cm. Find its height. Then find the height and volume when x = 4 and y = 3.
+ 밑넓이는 3x × 2y = 6xy // Base area: 3x × 2y = 6xy
+ (12x^2 y + 18xy^2) ÷ 6xy = 2x + 3y
+ 높이 2 × 4 + 3 × 3 = 17 cm // Height: 2 × 4 + 3 × 3 = 17 cm
+ 부피 12 × 6 × 17 = 1224 cm³ // Volume: 12 × 6 × 17 = 1224 cm³
= 일의 자리 숫자 // The last digit
T 3^1, 3^2, 3^3, …의 일의 자리 숫자의 규칙을 찾아 3^50의 일의 자리 숫자를 구하세요. 3^50 + 7^50의 일의 자리 숫자도 구하세요. // Find the pattern in the last digits of 3^1, 3^2, 3^3, … and use it to find the last digit of 3^50. Then find the last digit of 3^50 + 7^50.
+ 3의 거듭제곱은 3, 9, 7, 1이 되풀이됨 // Powers of 3 end in 3, 9, 7, 1, repeating
+ 50 = 4 × 12 + 2이므로 3^50은 9로 끝남 // 50 = 4 × 12 + 2, so 3^50 ends in 9
+ 7의 거듭제곱은 7, 9, 3, 1이 되풀이되어 7^50도 9로 끝남 // Powers of 7 end in 7, 9, 3, 1, so 7^50 also ends in 9
+ 9 + 9 = 18, 일의 자리는 8 // 9 + 9 = 18, so the last digit is 8
= 정사각형 정원 넓히기 // Enlarging a garden
R 한 변이 2x m인 정사각형 꽃밭을 가로는 3 m 늘이고 세로는 x m 늘여 넓힙니다. // A square flower bed with side 2x m is made 3 m longer in one direction and x m longer in the other.
~ rc; 2x + 3; 3x; ; 7,6
?A 새 꽃밭의 넓이와 늘어난 넓이를 식으로 나타내세요. // Write expressions for the new area and for the increase in area.
+ 새 꽃밭은 (2x + 3) m와 3x m // The new bed is (2x + 3) m by 3x m
+ 3x(2x + 3) = 6x^2 + 9x
+ 늘어난 넓이는 6x^2 + 9x − 4x^2 = 2x^2 + 9x // Increase: 6x^2 + 9x − 4x^2 = 2x^2 + 9x
?T 둘레에 폭 1 m의 길을 꽃밭 바깥쪽으로 두를 때 길의 넓이를 식으로 구하고, x = 2일 때의 값을 구하세요. // A path 1 m wide goes around the outside of the new bed. Find an expression for the area of the path, and its value when x = 2.
+ 바깥 직사각형은 (2x + 5) m와 (3x + 2) m // The outer rectangle is (2x + 5) m by (3x + 2) m
+ (2x + 5)(3x + 2) = 6x^2 + 19x + 10
+ 길은 6x^2 + 19x + 10 − (6x^2 + 9x) = 10x + 10 // Path: 6x^2 + 19x + 10 − (6x^2 + 9x) = 10x + 10
+ x = 2이면 10 × 2 + 10 = 30 m² // When x = 2: 10 × 2 + 10 = 30 m²
?C 길의 넓이에는 왜 x^2항이 없는지 그림을 떠올려 설명하세요. // Picture the path and explain why its area has no x^2 term.
+ 길은 폭이 1로 정해진 긴 띠 // The path is a strip with fixed width 1
+ 넓이는 둘레의 길이에 1을 곱한 것과 네 모퉁이 // Its area is the perimeter times 1, plus four corners
+ 둘레 2(2x + 3 + 3x) = 10x + 6에 모퉁이 4를 더해 10x + 10 // The perimeter 2(2x + 3 + 3x) = 10x + 6 plus 4 corners gives 10x + 10
= 세균 기르기 // Growing bacteria
R 어떤 세균은 20분마다 2배로 늘어납니다. 처음에 2^5마리가 있었습니다. // A kind of bacteria doubles every 20 minutes. At the start there are 2^5 of them.
?A 1시간 뒤와 3시간 뒤의 수를 2의 거듭제곱으로 나타내세요. // Write the number after 1 hour and after 3 hours as powers of 2.
+ 1시간에 60 ÷ 20 = 3번 늘어남 // In 1 hour it doubles 60 ÷ 20 = 3 times
+ 1시간 뒤 2^5 × 2^3 = 2^8 // After 1 hour: 2^5 × 2^3 = 2^8
+ 3시간 뒤 2^5 × 2^9 = 2^14 // After 3 hours: 2^5 × 2^9 = 2^14
?T 다른 세균은 40분마다 4배로 늘고 처음에 2^3마리입니다. 두 세균의 수가 같아지는 때가 있는지 알아보세요. // Another kind starts with 2^3 and becomes 4 times as many every 40 minutes. Will the two numbers ever be equal?
+ 4배 = 2^2배이므로 40분에 2번 두 배가 되는 셈 // Four times is 2^2, the same as doubling twice in 40 minutes
+ 20n분 뒤(n은 짝수) 수는 2^(5 + n)과 2^(3 + n) // After 20n minutes (n even) the numbers are 2^(5 + n) and 2^(3 + n)
+ 늘어나는 빠르기가 같아 비가 늘 2^2 = 4 // They grow at the same rate, so the ratio stays 2^2 = 4
+ 같아지는 때는 없음 // They are never equal
?C 실제로 세균이 이 규칙대로 하루 내내 늘 수 없는 까닭을 수를 들어 설명하세요. // Use numbers to explain why real bacteria could not follow this rule for a whole day.
+ 하루는 72번 두 배: 2^5 × 2^72 = 2^77 // A day is 72 doublings: 2^5 × 2^72 = 2^77
+ 약 1.5 × 10^23마리로 상상할 수 없이 큼 // That is about 1.5 × 10^23, an enormous number
+ 먹이와 자리가 모자라 늘어나는 빠르기가 줄어듦 // Food and space run out, so the growth slows
@g2u3
= 괄호와 분수가 있는 부등식 // Brackets and fractions
A 부등식 {2x − 1|3} ≤ {x + 3|2}를 풀고, 해를 수직선에 나타내며, 해에 드는 자연수를 모두 쓰세요. // Solve {2x − 1|3} ≤ {x + 3|2}, show the solution on a number line, and list the natural numbers in it.
~ nl; 0; 14; 2
+ 양변에 6을 곱함: 2(2x − 1) ≤ 3(x + 3) // Multiply by 6: 2(2x − 1) ≤ 3(x + 3)
+ 4x − 2 ≤ 3x + 9
+ x ≤ 11
+ 자연수는 1부터 11까지 // The natural numbers 1 to 11
= 평균 점수 목표 // Aiming for an average
A 수행평가를 세 번 보아 78점, 85점, 81점을 받았습니다. 네 번의 평균이 83점 이상이 되려면 넷째 평가에서 몇 점 이상 받아야 할까요? // Your marks on three tasks are 78, 85 and 81. What must you get on the fourth task for a mean of at least 83?
+ 넷째 점수를 x라 하면 {78 + 85 + 81 + x|4} ≥ 83 // Let the fourth mark be x: {78 + 85 + 81 + x|4} ≥ 83
+ 244 + x ≥ 332
+ x ≥ 88, 88점 이상 // x ≥ 88, so at least 88
= 부등호의 방향 // When the sign flips
C 양변에 음수를 곱하면 부등호의 방향이 바뀌는 까닭을 수직선과 수의 예로 설명하고, −3x > 12를 풀어 보이세요. // Use a number line and an example to explain why multiplying by a negative number reverses an inequality. Then solve −3x > 12.
~ nl; -5; 5; 1; c2; c4; c-2; c-4
+ 2 < 4인데 −1을 곱하면 −2 > −4 // 2 < 4, but multiplying by −1 gives −2 > −4
+ 수직선에서 0을 중심으로 뒤집혀 왼쪽과 오른쪽이 바뀜 // On the number line everything flips across 0, so left and right swap
+ −3x > 12를 −3으로 나누면 x < −4 // Divide −3x > 12 by −3 to get x < −4
+ x = −5이면 15 > 12로 참 // Check x = −5: 15 > 12 is true
= 사진 인화 가게 // Printing photos
A 동네 가게는 사진 한 장에 45센트, 인터넷 가게는 한 장에 30센트이고 배송비가 6달러입니다. 사진을 몇 장 이상 뽑을 때 인터넷 가게가 더 쌀까요? // A local shop prints photos for 45 cents each. An online shop charges 30 cents each plus $6 shipping. For how many photos is the online shop cheaper?
+ x장이라 하면 0.45x > 0.3x + 6 // For x photos: 0.45x > 0.3x + 6
+ 0.15x > 6
+ x > 40
+ 41장부터 // From 41 photos on
= 해의 개수가 정해진 부등식 // A fixed number of solutions
T 부등식 3x − a < 5를 만족하는 자연수 x가 꼭 4개일 때, 정수 a를 모두 구하세요. // Exactly four natural numbers x satisfy 3x − a < 5. Find every possible integer a.
+ x < {a + 5|3}
+ 해가 1, 2, 3, 4여야 함 // The solutions must be 1, 2, 3 and 4
+ 4 < {a + 5|3} ≤ 5
+ 12 < a + 5 ≤ 15에서 7 < a ≤ 10 // 12 < a + 5 ≤ 15 gives 7 < a ≤ 10
+ a = 8, 9, 10
= 이상과 초과 // At least or more than?
C “짐은 23 kg까지”, “키 120 cm 이상만 탈 수 있음”, “18세 미만은 무료”를 각각 부등식으로 쓰고, 등호를 넣을지 말지 어떻게 정했는지 설명하세요. // Write an inequality for each sign: “luggage up to 23 kg”, “you must be at least 120 cm tall”, “free for anyone under 18”. Explain how you decided whether to include the equals sign.
+ 짐: w ≤ 23, 23 kg도 괜찮음 // Luggage: w ≤ 23, because exactly 23 kg is allowed
+ 키: h ≥ 120, 120 cm도 탈 수 있음 // Height: h ≥ 120, because exactly 120 cm may ride
+ 나이: a < 18, 18세는 무료가 아님 // Age: a < 18, because an 18-year-old pays
+ 경계의 값을 넣어 되는지 안 되는지 확인해 정함 // Test the boundary value to decide
= 시간에 맞춰 걷기 // Walking to arrive in time
A 역까지 3 km입니다. 처음에는 분속 60 m로 걷다가 도중에 분속 150 m로 뛰어 35분 안에 닿으려고 합니다. 걷는 거리는 최대 몇 m일까요? // A station is 3 km away. You walk at 60 m per minute, then run at 150 m per minute, and must arrive within 35 minutes. What is the greatest distance you can walk?
+ 걷는 거리를 x m라 하면 {x|60} + {3000 − x|150} ≤ 35 // Let the walking distance be x m: {x|60} + {3000 − x|150} ≤ 35
+ 양변에 300을 곱함: 5x + 2(3000 − x) ≤ 10500 // Multiply by 300: 5x + 2(3000 − x) ≤ 10500
+ 3x ≤ 4500
+ x ≤ 1500, 최대 1500 m // x ≤ 1500, so at most 1500 m
= 삼각형이 되는 조건 // When the sides make a triangle
T 삼각형의 세 변의 길이가 x cm, (x + 3) cm, (x + 7) cm입니다. x의 범위를 구하고, 둘레가 40 cm 이하일 때 될 수 있는 자연수 x를 모두 구하세요. // The sides of a triangle are x cm, (x + 3) cm and (x + 7) cm. Find the range of x. If the perimeter is at most 40 cm, find every natural number x can be.
+ 가장 긴 변은 x + 7 // The longest side is x + 7
+ x + 7 < x + (x + 3)에서 x > 4 // x + 7 < x + (x + 3) gives x > 4
+ 3x + 10 ≤ 40에서 x ≤ 10 // 3x + 10 ≤ 40 gives x ≤ 10
+ x = 5, 6, 7, 8, 9, 10
= 학교 티셔츠 주문 // Ordering school shirts
R 티셔츠 가게는 한 장에 14달러입니다. 30장 이상 사면 모든 티셔츠를 15% 할인해 줍니다. // A shop sells T-shirts for $14 each. Orders of 30 or more get 15% off every shirt.
?A 예산이 600달러일 때 할인받아 살 수 있는 티셔츠는 최대 몇 장일까요? // With a budget of $600, what is the greatest number of shirts you can buy at the discount price?
+ 할인한 값은 14 × 0.85 = 11.9 // The discount price is 14 × 0.85 = 11.9
+ 11.9x ≤ 600
+ x ≤ 50.4…, 최대 50장 // x ≤ 50.4…, so at most 50 shirts
?T 30장보다 적게 필요해도 30장을 사는 것이 더 쌀 때가 있습니다. 몇 장부터 그럴까요? // Sometimes buying 30 is cheaper than buying fewer. From how many shirts is this true?
+ 30장의 값은 30 × 11.9 = 357 // 30 shirts cost 30 × 11.9 = 357
+ 14x > 357
+ x > 25.5
+ 26장부터 29장까지는 30장을 사는 것이 더 쌈 // For 26 to 29 shirts, buying 30 is cheaper
?C 27장이 필요한 반에게 어떻게 주문할지 권하고, 까닭과 남는 티셔츠에 대한 생각을 쓰세요. // Advise a class that needs 27 shirts. Give your reasons and say what to do with any extra shirts.
+ 27장은 27 × 14 = 378달러 // 27 shirts cost 27 × 14 = 378 dollars
+ 30장은 357달러로 21달러 더 쌈 // 30 shirts cost $357, which is $21 less
+ 30장을 주문하고 남는 3장을 쓸 곳을 말함 // Order 30 and suggest a use for the 3 extras
= 놀이공원 입장권 // Amusement park passes
R 놀이공원 입장료는 18달러이고 놀이기구는 한 번에 4달러입니다. 하루 이용권은 입장료를 포함해 50달러이고 놀이기구를 마음껏 탑니다. // An amusement park costs $18 to enter plus $4 a ride. A day pass costs $50, including entry and unlimited rides.
?A 놀이기구를 몇 번 이상 타면 하루 이용권이 더 쌀까요? // For how many rides is the day pass cheaper?
+ x번 타면 18 + 4x // x rides cost 18 + 4x
+ 18 + 4x > 50에서 4x > 32 // 18 + 4x > 50 gives 4x > 32
+ x > 8, 9번부터 // x > 8, so from 9 rides
?T 6명 이상이면 하루 이용권을 20% 할인합니다. 6명이 갈 때 하루 이용권이 유리해지려면 한 사람이 놀이기구를 몇 번 이상 타야 할까요? // Groups of 6 or more get 20% off day passes. For a group of 6, how many rides per person make the pass the better deal?
+ 할인한 이용권은 50 × 0.8 = 40 // The discounted pass is 50 × 0.8 = 40
+ 18 + 4x > 40에서 x > 5.5 // 18 + 4x > 40 gives x > 5.5
+ 한 사람이 6번부터 // From 6 rides each
?C x > 8의 답이 8.5번이 아니라 9번부터인 까닭과 x = 8일 때 무슨 일이 생기는지 설명하세요. // Explain why the answer to x > 8 starts at 9, not 8.5, and what happens at x = 8.
+ 탄 횟수는 자연수여야 함 // The number of rides must be a whole number
+ x = 8이면 18 + 32 = 50으로 값이 같음 // At x = 8, 18 + 32 = 50, so the costs are equal
+ 더 싸지는 것은 9번부터 // The pass is cheaper only from 9 rides
@g2u4
= 가감법으로 풀기 // Solving by elimination
A 연립방정식 4x − 3y = 17, 2x + 5y = −11을 풀고 두 식에 모두 넣어 확인하세요. // Solve the system 4x − 3y = 17, 2x + 5y = −11, and check in both equations.
+ 둘째 식에 2를 곱함: 4x + 10y = −22 // Multiply the second by 2: 4x + 10y = −22
+ 첫째 식을 빼면 13y = −39, y = −3 // Subtract the first: 13y = −39, so y = −3
+ 4x + 9 = 17에서 x = 2 // 4x + 9 = 17 gives x = 2
+ 검산: 4 × 2 − 3 × (−3) = 17, 2 × 2 + 5 × (−3) = −11 // Check: 4 × 2 − 3 × (−3) = 17 and 2 × 2 + 5 × (−3) = −11
= 동전 모으기 // A jar of coins
A 병에 10센트와 25센트 동전이 모두 40개 있고 합하면 7달러입니다. 각각 몇 개인지 구하세요. // A jar has 40 coins, all dimes (10¢) and quarters (25¢), worth $7 in all. How many of each are there?
+ x + y = 40, 10x + 25y = 700
+ 첫째 식에 10을 곱해 빼면 15y = 300 // Multiply the first by 10 and subtract: 15y = 300
+ y = 20, x = 20
+ 10센트 20개, 25센트 20개. 검산: 200 + 500 = 700 // 20 dimes and 20 quarters. Check: 200 + 500 = 700
= 어떤 방법이 편할까 // Which method is easier?
C ① y = 2x − 3, 3x + y = 12 ② 3x + 4y = 10, 5x − 4y = 6을 각각 대입법과 가감법 중 어느 방법으로 풀지 고르고 까닭을 설명하세요. 해도 구하세요. // Decide whether substitution or elimination suits each system, explain your choice, and solve. ① y = 2x − 3, 3x + y = 12 ② 3x + 4y = 10, 5x − 4y = 6
+ ①은 이미 y = 꼴이므로 대입법 // ① already has y alone, so use substitution
+ 3x + (2x − 3) = 12에서 x = 3, y = 3 // 3x + (2x − 3) = 12 gives x = 3 and y = 3
+ ②는 4y와 −4y가 있어 더하면 바로 y가 없어지므로 가감법 // ② has 4y and −4y, so adding removes y at once: elimination
+ 8x = 16에서 x = 2, y = 1 // 8x = 16 gives x = 2 and y = 1
= 두 자리 수 // A two-digit number
A 두 자리 자연수가 있습니다. 각 자리 숫자의 합은 12이고, 십의 자리와 일의 자리를 바꾼 수는 처음 수보다 18이 작습니다. 처음 수를 구하세요. // The digits of a two-digit number add to 12. Swapping the digits gives a number 18 less than the original. Find the original number.
+ 십의 자리를 x, 일의 자리를 y라 함: x + y = 12 // Let the tens digit be x and the ones digit y: x + y = 12
+ 10y + x = 10x + y − 18
+ 정리하면 x − y = 2 // This simplifies to x − y = 2
+ x = 7, y = 5, 처음 수는 75 // x = 7 and y = 5, so the number is 75
= 해가 없거나 끝없이 많은 경우 // No solution or endlessly many
T 연립방정식 2x + ay = 6, 4x − 6y = b가 있습니다. 해가 없을 a, b와 해가 끝없이 많을 a, b의 조건을 각각 구하세요. // Consider the system 2x + ay = 6, 4x − 6y = b. Find the conditions on a and b for no solution, and for infinitely many solutions.
+ 첫째 식에 2를 곱함: 4x + 2ay = 12 // Double the first equation: 4x + 2ay = 12
+ x와 y의 계수가 모두 같아지려면 2a = −6, a = −3 // The x and y terms match when 2a = −6, so a = −3
+ b = 12이면 같은 식이므로 해가 끝없이 많음 // If b = 12 the equations are the same: infinitely many solutions
+ b ≠ 12이면 평행하므로 해가 없음 // If b ≠ 12 the lines are parallel: no solution
= 그래프로 보는 해 // Solutions as intersections
C 연립방정식의 해가 두 직선의 만나는 점의 좌표인 까닭을 설명하고, 두 직선이 만나는 모양 세 가지를 해의 개수와 연결하세요. // Explain why the solution of a system is the point where two lines cross. Then connect the three ways two lines can lie with the number of solutions.
~ gr; -1,7,-1,7; P-1,6; P1,-2; p4,2,(4, 2)
+ 직선 위의 점은 그 식을 만족함 // Every point on a line satisfies its equation
+ 만나는 점은 두 식을 함께 만족함 // The crossing point satisfies both
+ 한 점에서 만나면 해 1개, 평행하면 0개 // One crossing point gives 1 solution; parallel lines give 0
+ 두 직선이 겹치면 끝없이 많음 // Lines that coincide give infinitely many
= 바람을 타는 비행기 // Flying with the wind
A 비행기가 1800 km를 바람을 타고 갈 때 3시간, 거슬러 올 때 4시간 걸렸습니다. 바람이 없을 때의 비행기 속력과 바람의 속력을 구하세요. // A plane flies 1800 km in 3 hours with the wind and returns in 4 hours against it. Find the speed of the plane in still air and the speed of the wind.
+ 비행기 x, 바람 y (km/h)라 하면 3(x + y) = 1800, 4(x − y) = 1800 // With plane x and wind y (km/h): 3(x + y) = 1800 and 4(x − y) = 1800
+ x + y = 600, x − y = 450
+ 더하면 2x = 1050, x = 525 // Add: 2x = 1050, so x = 525
+ y = 75, 비행기 시속 525 km, 바람 시속 75 km // y = 75: plane 525 km/h, wind 75 km/h
= 두 가지 합금 // Mixing two alloys
T 합금 A에는 금이 60%, 합금 B에는 금이 85% 들어 있습니다. 두 합금을 섞어 금이 75%인 합금 200 g을 만들려면 각각 몇 g이 필요할까요? 계산하기 전에 어느 쪽이 더 많이 필요한지 어림하고 까닭도 쓰세요. // Alloy A is 60% gold and alloy B is 85% gold. How many grams of each make 200 g of 75% gold? Before calculating, predict which one you need more of and say why.
+ 75%는 85%에 더 가까우므로 B가 더 많이 필요함 // 75% is closer to 85%, so more of B is needed
+ a + b = 200, 0.6a + 0.85b = 150
+ 0.6(200 − b) + 0.85b = 150에서 0.25b = 30 // 0.6(200 − b) + 0.85b = 150 gives 0.25b = 30
+ b = 120, a = 80
+ A 80 g, B 120 g, 어림과 맞음 // 80 g of A and 120 g of B, matching the prediction
= 빵과 쿠키 만들기 // Baking for a sale
R 빵 한 판에는 밀가루 300 g과 설탕 50 g, 쿠키 한 판에는 밀가루 200 g과 설탕 100 g이 듭니다. 밀가루 2.4 kg과 설탕 800 g이 있습니다. // A tray of bread takes 300 g of flour and 50 g of sugar. A tray of cookies takes 200 g of flour and 100 g of sugar. There are 2.4 kg of flour and 800 g of sugar.
?A 재료를 남김없이 쓰려면 빵과 쿠키를 각각 몇 판 만들어야 할까요? // How many trays of each use up all the ingredients?
+ 300x + 200y = 2400, 50x + 100y = 800
+ 둘째 식에 2를 곱해 빼면 200x = 800, x = 4 // Double the second and subtract: 200x = 800, so x = 4
+ y = 6, 빵 4판과 쿠키 6판 // y = 6: 4 trays of bread and 6 of cookies
?T 빵은 한 판에 9달러, 쿠키는 한 판에 7달러를 남깁니다. 재료를 다 쓰는 경우와 빵만 8판 만드는 경우의 이익을 비교하세요. // Bread earns $9 a tray and cookies $7 a tray. Compare the profit when all ingredients are used with the profit from making only 8 trays of bread.
+ 재료를 다 쓰면 4 × 9 + 6 × 7 = 78달러 // Using everything: 4 × 9 + 6 × 7 = 78 dollars
+ 빵 8판은 밀가루 2400 g, 설탕 400 g이라 만들 수 있음 // 8 trays of bread need 2400 g of flour and 400 g of sugar, so it is possible
+ 8 × 9 = 72달러 // 8 × 9 = 72 dollars
+ 재료를 다 쓰는 쪽이 6달러 많음 // Using everything earns $6 more
?C 방정식의 해가 x = 4.5처럼 나왔다면 어떻게 해석하고 무엇을 할지 설명하세요. // If the solution had been something like x = 4.5, explain what it would mean and what you would do.
+ 판의 수는 자연수여야 하므로 그대로 쓸 수 없음 // The number of trays must be whole, so it cannot be used as it is
+ 가까운 자연수로 바꾸고 재료가 모자라지 않는지 확인함 // Try nearby whole numbers and check there are enough ingredients
+ 재료가 조금 남는 것을 받아들임 // Accept that some ingredients will be left over
= 두 대의 버스 // Two buses
R 버스 A는 30 km 앞에서 시속 60 km로 떠나고, 버스 B는 출발점에서 같은 때 시속 80 km로 같은 쪽으로 떠납니다. // Bus A starts 30 km ahead and travels at 60 km/h. Bus B leaves the terminal at the same moment in the same direction at 80 km/h.
?A x시간 뒤 출발점에서의 거리 y km를 두 버스에 대해 식으로 쓰고, B가 A를 따라잡는 때와 곳을 구하세요. // Write equations for each bus’s distance y km from the terminal after x hours. Find when and where B catches A.
+ A: y = 60x + 30, B: y = 80x
+ 80x = 60x + 30에서 x = 1.5 // 80x = 60x + 30 gives x = 1.5
+ 1시간 30분 뒤 80 × 1.5 = 120 km 되는 곳 // After 1 h 30 min, 80 × 1.5 = 120 km from the terminal
?T B가 30분 늦게 떠났다면 언제 따라잡을까요? 목적지가 200 km 떨어져 있다면 그 전에 따라잡을 수 있을까요? // If B leaves 30 minutes late, when does it catch A? If the destination is 200 km away, does B catch A before arriving?
+ B의 식은 y = 80(x − 0.5) // B’s equation becomes y = 80(x − 0.5)
+ 80x − 40 = 60x + 30에서 x = 3.5 // 80x − 40 = 60x + 30 gives x = 3.5
+ 그때 거리는 60 × 3.5 + 30 = 240 km // The distance is then 60 × 3.5 + 30 = 240 km
+ 200 km를 넘으므로 그 전에는 따라잡지 못함 // That is beyond 200 km, so B does not catch A in time
?C 식에서 60, 80, 30이 각각 그래프의 무엇에 해당하는지 설명하세요. // Explain what 60, 80 and 30 look like on the graph.
+ 60과 80은 기울기, 1시간마다 가는 거리 // 60 and 80 are slopes: the distance covered each hour
+ 30은 A의 y절편, 처음에 앞서 있던 거리 // 30 is A’s y-intercept: its head start
+ 기울기가 큰 B의 직선이 결국 위로 올라감 // B’s steeper line ends up above A’s
@g2u5
= 기울기와 절편으로 그리기 // Using slope and intercepts
A 일차함수 y = −{3|4}x + 6의 x절편, y절편, 기울기를 구하고, 그래프와 두 축으로 둘러싸인 삼각형의 넓이를 구하세요. // For y = −{3|4}x + 6, find the x-intercept, y-intercept and slope. Then find the area of the triangle between the graph and the axes.
~ gr; -1,10,-1,8; P-0.75,6
+ y절편은 6, 기울기는 −{3|4} // y-intercept 6, slope −{3|4}
+ 0 = −{3|4}x + 6에서 x = 8 // 0 = −{3|4}x + 6 gives x = 8
+ 넓이 {1|2} × 8 × 6 = 24 // Area: {1|2} × 8 × 6 = 24
= 평행한 직선 // A parallel line
A 직선 2x − y + 5 = 0과 평행하고 점 (3, −1)을 지나는 직선의 식을 구하세요. 이 직선이 점 (5, 3)을 지나는지도 확인하세요. // Find the line parallel to 2x − y + 5 = 0 through (3, −1). Check whether it also passes through (5, 3).
+ y = 2x + 5이므로 기울기는 2 // y = 2x + 5, so the slope is 2
+ y = 2x + b에 (3, −1)을 넣어 b = −7 // Put (3, −1) into y = 2x + b: b = −7
+ y = 2x − 7
+ x = 5이면 y = 3, 지남 // x = 5 gives y = 3, so it does
= 기울기의 뜻 // What slope means
C 물이 새는 물통의 물의 양이 y = −3x + 45 (x분, y L)입니다. −3과 45, 그리고 x절편이 상황에서 무엇을 뜻하는지 설명하고, 이 식을 쓸 수 있는 x의 범위를 말하세요. // The water in a leaking tank is y = −3x + 45 (x minutes, y litres). Explain what −3, 45 and the x-intercept mean, and state the values of x for which the formula makes sense.
+ −3은 1분에 3 L씩 줄어든다는 뜻 // −3 means it loses 3 L each minute
+ 45는 처음에 45 L 있었다는 뜻 // 45 means it starts with 45 L
+ x절편은 15, 15분 뒤에 빔 // The x-intercept is 15: it is empty after 15 minutes
+ 0 ≤ x ≤ 15에서만 맞음 // It works only for 0 ≤ x ≤ 15
= 귀뚜라미 온도계 // The cricket thermometer
A 어떤 귀뚜라미는 기온이 15°C일 때 1분에 80번, 20°C일 때 115번 웁니다. 울음 횟수 y가 기온 x의 일차함수일 때 식을 구하고, 1분에 150번 울면 기온이 몇 도인지 구하세요. // A cricket chirps 80 times a minute at 15°C and 115 times at 20°C. If the chirps y are a linear function of the temperature x, find the equation and the temperature when it chirps 150 times a minute.
+ 기울기 (115 − 80) ÷ (20 − 15) = 7 // Slope: (115 − 80) ÷ (20 − 15) = 7
+ 80 = 7 × 15 + b에서 b = −25, y = 7x − 25 // 80 = 7 × 15 + b gives b = −25, so y = 7x − 25
+ 150 = 7x − 25에서 x = 25, 25°C // 150 = 7x − 25 gives x = 25, so 25°C
= 넓이가 정해진 직선 // A line with a given area
T 기울기가 음수이고 y절편이 8인 직선이 있습니다. 이 직선과 두 축으로 둘러싸인 삼각형의 넓이가 20일 때 직선의 식을 구하고, 기울기가 양수일 때의 식도 구하세요. // A line has negative slope and y-intercept 8. With the axes it encloses a triangle of area 20. Find its equation. Then find the equation if the slope is positive instead.
+ x절편을 p라 하면 {1|2} × p × 8 = 20, p = 5 // Let the x-intercept be p: {1|2} × p × 8 = 20, so p = 5
+ (0, 8)과 (5, 0)을 지나므로 기울기는 −{8|5} // Through (0, 8) and (5, 0), the slope is −{8|5}
+ y = −{8|5}x + 8
+ 기울기가 양수이면 x절편이 −5, y = {8|5}x + 8 // With positive slope the x-intercept is −5: y = {8|5}x + 8
= 표만 보고 일차함수 찾기 // Spotting a linear table
C 표에서 x와 y가 일차함수인지 그래프를 그리지 않고 알아내는 방법을 설명하고, 이 표로 확인하세요. 식도 구하세요. // Explain how to tell from a table, without graphing, whether y is a linear function of x. Test this table and find its equation.
~ tb; x,1,3,4,8/y,2,8,11,23
+ x가 늘어난 만큼에 대한 y의 변화의 비가 늘 같아야 함 // The change in y divided by the change in x must always be the same
+ {8 − 2|3 − 1} = 3, {11 − 8|4 − 3} = 3, {23 − 11|8 − 4} = 3
+ x의 간격이 달라도 비를 보면 됨, 일차함수임 // The x-steps differ, but the ratio is constant, so it is linear
+ y = 3x − 1
= 두 직선의 만나는 점 // Where two lines meet
A 두 직선 y = 2x − 1과 y = −x + 8이 만나는 점을 지나고 x축에 평행한 직선과 y축에 평행한 직선의 식을 구하세요. // Find the equations of the lines parallel to the x-axis and to the y-axis that pass through the intersection of y = 2x − 1 and y = −x + 8.
+ 2x − 1 = −x + 8에서 x = 3 // 2x − 1 = −x + 8 gives x = 3
+ y = 5, 만나는 점 (3, 5) // y = 5, so they meet at (3, 5)
+ x축에 평행: y = 5 // Parallel to the x-axis: y = 5
+ y축에 평행: x = 3 // Parallel to the y-axis: x = 3
= 선분과 만나는 직선 // A line that must hit a segment
T 두 점 A(1, 6), B(5, 2)를 이은 선분이 있습니다. 직선 y = ax + 1이 이 선분과 만나는 a의 범위를 구하세요. // Segment AB joins A(1, 6) and B(5, 2). Find the values of a for which the line y = ax + 1 meets the segment.
~ gr; -1,7,-1,8; G1,6,5,2; p1,6,A; p5,2,B; p0,1; y1
+ 직선은 늘 (0, 1)을 지나고 기울기만 달라짐 // The line always passes through (0, 1); only the slope changes
+ A를 지날 때 6 = a + 1, a = 5 // Through A: 6 = a + 1, so a = 5
+ B를 지날 때 2 = 5a + 1, a = {1|5} // Through B: 2 = 5a + 1, so a = {1|5}
+ {1|5} ≤ a ≤ 5
= 눈 치우기 요금 // Snow-shovelling prices
R 표는 두 학생의 눈 치우기 요금입니다. 요금은 시간의 일차함수입니다. // The table shows what two students charge to shovel snow. Each charge is a linear function of time.
~ tb; 시간//hours,1,2,3/준//Jun,17,24,31/소라//Sora,14,23,32
?A 두 사람의 요금 y달러를 x시간의 식으로 나타내세요. // Write each student’s charge y dollars as a function of x hours.
+ 준: 1시간마다 7달러, y = 7x + 10 // Jun: $7 an hour, so y = 7x + 10
+ 소라: 1시간마다 9달러, y = 9x + 5 // Sora: $9 an hour, so y = 9x + 5
+ x = 3을 넣어 31과 32를 확인 // Check x = 3: 31 and 32
?T 요금이 같아지는 시간을 구하고, 50달러로 누구를 부르면 더 오래 맡길 수 있는지 알아보세요. // Find when the charges are equal. With $50, whom can you hire for longer?
+ 7x + 10 = 9x + 5에서 x = 2.5시간 // 7x + 10 = 9x + 5 gives x = 2.5 hours
+ 준: 7x + 10 = 50에서 x ≈ 5.7시간 // Jun: 7x + 10 = 50 gives x ≈ 5.7 hours
+ 소라: 9x + 5 = 50에서 x = 5시간 // Sora: 9x + 5 = 50 gives x = 5 hours
+ 준이 더 오래 일함 // Jun can work longer
?C 짧은 일과 긴 일에 각각 누구를 권할지 그래프의 기울기와 y절편을 써서 설명하세요. // Use slope and y-intercept to explain whom you would recommend for a short job and for a long job.
+ 소라는 y절편이 작아 짧은 일에 쌈 // Sora has the lower y-intercept, so short jobs are cheaper
+ 준은 기울기가 작아 긴 일에 쌈 // Jun has the smaller slope, so long jobs are cheaper
+ 2시간 30분이 갈림길 // The switch happens at 2 h 30 min
= 스키장 리프트 // A ski lift
R 리프트가 산 아래(높이 200 m)에서 꼭대기(높이 740 m)까지 12분 동안 일정한 빠르기로 올라갑니다. // A ski lift rises at a steady rate from the base, 200 m above sea level, to the top at 740 m in 12 minutes.
?A x분 뒤의 높이 y m를 식으로 나타내고 5분 뒤의 높이를 구하세요. // Write the height y m after x minutes, and find the height after 5 minutes.
+ 기울기 (740 − 200) ÷ 12 = 45 // Slope: (740 − 200) ÷ 12 = 45
+ y = 45x + 200
+ 45 × 5 + 200 = 425 m
?T 내려오는 리프트가 같은 때 꼭대기에서 같은 빠르기로 떠납니다. 두 리프트가 같은 높이가 되는 때와 높이를 구하세요. // A chair leaves the top at the same moment and comes down at the same rate. Find when the two chairs are at the same height, and that height.
+ 내려오는 리프트 y = −45x + 740 // The chair coming down: y = −45x + 740
+ 45x + 200 = −45x + 740에서 90x = 540 // 45x + 200 = −45x + 740 gives 90x = 540
+ x = 6, 6분 뒤 // x = 6, after 6 minutes
+ 높이 45 × 6 + 200 = 470 m // Height: 45 × 6 + 200 = 470 m
?C 리프트가 2분 동안 멈췄다면 그래프가 어떻게 달라지는지 설명하세요. // Explain how the graph changes if the lift stops for 2 minutes.
+ 멈춘 동안 높이가 그대로라 수평인 선분 // The height stays the same, so there is a horizontal segment
+ 그 뒤에는 다시 기울기 45로 오름 // Afterwards it rises again with slope 45
+ 꼭대기에 14분 만에 닿음. 전체는 한 직선이 아님 // It reaches the top at 14 minutes, and the whole graph is no longer one straight line
`);
