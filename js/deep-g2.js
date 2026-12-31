/* 중2 심화 카드. 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.deepText;

  W.g2u1 = `
# 돌고 도는 수 142857 // The merry-go-round number 142857
@ ce; 1,4,2,8,5,7,1 :: {1|7} 의 순환마디. {k|7} 는 모두 이 고리에서 시작하는 곳만 다르다 // The block of {1|7}. Every {k|7} uses the same loop from a different start
k 1,2
~ {1|7} = 0.142857142857…인데, 142857에 2를 곱하면 285714, 3을 곱하면 428571이 돼요. 숫자들이 자리만 옮겼어요! // {1|7} = 0.142857142857…. Multiply 142857 by 2 and you get 285714; by 3, 428571. The digits only change places!
? 나눗셈을 끝까지 하지 않고 {5|7} 의 순환마디를 구하고, 왜 숫자들이 자리만 옮기는지 설명하세요. // Without a long division, find the repeating block of {5|7}, and explain why the digits only shift.
- 1 ÷ 7을 할 때 나오는 나머지를 차례로 적는다 // List the remainders that appear in 1 ÷ 7
- 5 ÷ 7은 나머지 5에서 시작하는 것과 같다 // 5 ÷ 7 is the same as starting from remainder 5
> 1 → 3 → 2 → 6 → 4 → 5 → 1 :: 나머지 고리. 10배 하고 7로 나눈 나머지 // The remainder loop: times 10, then the remainder by 7
> 1, 4, 2, 8, 5, 7 :: 나머지 1, 3, 2, 6, 4, 5에서 나오는 몫 // Digits given by remainders 1, 3, 2, 6, 4, 5
> 5 → 7, 1 → 1, 3 → 4, 2 → 2, 6 → 8, 4 → 5 :: 나머지 5에서 시작해 고리를 돈다 // Start at remainder 5 and go around
> {5|7} = 0.714285714285…
^ 142857 × 5 = 714285예요. // 142857 × 5 = 714285.
? {3|7} 의 소수점 아래 100째 자리 숫자는? // What is the 100th decimal digit of {3|7}?
> {3|7} = 0.428571… :: 나머지 3에서 시작 // Start at remainder 3
> 100 = 6 × 16 + 4 → 5 :: 순환마디 428571의 넷째 숫자 // The 4th digit of the block 428571
? 분모가 13인 분수의 순환마디는 길이가 아무리 길어도 몇 자리를 넘지 않을까요? // At most how long can the repeating block of a fraction with denominator 13 be?
> 1, 2, …, 12 :: 0이 아닌 나머지는 12가지뿐 // Only 12 nonzero remainders exist
> 12 :: 12번 안에 같은 나머지가 다시 나온다. 실제로는 6자리 // A remainder must repeat within 12 steps. In fact it is 6
! {5|7} 도 1부터 시작하니 0.142857… :: 나머지 5에서 나오는 첫 숫자는 50 ÷ 7의 몫 7이다 // {5|7} also starts 0.142857… :: From remainder 5 the first digit is 50 ÷ 7, which gives 7
* 순환소수의 정체는 되풀이되는 나머지다. // Behind every repeating decimal is a loop of remainders.
---
: 일사이팔오칠. 이 여섯 숫자는 회전목마를 타고 있어요. 왜 그런지 알아볼게요. // One four two eight five seven. These six digits are riding a merry-go-round. Let us see why.
$ 142857 × 2 = 285714 :: 두 배를 했더니 같은 숫자가 자리만 바꿔 나타나요. // Double it, and the same digits appear in a new place.
? 우연일까요, 까닭이 있을까요? // Is it luck, or is there a reason?
: 비밀은 나눗셈을 할 때 남는 나머지에 있어요. 일을 칠로 나누며 나머지만 적어 볼게요. // The secret lies in the remainders. Let us divide one by seven and write down only those.
$ 1 → 3 → 2 → 6 → 4 → 5 → 1 :: 일, 삼, 이, 육, 사, 오. 그리고 다시 일. 고리가 닫혔어요. // One, three, two, six, four, five, and back to one. The loop has closed.
: 오를 칠로 나누는 것은 이 고리에 오부터 올라타는 것과 같아요. 도는 순서는 똑같고요. // Dividing five by seven is just getting on the loop at five. The order never changes.
$ {5|7} = 0.714285… :: 그래서 숫자는 칠부터 시작해 같은 차례로 나와요. // So the digits start from seven and follow in the same order.
: 칠로 나눈 나머지는 여섯 가지뿐이라 언젠가는 꼭 되풀이돼요. 분수가 순환소수가 되는 까닭이 바로 이거예요. // Only six remainders are possible, so one must come back. That is why fractions make repeating decimals.
# 유한소수가 되는 분모는 얼마나 드물까? // How rare are terminating decimals?
@ tb; ,1,5,25/1,1,5,25/2,2,10,50/4,4,20,100/8,8,40,200/16,16,80,400/32,32,160,800 :: 2의 거듭제곱과 5의 거듭제곱을 곱한 표 // Powers of 2 times powers of 5
k 3
~ {1|2}, {1|3}, {1|4}, …, {1|50}. 이 49개의 분수를 모두 소수로 고친다고 해 봐요. 딱 떨어지는 것은 몇 개나 될까요? // Imagine turning {1|2}, {1|3}, {1|4}, …, {1|50} into decimals. How many of the 49 come out exactly?
? {1|n} (n은 2부터 50까지)이 유한소수가 되는 n을 모두 찾으세요. // Find every n from 2 to 50 for which {1|n} is a terminating decimal.
- 분자가 1이라 약분되지 않으므로 분모만 본다 // The top is 1, so nothing cancels. Look only at the bottom
- n은 2와 5만의 곱이어야 한다 // n must be built only from 2s and 5s
- 표를 만들어 빠짐없이 센다 // Use a table so none is missed
> 2, 4, 8, 16, 32 :: 5가 없을 때 // No 5
> 5, 10, 20, 40 :: 5가 하나 // One 5
> 25, 50 :: 5가 둘 // Two 5s
> 5 + 4 + 2 = 11 :: 49개 가운데 11개 // 11 out of 49
^ {1|40} = 0.025, {1|32} = 0.03125. 정말 딱 떨어져요. // {1|40} = 0.025 and {1|32} = 0.03125. They really do end.
? {1|n} 이 소수점 아래 꼭 두 자리에서 끝나는 n은? // For which n does {1|n} end after exactly two decimal places?
> {1|n} = {k|100} → n은 100의 약수 || {1|n} = {k|100} → n divides 100
> 4, 20, 25, 50, 100 :: 한 자리에서 끝나는 2, 5, 10과 자연수인 1은 뺀다 // Leave out 2, 5 and 10 (one place) and 1 (whole)
? {n|210} (n은 1부터 210까지) 가운데 유한소수는 몇 개일까요? // How many of {n|210} for n from 1 to 210 are terminating?
> 210 = 2 × 3 × 5 × 7 :: 21이 약분되어야 한다 // The 21 must cancel
> 210 ÷ 21 = 10 :: 10개 // 10 of them
! {3|15} 은 분모에 3이 있으니 순환소수 :: 먼저 약분한다. {1|5} = 0.2이다 // {3|15} has a 3 below, so it repeats :: Reduce first: {1|5} = 0.2
* 약분한 다음 분모에 2와 5만 있으면 끝난다. // Reduce first. Only 2s and 5s below means it ends.
---
: 이분의 일은 영 점 오로 끝나고, 삼분의 일은 끝이 없어요. 끝나는 분수는 얼마나 있을까요? // One half ends at zero point five. One third never ends. How common are the ones that end?
$ 0.25 = {25|100} :: 끝나는 소수는 십, 백, 천을 분모로 쓸 수 있어요. // A decimal that ends can be written over ten, a hundred or a thousand.
$ 100 = 2 × 2 × 5 × 5 :: 십의 재료는 이와 오뿐이에요. // And those are made only of twos and fives.
? 그럼 분모에 삼이 하나라도 있으면 어떻게 될까요? // So what happens if there is even one three below?
: 아무리 곱해도 십, 백, 천이 될 수 없어요. 그래서 영원히 끝나지 않죠. // No multiplying will ever turn it into ten or a hundred or a thousand, so it never ends.
$ 2, 4, 8, 16, 32 :: 이제 이와 오로만 만든 수를 모아요. 이만 쓰면 다섯 개. // Now collect numbers built from twos and fives. With twos alone there are five.
$ 5, 10, 20, 40, 25, 50 :: 오를 하나 쓰면 네 개, 두 개 쓰면 두 개. // With one five there are four, and with two fives, two.
: 모두 열한 개. 마흔아홉 개 가운데 열한 개뿐이니, 딱 떨어지는 분수가 오히려 귀한 손님이에요. // Eleven in all, out of forty-nine. The fractions that come out even are the rare guests.
`;

  W.g2u2 = `
# 계산기에 안 들어가는 두 수 겨루기 // Two numbers too big for a calculator
@ tb; 2^60,3^40,5^25/4096^5,6561^5,3125^5 :: 지수를 5로 맞추면 밑만 비교하면 된다 // With exponent 5 everywhere, just compare the bases
k 1
~ 2^60, 3^40, 5^25 가운데 누가 가장 클까요? 60번이나 곱한 2일까요, 밑이 가장 큰 5일까요? // Which is greatest: 2^60, 3^40 or 5^25? The 2 multiplied 60 times, or the 5 with the largest base?
? 세 수의 크기를 비교하세요. // Put the three numbers in order.
- 밑이 다르면 지수를 똑같이 맞춘다 // The bases differ, so make the exponents equal
- 60, 40, 25의 최대공약수를 지수로 쓴다 // Use the greatest common factor of 60, 40 and 25
> 2^60 = (2^12)^5 = 4096^5 :: 60 = 12 × 5
> 3^40 = (3^8)^5 = 6561^5 :: 40 = 8 × 5
> 5^25 = (5^5)^5 = 3125^5 :: 25 = 5 × 5
> 5^25 < 2^60 < 3^40 :: 3125 < 4096 < 6561
^ 2^60은 약 1.15 × 10^18, 3^40은 약 1.22 × 10^19예요. // 2^60 is about 1.15 × 10^18 and 3^40 about 1.22 × 10^19.
? 2^30 × 5^27은 몇 자리 수일까요? // How many digits does 2^30 × 5^27 have?
> 2^3 × (2 × 5)^27 = 8 × 10^27 :: 짝을 지어 10을 만든다 // Pair up to make tens
> 28자리 || 28 digits :: 8 뒤에 0이 27개 // An 8 and 27 zeros
? 3^20과 8^11 가운데 큰 것은? // Which is greater, 3^20 or 8^11?
> 3^20 = 9^10,  8^11 = 8 × 8^10 :: 지수를 10으로 // Make the exponent 10
> 9^10 ÷ 8^10 = (1.125)^10 ≈ 3.2 :: 8배보다 작다. 8^11이 크다 // Less than 8 times, so 8^11 is greater
! 지수가 가장 큰 2^60이 가장 크다 :: 밑도 함께 봐야 한다. 지수를 맞춘 뒤 밑을 비교한다 // 2^60 has the largest exponent, so it is greatest :: The base matters too. Match exponents, then compare bases
* 큰 거듭제곱은 지수를 맞추거나 10을 만들어 비교한다. // Compare huge powers by matching exponents or making tens.
---
: 거대한 수 셋이 씨름판에 올라왔어요. 이의 육십제곱, 삼의 사십제곱, 오의 이십오제곱. // Three giants step into the ring: two to the sixtieth, three to the fortieth and five to the twenty-fifth.
? 누가 이길 것 같나요? 하나를 골라 보세요. // Who do you think wins? Pick one.
: 무게를 재려면 저울 눈금이 같아야 하죠. 지수를 똑같이 맞춰 줄게요. // To weigh them fairly we need the same scale, so let us make the exponents equal.
$ 60 = 12 × 5,   40 = 8 × 5,   25 = 5 × 5 :: 세 지수를 모두 나누는 수는 오예요. // Five divides all three exponents.
$ (2^12)^5 = 4096^5 :: 이를 열두 번 곱하면 사천구십육. 그것의 다섯제곱이에요. // Twelve twos make four thousand ninety-six, all to the fifth.
$ (3^8)^5 = 6561^5 :: 삼은 육천오백육십일의 다섯제곱. // The three becomes six thousand five hundred sixty-one to the fifth.
$ (5^5)^5 = 3125^5 :: 오는 삼천백이십오의 다섯제곱이고요. // And the five becomes three thousand one hundred twenty-five to the fifth.
: 이제 밑만 비교하면 끝. 삼의 사십제곱이 챔피언이에요! // Now just compare the bases. Three to the fortieth is the champion!
# 모르는 지수끼리 곱하기 // Multiply exponents you cannot find
@ ex; 2^a = 3; 3^b = 16; 2^(ab) = 16 :: 두 식을 이어 붙이면 a, b를 몰라도 ab를 안다 // Chain the two and you know ab without knowing a or b
k 1
~ 2^a = 3이 되는 a는 자연수가 아니에요. 정확히 쓰기도 어려워요. 그런데도 답이 나오는 문제가 있어요. // The a with 2^a = 3 is not a whole number and is hard to write down. Yet some questions about it have clean answers.
? 2^a = 3이고 3^b = 16일 때 ab의 값을 구하세요. (지수가 자연수가 아니어도 지수법칙은 성립해요.) // If 2^a = 3 and 3^b = 16, find ab. (The exponent laws hold even when exponents are not whole numbers.)
- a와 b를 따로 구하지 않는다 // Do not try to find a and b
- 둘째 식의 3 자리에 2^a를 넣는다 // Replace the 3 in the second equation by 2^a
> 3^b = (2^a)^b :: 3 = 2^a이므로 // Because 3 = 2^a
> 2^(ab) = 16 = 2^4 :: 밑이 같아졌다 // The bases now match
> ab = 4
^ 계산기로 a ≈ 1.585, b ≈ 2.524이고 곱하면 약 4예요. // A calculator gives a ≈ 1.585 and b ≈ 2.524, whose product is about 4.
? 2^x = 5, 5^y = 7, 7^z = 32일 때 xyz의 값은? // If 2^x = 5, 5^y = 7 and 7^z = 32, find xyz.
> 32 = 7^z = (5^y)^z = (2^x)^(yz) = 2^(xyz) :: 차례로 바꿔 넣는다 // Substitute one after another
> xyz = 5 :: 32 = 2^5
? 6^x = 4, 6^y = 9일 때 x + y의 값은? // If 6^x = 4 and 6^y = 9, find x + y.
> 6^x × 6^y = 6^(x + y) = 36 :: 두 식을 곱한다 // Multiply the equations
> x + y = 2
! 2^a × 3^b = 2^(ab) :: 밑이 다른 곱은 합칠 수 없다. (2^a)^b일 때만 지수를 곱한다 // 2^a × 3^b = 2^(ab) :: Different bases do not combine. Multiply exponents only in (2^a)^b
* 하나하나 못 구해도 필요한 묶음은 구할 수 있다. // You may not find each one, but you can find the combination you need.
---
: 이의 에이제곱이 삼이래요. 에이는 일이면 이, 이이면 사. 그러니 일과 이 사이 어딘가예요. // Two to the a is three. With a equal to one we get two, and with two we get four. So a is somewhere in between.
? 정확한 값을 모르는데 문제를 풀 수 있을까요? // Can we solve anything without its exact value?
: 문제가 묻는 것은 에이가 아니라 에이 곱하기 비예요. 여기에 길이 있어요. // The question does not ask for a. It asks for a times b, and that opens a door.
$ 3^b = 16 :: 이 식에 삼이 보이죠? 그런데 삼은 이의 에이제곱이었어요. // See the three here? But three was two to the a.
$ (2^a)^b = 16 :: 삼을 빼고 그 자리에 끼워 넣어요. 부품을 갈아 끼우듯이요. // Take out the three and slip that in, like swapping a part.
$ 2^(ab) = 2^4 :: 거듭제곱의 거듭제곱은 지수끼리 곱하니까 에이비가 나타났어요! 십육은 이의 네제곱이고요. // A power of a power multiplies the exponents, so a b appears! And sixteen is two to the fourth.
$ ab = 4 :: 그래서 답은 사. 에이도 비도 끝내 모르지만 상관없어요. // So the answer is four. We never learned a or b, and it does not matter.
: 고등학교에서 로그를 배우면 이 에이에 진짜 이름이 생겨요. 오늘은 미리 악수만 한 거예요. // In high school, logarithms will give this a its real name. Today you just shook hands.
`;

  W.g2u3 = `
# 해만 보고 부등식의 정체 알아내기 // Work backwards from the solution
@ nl; 0; 5; 1; o3; l3; o2.5; t2.5:5/2 :: 첫 부등식의 해 x < 3에서 a의 부호가 드러난다 // The solution x < 3 gives away the sign of a
k 2,3
~ 부등식 ax + b > 0의 계수는 지워졌는데 해만 남아 있어요. "해는 x < 3." 이 한마디에 단서가 두 개나 숨어 있어요. // The coefficients of ax + b > 0 are smudged, but the solution is left: "x < 3." Two clues hide in those few words.
? 부등식 ax + b > 0의 해가 x < 3일 때, (a + b)x + 2a − b < 0의 해를 구하세요. // If ax + b > 0 has the solution x < 3, solve (a + b)x + 2a − b < 0.
- 부등호의 방향이 바뀐 것에서 a의 부호를 안다 // The flipped sign tells us the sign of a
- b를 a로 나타내어 문자를 하나로 줄인다 // Write b in terms of a to leave one letter
> a < 0, −{b|a} = 3 :: ax > −b를 a로 나누며 방향이 바뀌었다 // Dividing ax > −b by a flipped the sign
> b = −3a
> (a − 3a)x + 2a + 3a < 0 → −2ax < −5a :: b 자리에 −3a를 넣는다 // Put −3a in place of b
> x < {5|2} :: −2a > 0이므로 방향은 그대로 // −2a > 0, so the sign stays
^ a = −1이면 b = 3이고 2x − 5 < 0, x < 2.5예요. // With a = −1, b = 3: 2x − 5 < 0, so x < 2.5.
? 부등식 (a − 2)x > 3a − 6의 해가 x < 3이 되는 a의 조건은? // For which a does (a − 2)x > 3a − 6 have the solution x < 3?
> (a − 2)x > 3(a − 2) :: 오른쪽을 묶는다 // Factor the right side
> a < 2 :: 나눌 때 방향이 바뀌어야 한다 // Dividing must flip the sign
? 부등식 ax + b > 0의 해가 x > −2일 때 bx − 4a ≥ 0의 해는? // If ax + b > 0 has the solution x > −2, solve bx − 4a ≥ 0.
> a > 0, b = 2a :: 방향이 그대로이므로 양수 // The sign did not flip, so a is positive
> 2ax ≥ 4a → x ≥ 2
! −2ax < −5a에서 x > {5|2} :: a가 음수이면 −2a는 양수이다. 문자 앞의 −만 보고 뒤집지 않는다 // From −2ax < −5a, x > {5|2} :: If a is negative, −2a is positive. Do not flip just because you see a minus
* 문자로 나눌 때는 그 문자의 부호부터 확인한다. // Before dividing by a letter, find its sign.
---
: 탐정 놀이를 해 볼까요? 부등식의 숫자가 지워졌어요. 남은 건 해뿐이에요. // Time for detective work. The numbers in an inequality are gone. Only the solution survives.
$ ax + b > 0 → x < 3 :: 처음에는 크다였는데 답에서는 작다가 됐어요. // It began with greater than, but the answer says less than.
? 방향은 언제 뒤집히죠? // When does the sign flip?
: 음수로 나눌 때예요. 그러니 에이는 음수! 첫 번째 단서를 찾았어요. // When we divide by a negative. So a is negative! That is clue number one.
$ b = −3a :: 경계가 삼이니까 비는 에이의 마이너스 세 배. 두 번째 단서예요. // The boundary is three, so b is minus three times a. Clue number two.
$ −2ax < −5a :: 새 부등식에 넣어서 정리하면 이렇게 돼요. // Put it in the new inequality and tidy up.
: 여기가 함정이에요. 마이너스 이에이는 음수처럼 생겼지만, 에이가 음수니까 사실은 양수예요. // Here is the trap. Minus two a looks negative, but a itself is negative, so it is really positive.
$ x < {5|2} :: 양수로 나누니 방향은 그대로. 엑스는 이분의 오보다 작아요. // Dividing by a positive keeps the sign, so x is less than five halves.
: 글자의 생김새가 아니라 진짜 부호를 물어보세요. // Do not trust how a letter looks. Ask for its real sign.
# 긴 의자는 몇 개? // How many benches are there?
@ nl; 15; 23; 1; c17; c21; s17,21 :: 의자의 수는 17개부터 21개까지 // Between 17 and 21 benches
k 5,2
~ 강당의 긴 의자에 학생들이 앉아요. 한 의자에 4명씩 앉으면 7명이 못 앉고, 5명씩 앉으면 의자 2개가 비고 마지막 의자에는 1명 이상 5명 이하가 앉아요. // Students sit on benches in a hall. With 4 to a bench, 7 are left standing. With 5 to a bench, 2 benches stay empty and the last one used holds from 1 to 5 students.
? 의자의 수로 될 수 있는 값을 모두 구하세요. // Find every possible number of benches.
- 의자를 x개로 놓으면 학생 수는 식 하나로 나온다 // Call the number of benches x. That fixes the number of students
- 마지막 의자에 1명일 때와 5명일 때가 경계이다 // The limits are 1 student and 5 students on the last bench
> 4x + 7 :: 학생 수 // Number of students
> 5(x − 3) + 1 ≤ 4x + 7 ≤ 5(x − 3) + 5 :: 꽉 찬 의자는 x − 3개 // x − 3 benches are full
> 5x − 14 ≤ 4x + 7 → x ≤ 21 :: 왼쪽 부등식 // The left inequality
> 4x + 7 ≤ 5x − 10 → x ≥ 17 :: 오른쪽 부등식 // The right inequality
> 17, 18, 19, 20, 21 :: 학생은 75명부터 91명 // From 75 to 91 students
^ x = 17이면 75명. 5명씩 의자 15개에 꼭 맞고 2개가 비어요. // With x = 17 there are 75 students: exactly 15 benches of 5, with 2 empty.
? 사탕을 한 명에게 3개씩 주면 8개가 남고, 5개씩 주면 마지막 한 명은 1개 이상 5개 미만을 받아요. 학생 수는? // Giving 3 candies each leaves 8 over. Giving 5 each, the last student gets at least 1 but fewer than 5. How many students are there?
> 1 ≤ 3x + 8 − 5(x − 1) < 5 :: 마지막 학생이 받는 사탕 // What the last student gets
> 1 ≤ 13 − 2x < 5 → 4 < x ≤ 6 :: 5명 또는 6명 // 5 or 6 students
? 처음 문제에서 학생이 90명보다 많다면 의자는 몇 개일까요? // In the first problem, suppose there are more than 90 students. How many benches are there?
> 4x + 7 > 90 → x > 20.75 :: 21개, 학생 91명 // 21 benches and 91 students
! 꽉 찬 의자를 x − 2개로 센다 :: 빈 의자 2개와 덜 찬 마지막 의자 1개를 모두 뺀다 // Count x − 2 full benches :: Take away the 2 empty ones and also the last, partly filled one
* "몇 명 이상 몇 명 이하"는 부등식 두 개다. // "At least this, at most that" means two inequalities.
---
: 강당에 의자가 몇 개인지 아무도 안 세어 봤대요. 앉아 본 이야기만으로 알아낼 수 있을까요? // Nobody counted the benches in the hall. Can we work it out just from how people sat?
$ 4x + 7 :: 네 명씩 앉으면 일곱 명이 남으니, 학생은 사엑스 더하기 칠 명이에요. // Four to a bench leaves seven standing, so there are four x plus seven students.
? 다섯 명씩 앉을 때 꽉 찬 의자는 몇 개일까요? // With five to a bench, how many benches are full?
: 두 개가 비었고 마지막 하나는 덜 찼을 수 있어요. 그래서 확실히 꽉 찬 것은 엑스 빼기 삼이에요. // Two are empty and the last may be partly filled. So x minus three are surely full.
$ 5(x − 3) + 1 :: 마지막 의자에 한 명만 앉았을 때가 가장 적은 경우. // The fewest students: only one on the last bench.
$ 5(x − 3) + 5 :: 다섯 명이 다 앉았을 때가 가장 많은 경우. // The most: all five seats taken.
$ 17 ≤ x ≤ 21 :: 학생 수가 그 사이에 있어야 하니 의자는 열일곱에서 스물한 개예요. // The number of students lies between, so there are seventeen to twenty-one benches.
: 답이 하나로 딱 정해지지 않아도 괜찮아요. 부등식은 가능한 모든 답을 한꺼번에 보여 주거든요. // It is fine that there is no single answer. An inequality shows you all the possibilities at once.
`;

  W.g2u4 = `
# 닭 백 마리 문제 // The hundred fowls problem
@ tb; 수탉//rooster,0,4,8,12/암탉//hen,25,18,11,4/병아리//chick,75,78,81,84 :: 수탉이 4마리씩 늘면 암탉은 7마리씩 준다 // Every 4 more roosters means 7 fewer hens
k 1,3
~ 1500년 전 중국 책에 나오는 문제예요. 수탉은 한 마리에 5냥, 암탉은 3냥, 병아리는 세 마리에 1냥. 100냥으로 꼭 100마리를 사요. // From a Chinese book 1500 years old: a rooster costs 5 coins, a hen 3 coins, and three chicks cost 1 coin. Buy exactly 100 birds with 100 coins.
? 살 수 있는 방법을 모두 구하세요. // Find every way to do it.
- 미지수는 3개인데 식은 2개뿐이다 // There are three unknowns but only two equations
- 하나를 없애 미지수가 2개인 식으로 만든다 // Remove one to leave an equation in two unknowns
- 마릿수는 0 이상의 정수라는 조건을 쓴다 // Use the fact that the numbers are whole and not negative
> x + y + z = 100,  5x + 3y + {z|3} = 100 :: 수탉 x, 암탉 y, 병아리 z // x roosters, y hens, z chicks
> 15x + 9y + z = 300 → 14x + 8y = 200 :: 둘째 식에 3을 곱하고 첫 식을 뺀다 // Triple the second and subtract the first
> 7x + 4y = 100 :: 2로 나눈다 // Divide by 2
> (0, 25), (4, 18), (8, 11), (12, 4) :: 4y와 100이 4의 배수이므로 x도 4의 배수 // 4y and 100 are multiples of 4, so x is too
> z = 75, 78, 81, 84
^ (8, 11, 81): 40 + 33 + 27 = 100냥, 8 + 11 + 81 = 100마리. // (8, 11, 81): 40 + 33 + 27 = 100 coins and 8 + 11 + 81 = 100 birds.
? 3달러짜리 공책과 5달러짜리 펜을 섞어 정확히 41달러어치 사는 방법은 몇 가지일까요? // In how many ways can you spend exactly $41 on $3 notebooks and $5 pens, buying some of each?
> 3x + 5y = 41
> (12, 1), (7, 4), (2, 7) :: x가 5 줄 때마다 y는 3 는다. 3가지 // x drops by 5 as y rises by 3: 3 ways
? 4x + 6y = 25를 만족하는 자연수의 쌍은 몇 개일까요? // How many pairs of natural numbers satisfy 4x + 6y = 25?
> 0개 || none :: 왼쪽은 언제나 짝수, 오른쪽은 홀수 // The left is always even and the right is odd
! 미지수가 식보다 많으니 못 푼다 :: 자연수라는 조건이 있으면 답이 몇 개로 좁혀진다 // More unknowns than equations, so it cannot be solved :: Whole-number conditions narrow it to a few answers
* 식이 모자라면 "자연수"라는 조건이 숨은 식이다. // When equations run short, "whole number" is the hidden one.
---
: 천오백 년 전 책에서 튀어나온 문제예요. 백 냥으로 닭 백 마리를 사 오래요. // Here is a puzzle from a book fifteen hundred years old. Buy one hundred birds with one hundred coins.
$ x + y + z = 100 :: 마릿수의 식 하나. // One equation counts the birds.
$ 5x + 3y + {z|3} = 100 :: 돈의 식 하나. 병아리는 셋에 한 냥이라 삼으로 나눴어요. // One counts the coins. Chicks are three for a coin, so we divide by three.
? 모르는 것은 셋인데 식은 둘뿐이에요. 풀 수 있을까요? // Three unknowns, but only two equations. Can it be done?
: 일단 하나라도 없애요. 병아리를 지우면 수탉과 암탉만 남아요. // First get rid of one. Remove the chicks and only roosters and hens are left.
$ 7x + 4y = 100 :: 깔끔한 식이 됐어요. 분수라면 답이 끝없이 많겠죠. // A tidy equation. With fractions allowed it would have endless answers.
: 하지만 닭 반 마리는 못 사요! 둘 다 자연수나 영이어야 하죠. 그래서 엑스는 사의 배수예요. // But you cannot buy half a hen! Both must be whole numbers, so x has to be a multiple of four.
$ (0, 25), (4, 18), (8, 11), (12, 4) :: 네 가지 방법이 나왔어요. 수탉 넷이 늘면 암탉 일곱이 줄어요. // Four ways appear. Four more roosters means seven fewer hens.
: 이런 문제를 디오판토스 방정식이라고 해요. 자연수라는 말 한마디가 식 하나의 몫을 한답니다. // These are called Diophantine equations. The words "whole number" do the work of an extra equation.
# 잘못 본 두 사람에게서 진실 찾기 // Find the truth from two mistakes
@ ex; ax + 3y = 1; 4x + by = 2 :: 한 사람은 a를, 다른 사람은 b를 잘못 보았다 // One misread a, the other misread b
k 1,3
~ 준이는 연립방정식 ax + 3y = 1, 4x + by = 2에서 a를 잘못 보고 x = 2, y = −3을, 서아는 b를 잘못 보고 x = 2, y = −5를 얻었어요. // For the system ax + 3y = 1, 4x + by = 2, Jun misread a and got x = 2, y = −3. Seoa misread b and got x = 2, y = −5.
? 바른 해를 구하세요. // Find the correct solution.
- 틀린 사람도 제대로 본 식에서는 맞다 // Each person is still right about the equation they read correctly
- 준이의 답은 둘째 식에, 서아의 답은 첫 식에 넣는다 // Put Jun's answer in the second equation and Seoa's in the first
> 4 × 2 + b × (−3) = 2 → b = 2 :: 준이는 둘째 식을 바르게 보았다 // Jun read the second equation correctly
> a × 2 + 3 × (−5) = 1 → a = 8 :: 서아는 첫 식을 바르게 보았다 // Seoa read the first equation correctly
> 8x + 3y = 1, 4x + 2y = 2
> y = 1 − 2x → 8x + 3 − 6x = 1 → x = −1, y = 3 :: 대입법 // By substitution
^ 8 × (−1) + 3 × 3 = 1, 4 × (−1) + 2 × 3 = 2. 맞아요. // 8 × (−1) + 3 × 3 = 1 and 4 × (−1) + 2 × 3 = 2. Both hold.
? 연립방정식 x + 2y = k, 3x − y = 5의 해가 x = 3일 때 k는? // The system x + 2y = k, 3x − y = 5 has a solution with x = 3. Find k.
> 9 − y = 5 → y = 4 :: 바르게 아는 식부터 쓴다 // Use the fully known equation first
> k = 3 + 8 = 11
? 준이가 잘못 본 a의 값은 얼마였을까요? // What value of a did Jun read by mistake?
> 2a − 9 = 1 → a = 5 :: 준이의 답은 잘못 본 첫 식은 만족한다 // Jun's answer satisfies the misread first equation
! 준이의 답을 첫 식에 넣어 a를 구한다 :: 그 a는 잘못 본 값이다. 바르게 본 식에만 넣는다 // Put Jun's answer into the first equation to find a :: That gives the misread value. Use only the equation read correctly
* 틀린 답 속에도 맞는 정보가 있다. 무엇을 제대로 보았는지 찾는다. // Even a wrong answer carries true information. Find what was read correctly.
---
: 두 친구가 같은 문제를 풀었는데 둘 다 틀렸어요. 그런데 틀린 답 두 개만으로 바른 답을 찾을 수 있어요. // Two friends did the same problem and both got it wrong. Yet two wrong answers are enough to find the right one.
? 어떻게 틀린 답에서 진실을 얻을까요? // How can wrong answers tell the truth?
: 준이는 에이를 잘못 봤지만 둘째 식은 제대로 봤어요. 그러니 준이의 답은 둘째 식에는 꼭 맞아요. // Jun misread a, but read the second equation correctly. So Jun's answer must fit the second equation.
$ 8 − 3b = 2 → b = 2 :: 준이의 답을 둘째 식에 넣으니 비가 나왔어요. // Put it in the second equation and b comes out: two.
$ 2a − 15 = 1 → a = 8 :: 서아는 첫 식을 제대로 봤으니 서아의 답은 첫 식에. 에이는 팔. // Seoa read the first one correctly, so use Seoa's answer there. a is eight.
: 지워졌던 두 수가 모두 돌아왔어요. 이제 평범한 연립방정식이에요. // Both lost numbers are back. Now it is an ordinary system.
$ x = −1, y = 3 :: 풀면 엑스는 마이너스 일, 와이는 삼. // Solve it: x is minus one and y is three.
: 틀린 답을 바로 버리지 마세요. 어디까지 맞았는지 살피면 그 안에 길이 있어요. // Do not throw a wrong answer away at once. Ask how far it was right, and it may show you the way.
`;

  W.g2u5 = `
# L자 땅을 직선 하나로 똑같이 나누기 // Halve an L-shaped field with one line
@ gr; -1,8,-1,9; =; b0,0,6,2; b0,2,2,8; P-2,7; p3,1,(3, 1); p1,5,(1, 5) :: 직사각형의 한가운데를 지나는 직선은 그 직사각형을 반으로 나눈다 // A line through the centre of a rectangle halves it
k 5,2
~ 두 직사각형을 붙인 L자 모양의 밭이 있어요. 곧은 울타리 하나로 넓이를 똑같이 나누고 싶어요. // An L-shaped field is made of two rectangles. One straight fence must split it into equal areas.
? 직사각형 하나는 (0, 0)부터 (6, 2)까지, 다른 하나는 (0, 2)부터 (2, 8)까지입니다. 넓이를 이등분하는 직선의 식을 구하세요. // One rectangle runs from (0, 0) to (6, 2), the other from (0, 2) to (2, 8). Find a line that halves the total area.
- 직사각형의 중심을 지나는 직선은 언제나 그 직사각형을 이등분한다 // Any line through a rectangle's centre halves it
- 두 중심을 모두 지나게 한다 // Make the line pass through both centres
> (3, 1), (1, 5) :: 두 직사각형의 중심 // The two centres
> {5 − 1|1 − 3} = −2 :: 기울기 // The slope
> 1 = −2 × 3 + b → b = 7
> y = −2x + 7
^ 두 직사각형을 각각 반으로 나누었으니 합쳐도 똑같이 반이에요. 전체 24, 반은 12. // Each rectangle is halved, so the whole is too: 24 in all, 12 on each side.
? 평행사변형의 네 꼭짓점이 (0, 0), (5, 1), (7, 5), (2, 4)입니다. 점 (0, 2)를 지나며 넓이를 이등분하는 직선은? // A parallelogram has vertices (0, 0), (5, 1), (7, 5) and (2, 4). Which line through (0, 2) halves its area?
> ({0 + 7|2}, {0 + 5|2}) = (3.5, 2.5) :: 대각선의 중점이 중심 // The midpoint of a diagonal is the centre
> {2.5 − 2|3.5} = {1|7} → y = {1|7}x + 2
? 가운데에 직사각형 구멍이 뚫린 직사각형 종이가 있어요. 구멍이 어디 있든 남은 종이를 직선으로 이등분하는 방법은? // A rectangular sheet has a rectangular hole somewhere in it. How do you halve what is left with one straight cut?
> 종이의 중심과 구멍의 중심을 잇는다 || Join the centre of the sheet to the centre of the hole :: 종이의 반에서 구멍의 반을 뺀다 // Half the sheet minus half the hole
! 직선이 꼭 꼭짓점을 지나야 한다 :: 중심만 지나면 어느 방향이든 직사각형을 이등분한다 // The line must go through a corner :: Any direction works as long as it passes through the centre
* 넓이의 반을 물으면 중심을 찾는다. // Asked for half the area? Look for the centre.
---
: 엘 자 모양 밭을 자매가 똑같이 나눠 가지려고 해요. 울타리는 곧게 하나만 칠 수 있어요. // Two sisters want to split an L-shaped field fairly, using a single straight fence.
? 직사각형 하나라면 어디에 울타리를 치면 될까요? // If it were just one rectangle, where would the fence go?
: 한가운데만 지나면 돼요. 가로든 세로든 비스듬하든, 양쪽이 돌려서 꼭 겹치거든요. // Anywhere through the centre. Straight or slanted, the two halves match when you turn one around.
$ (3, 1) :: 아래 직사각형의 한가운데는 삼 콤마 일. // The centre of the lower one is three comma one.
$ (1, 5) :: 위쪽은 일 콤마 오예요. // The centre of the upper one is one comma five.
: 한 직선이 두 중심을 모두 지나면 두 직사각형이 한꺼번에 반으로 갈라져요. // If one line passes through both centres, both rectangles are halved at once.
$ −{4|2} = −2 :: 왼쪽으로 이 가면 위로 사 올라가니 기울기는 마이너스 이. // Going left two takes you up four, so the slope is minus two.
$ y = −2x + 7 :: 이 직선이 울타리의 식이에요. // And this is the equation of the fence.
: 복잡한 모양도 아는 모양으로 쪼개면 길이 보여요. // Split a strange shape into familiar ones and the way becomes clear.
# 꺾인 그래프와 만나는 직선 // A line that meets a V-shaped graph
@ gr; -2,9,-1,8; =; A1,2; P0.5,2; p0,2,(0, 2); p8,6,(8, 6); p2,0 :: y = ∣x − 2∣ 는 x = 2에서 꺾인 두 직선이다 // y = ∣x − 2∣ is two straight lines joined at x = 2
k 1,5
~ y = ∣x − 2∣의 그래프는 V자 모양이에요. 배운 적이 없어 보여도 사실은 일차함수 두 개를 이어 붙인 거예요. // The graph of y = ∣x − 2∣ is a V. It may look new, but it is just two linear functions joined together.
? y = ∣x − 2∣와 y = {1|2}x + 2의 그래프로 둘러싸인 삼각형의 넓이를 구하세요. // Find the area of the triangle enclosed by y = ∣x − 2∣ and y = {1|2}x + 2.
- x가 2보다 클 때와 작을 때로 나누어 절댓값을 없앤다 // Split at x = 2 to remove the absolute value
- 만나는 두 점을 구한다 // Find the two crossing points
- 삼각형을 직사각형으로 감싸 넓이를 구한다 // Box the triangle in and subtract
> x ≥ 2: x − 2 = {1|2}x + 2 → (8, 6)
> x < 2: −x + 2 = {1|2}x + 2 → (0, 2)
> 8 × 6 − {1|2} × 2 × 2 − {1|2} × 6 × 6 − {1|2} × 8 × 4 = 12 :: 꼭짓점 (0, 2), (2, 0), (8, 6)을 감싼 8 × 6에서 뺀다 // Box (0, 2), (2, 0), (8, 6) in an 8 × 6 rectangle and subtract
^ x = 2에서 세로 길이는 3. {1|2} × 3 × 8 = 12로도 나와요. // At x = 2 the vertical width is 3, and {1|2} × 3 × 8 = 12 as well.
? y = ∣x − 2∣와 y = k의 그래프로 둘러싸인 삼각형의 넓이가 9일 때 양수 k는? // The triangle enclosed by y = ∣x − 2∣ and y = k has area 9. Find the positive number k.
> 밑변 2k, 높이 k || base 2k, height k :: 두 직선의 기울기가 1, −1 // The slopes are 1 and −1
> k^2 = 9 → k = 3
? y = ∣x − 2∣와 y = ax + 2가 꼭 한 점에서 만나는 양수 a의 조건은? // For which positive a do y = ∣x − 2∣ and y = ax + 2 meet at just one point?
> (0, 2)에서는 늘 만난다 || They always meet at (0, 2)
> a ≥ 1 :: 오른쪽 가지의 기울기 1보다 가파르거나 같으면 다시 만나지 않는다 // As steep as the right arm or steeper, it never meets it again
! ∣x − 2∣ = x − 2로만 푼다 :: x < 2이면 −x + 2이다. 만나는 점 하나를 놓친다 // Use only ∣x − 2∣ = x − 2 :: For x < 2 it is −x + 2. You would miss one crossing
* 절댓값 그래프는 꺾이는 곳에서 나누면 일차함수 두 개. // Split an absolute value graph at its corner and you have two linear functions.
---
: 새의 날개처럼 생긴 그래프가 있어요. 낯설어 보이지만 겁먹지 마세요. // Here is a graph shaped like a bird in flight. It looks strange, but do not worry.
$ y = ∣x − 2∣ :: 절댓값은 음수가 되려는 순간 부호를 바꿔 위로 튕겨 올려요. // An absolute value bounces back up the moment it would go negative.
? 어디에서 튕길까요? // Where does it bounce?
: 안쪽이 영이 되는 곳, 엑스가 이일 때예요. 거기서 왼쪽 날개와 오른쪽 날개로 나뉘어요. // Where the inside is zero, at x equals two. There it splits into a left wing and a right wing.
$ x − 2,   −x + 2 :: 오른쪽은 올라가는 직선, 왼쪽은 내려오는 직선. 둘 다 아는 사이죠? // The right wing is a rising line, the left a falling one. Old friends, both.
$ (8, 6),   (0, 2) :: 날개마다 따로 만나는 점을 구해요. 두 점이 나왔어요. // Find the crossing on each wing separately. We get two points.
$ 48 − 2 − 18 − 16 = 12 :: 삼각형을 직사각형으로 감싸고 남는 귀퉁이 셋을 떼면 십이. // Wrap the triangle in a rectangle and cut off three corners. Twelve is left.
: 어려운 그래프도 꺾인 곳에서 자르면 쉬운 조각이 돼요. // Cut a hard graph at its corner and you get easy pieces.
`;

  W.g2u6 = `
# 넓이는 그대로, 모양만 바꾸기 // Change the shape, keep the area
@ gr; -0.5,8.8,-0.8,4.6; =; !; s0,0,5,0,5,3,1,4,0,0; d1,4,5,0; s5,3,8,0,5,0; d1,4,8,0; n1,4.35,A; n-0.3,-0.35,B; n5,-0.4,C; n5.4,3.3,D; n8.3,-0.35,E :: DE ∥ AC이면 △ACD와 △ACE의 넓이가 같다 // If DE ∥ AC, triangles ACD and ACE have equal areas
k 6
~ 사각형 모양의 밭을 넓이가 똑같은 삼각형 밭으로 바꾸고 싶어요. 재지도 않고, 평행선 하나만 그어서요. // A four-sided field must become a triangular one with exactly the same area. No measuring, just one parallel line.
? A(1, 4), B(0, 0), C(5, 0), D(5, 3)인 사각형 ABCD와 넓이가 같은 삼각형 ABE를 만드세요. E는 BC의 연장선 위의 점입니다. // For quadrilateral ABCD with A(1, 4), B(0, 0), C(5, 0), D(5, 3), make triangle ABE with the same area, where E is on BC extended.
- 대각선 AC로 사각형을 두 삼각형으로 나눈다 // Split the quadrilateral with diagonal AC
- △ACD를 넓이가 같은 △ACE로 바꾼다 // Swap △ACD for a △ACE of equal area
- 밑변 AC가 같으니 D와 E의 높이가 같으면 된다 // The base AC is shared, so D and E need equal heights
> 기울기 {0 − 4|5 − 1} = −1 || slope {0 − 4|5 − 1} = −1 :: 직선 AC // Line AC
> y = −(x − 5) + 3 :: D를 지나고 AC에 평행한 직선 // Through D, parallel to AC
> E(8, 0) :: y = 0일 때 x = 8 // y = 0 gives x = 8
> △ABE = {1|2} × 8 × 4 = 16
^ △ABC = 10, △ACD = 6이므로 사각형의 넓이도 16이에요. // △ABC = 10 and △ACD = 6, so the quadrilateral is also 16.
? AD ∥ BC인 사다리꼴 ABCD의 두 대각선이 O에서 만납니다. △ABO = 7 cm²이면 △DCO는? // In trapezoid ABCD with AD ∥ BC the diagonals meet at O. If △ABO = 7 cm², find △DCO.
> △ABC = △DBC :: 밑변 BC가 같고 높이가 같다 // Same base BC, same height
> △DCO = △ABO = 7 (cm²) :: 함께 있는 △OBC를 뺀다 // Take away the shared △OBC
? 두 밭의 경계가 한 번 꺾여 있어요. 두 밭의 넓이를 바꾸지 않고 경계를 곧게 펴는 방법은? // The border between two fields bends once. How can you straighten it without changing either area?
> 꺾인 점을 지나고 경계의 양 끝을 이은 선에 평행한 직선을 긋는다 || Through the bend draw a line parallel to the segment joining the ends of the border
> 그 직선이 땅의 변과 만나는 점으로 경계를 옮긴다 || Move the border to where that line meets the side :: 밑변과 높이가 같아 넓이가 그대로 // Same base and height, so the area stays
! D에서 BC에 수선을 내린다 :: 넓이를 지키는 것은 수직선이 아니라 대각선에 평행한 직선이다 // Drop a perpendicular from D to BC :: What keeps the area is a line parallel to the diagonal, not a perpendicular
* 밑변에 평행하게 움직이는 꼭짓점은 넓이를 바꾸지 않는다. // Slide a vertex parallel to the base and the area does not change.
---
: 찌그러진 사각형 밭을 삼각형으로 고쳐 달래요. 단, 넓이는 한 뼘도 달라지면 안 된대요. // Someone wants a crooked four-sided field turned into a triangle, without changing the area one bit.
? 삼각형의 넓이는 언제 그대로일까요? // When does a triangle keep its area?
: 밑변과 높이가 그대로일 때예요. 꼭짓점이 밑변과 나란히 미끄러지면 높이가 안 변하죠. // When its base and height stay the same. Slide the top parallel to the base and the height never changes.
: 그래서 대각선 에이시를 밑변으로 봐요. 점 디를 이 선과 나란히 미끄러뜨릴 거예요. // So take diagonal A C as the base, and slide point D parallel to it.
$ y = −(x − 5) + 3 :: 디를 지나고 에이시와 평행한 직선이에요. // This is the line through D parallel to A C.
$ E(8, 0) :: 미끄러지다가 땅 위의 선에 닿는 곳이 이예요. 모서리 시가 펴져서 사라졌어요! // It slides until it hits the ground line at E. The corner at C is straightened away!
$ {1|2} × 8 × 4 = 16 :: 새 삼각형의 넓이는 십육. 원래 사각형도 십육이에요. // The new triangle has area sixteen, and so did the old field.
: 꼭짓점이 네 개에서 세 개로 줄었는데 넓이는 그대로. 오각형도 같은 방법으로 삼각형까지 줄일 수 있어요. // Four corners became three with the same area. The same trick can shrink a pentagon to a triangle.
# 어디에 서도 변하지 않는 거리의 합 // A sum of distances that never changes
@ gr; -0.6,12.6,-0.9,9; =; !; s0,0,12,0,6,8,0,0; d4,0,1.44,1.92; d4,0,8.88,4.16; n6,8.5,A; n-0.4,-0.4,B; n12.4,-0.4,C; n4,-0.5,P; n2,5,10; n10,5,10; n9,-0.5,12 :: P가 밑변 어디에 있어도 두 수선의 길이의 합은 같다 // Wherever P is on the base, the two perpendiculars add to the same length
k 1,2
~ AB = AC = 10 cm, BC = 12 cm인 이등변삼각형 모양으로 지도에 그려진 광장이 있어요. 밑변 BC 위를 걸으며 양쪽 길까지의 거리를 재요. // A plaza is an isosceles triangle with AB = AC = 10 cm and BC = 12 cm on the map. You walk along BC and measure the distances to the other two sides.
? BC 위의 점 P에서 AB, AC에 내린 수선의 길이의 합을 구하고, P의 위치와 상관없음을 보이세요. // P is a point on BC. Find the sum of the perpendicular distances from P to AB and AC, and show it does not depend on where P is.
- 삼각형 ABC를 AP로 둘로 나눈다 // Split triangle ABC with segment AP
- 넓이를 두 가지로 쓴다 // Write the area in two ways
> {1|2} × 12 × 8 = 48 :: 꼭대기에서 내린 높이는 8 (6, 8, 10) // The height from A is 8 (6, 8, 10)
> {1|2} × 10 × d₁ + {1|2} × 10 × d₂ = 48 :: △ABP + △ACP, 두 밑변이 모두 10 // △ABP + △ACP, both with base 10
> 5(d₁ + d₂) = 48 → d₁ + d₂ = 9.6 :: P가 어디인지 쓰지 않았다 // We never used the position of P
^ P가 B에 오면 한 거리는 0이고, 다른 거리는 B에서 AC까지의 높이 9.6이에요. // When P reaches B one distance is 0 and the other is the height from B to AC, 9.6.
? 높이가 9 cm인 정삼각형 안의 한 점에서 세 변까지의 거리의 합은? // A point lies inside an equilateral triangle of height 9 cm. Find the sum of its distances to the three sides.
> {1|2}a(d₁ + d₂ + d₃) = {1|2}a × 9 :: 세 삼각형으로 나눈다 // Split into three triangles
> 9 (cm)
? 한 변이 a인 정사각형 안의 점에서 네 변까지의 거리의 합은? // What is the sum of the distances from a point inside a square of side a to its four sides?
> a + a = 2a :: 마주 보는 두 변까지의 거리의 합은 늘 a // Distances to opposite sides always add to a
! P가 가운데일 때만 재어 보고 끝낸다 :: 한 곳에서 맞는다고 모든 곳에서 맞는 것은 아니다 // Measure only at the middle and stop :: One case does not prove every case
* 넓이를 두 가지로 쓰면 높이의 합이 보인다. // Write the area in two ways and the sum of heights appears.
---
: 삼각형 광장의 한쪽 변을 따라 걸으면서 나머지 두 길까지의 거리를 잽니다. // You walk along one side of a triangular plaza, measuring how far the other two sides are.
? 한쪽에 가까워지면 다른 쪽은 멀어지겠죠. 그럼 합은 어떻게 될까요? // As you near one, the other gets further. So what happens to the sum?
: 신기하게도 한 치도 변하지 않아요. 까닭은 넓이에 있어요. // Amazingly it never changes at all. The reason lies in the area.
$ {1|2} × 12 × 8 = 48 :: 전체 넓이는 사십팔이에요. // The whole area is forty-eight.
: 내가 서 있는 곳과 꼭대기를 이으면 삼각형이 두 개로 나뉘어요. 밑변은 둘 다 십이고, 높이가 바로 그 두 거리예요. // Join your spot to the top and you get two triangles. Both have base ten, and their heights are exactly your two distances.
$ 5 × (d₁ + d₂) = 48 :: 두 넓이를 더하면 다시 전체 넓이. 그러니 거리의 합이 저절로 정해져요. // Add the two areas and you get the whole again, so the sum is fixed.
$ d₁ + d₂ = 9.6 :: 구 점 육. 어디에 서 있었는지는 한 번도 쓰지 않았죠? // Nine point six. Notice we never used where you were standing.
: 두 변의 길이가 같아서 묶을 수 있었어요. 이등변이라는 조건이 꼭 필요했던 거예요. // It worked because the two sides were equal and could be taken out together. That is where isosceles was needed.
`;

  W.g2u7 = `
# 선분 하나를 더 그으면 비가 보인다 // Add one line and the ratios appear
@ gr; -0.6,9.6,-1,6.8; =; !; s0,0,9,0,3,6,0,0; s3,6,3,0; s0,0,6,3; d3,0,7,2; n3,6.4,A; n-0.3,-0.4,B; n9.3,-0.4,C; n3,-0.6,D; n6.4,3.3,E; n7.4,2.3,F; n2.5,2.1,P :: D를 지나고 BE에 평행한 DF를 긋는다 // Draw DF through D parallel to BE
k 4,1
~ 삼각형 안에서 두 선분이 엇갈려 만나요. 어떤 비로 잘리는지 묻는데, 닮은 삼각형이 바로 보이지 않아요. // Two segments cross inside a triangle. We want to know how they cut each other, but no similar triangles are in sight.
? 삼각형 ABC에서 BD : DC = 1 : 2이고 E는 AC의 중점입니다. AD와 BE의 교점을 P라 할 때 AP : PD를 구하세요. // In triangle ABC, BD : DC = 1 : 2 and E is the midpoint of AC. AD and BE meet at P. Find AP : PD.
- D를 지나고 BE에 평행한 선을 그어 AC와 만나는 점을 F라 한다 // Through D draw a line parallel to BE, meeting AC at F
- 삼각형 CBE에서 CF : FE를 구한다 // In triangle CBE find CF : FE
- 삼각형 ADF에서 AP : PD를 구한다 // In triangle ADF find AP : PD
> CF : FE = CD : DB = 2 : 1 :: DF ∥ BE
> CE = 3 → FE = 1, AE = 3 :: CE를 3으로 놓는다. E는 중점이므로 AE = CE // Let CE be 3. E is the midpoint, so AE = CE
> AP : PD = AE : EF = 3 : 1 :: PE ∥ DF
^ 좌표로 A(3, 6), D(3, 0), P(3, 1.5)이고 4.5 : 1.5 = 3 : 1이에요. // With coordinates A(3, 6), D(3, 0) and P(3, 1.5): 4.5 : 1.5 = 3 : 1.
? 같은 그림에서 BP : PE는? // In the same picture, find BP : PE.
> DF = {2|3}BE,  PE = {3|4}DF = {1|2}BE :: 두 닮음을 이어 쓴다 // Use both similarities in turn
> BP : PE = 1 : 1
? 삼각형 ABC의 넓이가 48일 때 삼각형 ABP의 넓이는? // If triangle ABC has area 48, find the area of triangle ABP.
> △ABD = 48 × {1|3} = 16 :: BD : BC = 1 : 3
> △ABP = 16 × {3|4} = 12 :: AP : AD = 3 : 4
! BD : DC = 1 : 2이니 AP : PD도 2 : 1 :: 무게중심일 때만 2 : 1이다. D는 중점이 아니다 // BD : DC = 1 : 2, so AP : PD is 2 : 1 :: That holds only at the centroid. D is not a midpoint
* 비를 알고 싶은데 닮음이 없으면 평행선을 하나 만든다. // Need a ratio but see no similar triangles? Draw a parallel line.
---
: 삼각형 안에서 두 선분이 엇갈려 있어요. 어느 쪽이 얼마나 긴지 알고 싶은데, 막상 쓸 만한 닮음이 없어요. // Two segments cross inside a triangle. We want the ratio, but there is no handy similarity.
? 없으면 어떻게 할까요? // If there is none, what do we do?
: 만들면 돼요. 디에서 비이와 나란한 선을 하나 그어 볼게요. // We make one. From D, draw a line parallel to B E.
$ CF : FE = 2 : 1 :: 오른쪽 삼각형에서 평행선이 변을 이 대 일로 나눠요. // In the triangle on the right, the parallel cuts the side two to one.
$ AE : EF = 3 : 1 :: 이가 중점이니까 에이이는 세 칸, 이에프는 한 칸이에요. // E is a midpoint, so A E is three steps and E F is one.
$ AP : PD = 3 : 1 :: 왼쪽 큰 삼각형에서 다시 평행선을 쓰면 삼 대 일. 답이 나왔어요. // Use the parallel again in the big triangle and it is three to one.
: 새로 그은 선 하나가 두 삼각형을 이어 주는 다리가 된 거예요. // The one new line became a bridge between two triangles.
: 평행선은 비를 이쪽에서 저쪽으로 실어 나르는 트럭이라고 생각하세요. // Think of a parallel line as a truck that carries ratios from one place to another.
# 사다리꼴을 네 조각으로 나누면 // Four pieces of a trapezoid
@ gr; -0.5,9.5,-0.9,5.8; =; !; s0,0,9,0,7.5,5,1.5,5,0,0; s0,0,7.5,5; s9,0,1.5,5; n4.5,4,4; n2.6,2.6,6; n6.4,2.6,6; n4.5,1.2,9; n1.5,5.4,A; n-0.3,-0.4,B; n9.3,-0.4,C; n7.5,5.4,D; n4.5,2.45,O :: 윗변 : 아랫변 = 2 : 3일 때 네 조각의 넓이의 비 // Areas when the parallel sides are 2 : 3
k 6,2,4
~ 사다리꼴 모양의 색종이를 두 대각선을 따라 잘랐더니 네 조각이 났어요. 그중 가장 작은 조각의 넓이만 재었어요. // A paper trapezoid is cut along both diagonals into four pieces. Only the smallest piece was measured.
? AD ∥ BC이고 AD : BC = 2 : 3인 사다리꼴에서 △AOD = 8 cm²일 때 사다리꼴의 넓이를 구하세요. // In a trapezoid with AD ∥ BC and AD : BC = 2 : 3, △AOD = 8 cm². Find the area of the trapezoid.
- 위아래 삼각형은 닮음이다. 넓이의 비는 닮음비의 제곱이다 // The top and bottom triangles are similar, so their areas are in the squared ratio
- 옆 삼각형은 높이가 같은 이웃과 비교한다 // Compare a side triangle with a neighbour of equal height
> △AOD : △COB = 2^2 : 3^2 = 4 : 9 → △COB = 18 :: 닮음비 2 : 3 // Scale ratio 2 : 3
> △AOD : △ABO = OD : OB = 2 : 3 → △ABO = 12 :: A에서 본 높이가 같다 // The same height from A
> △DCO = 12 :: 같은 까닭 // For the same reason
> 8 + 12 + 12 + 18 = 50 (cm²)
^ 비로 쓰면 4 : 6 : 6 : 9이고 모두 더하면 25 = (2 + 3)^2. 8 × {25|4} = 50이에요. // In ratio 4 : 6 : 6 : 9 with total 25 = (2 + 3)^2, and 8 × {25|4} = 50.
? AD : BC = 1 : 4이고 사다리꼴의 넓이가 100 cm²일 때 △ABO는? // If AD : BC = 1 : 4 and the trapezoid has area 100 cm², find △ABO.
> 1 : 4 : 4 : 16 → 25 :: 합은 (1 + 4)^2 // The total is (1 + 4)^2
> 100 × {4|25} = 16 (cm²)
? 위 조각의 넓이가 9 cm², 아래 조각의 넓이가 25 cm²이면 사다리꼴의 넓이는? // The top piece is 9 cm² and the bottom piece is 25 cm². Find the area of the trapezoid.
> 9 : 25 = 3^2 : 5^2 → 3 : 5 :: 닮음비를 거꾸로 // Work back to the scale ratio
> 옆 조각은 15씩 || each side piece is 15 :: 3 × 5
> 9 + 15 + 15 + 25 = 64 (cm²)
! 옆 조각도 닮음이니 4 : 9 :: 옆 조각은 위 조각과 닮지 않았다. 높이가 같아서 밑변의 비를 쓴다 // The side pieces are similar too, so 4 : 9 :: They are not similar to the top piece. They share a height, so use the base ratio
* 닮으면 제곱의 비, 높이가 같으면 밑변의 비. // Similar: square the ratio. Same height: ratio of bases.
---
: 사다리꼴 색종이에 대각선 두 개를 긋고 가위로 잘랐어요. 네 조각이 나왔죠. // Draw both diagonals on a paper trapezoid and cut. You get four pieces.
$ 8 :: 가장 작은 위쪽 조각만 재었더니 팔 제곱센티미터였어요. // Only the small top piece was measured: eight square centimetres.
? 이것만으로 나머지 셋을 알 수 있을까요? // Can we find the other three from that alone?
$ 4 : 9 :: 위와 아래는 닮은 삼각형이에요. 길이가 이 대 삼이니 넓이는 사 대 구. 아래는 십팔. // The top and bottom are similar. Lengths are two to three, so areas are four to nine. The bottom is eighteen.
: 옆 조각은 어떨까요? 닮음은 아니에요. 그런데 위 조각과 어깨를 맞대고 있죠. // What about the sides? Not similar. But each one stands shoulder to shoulder with the top piece.
$ 2 : 3 :: 꼭짓점 에이에서 보면 두 삼각형의 높이가 같아요. 그럼 넓이는 밑변의 비, 이 대 삼. 그래서 십이. // Seen from corner A they have the same height, so areas follow the bases, two to three. That makes twelve.
$ 8 + 12 + 12 + 18 = 50 :: 모두 더해 오십. 조각 하나로 전체를 알아냈어요. // Add them: fifty. One piece told us everything.
: 사, 육, 육, 구를 더하면 이십오. 이 더하기 삼을 제곱한 것과 같아요. 다음엔 이걸로 한 번에 풀어 보세요. // Four, six, six and nine make twenty-five, which is two plus three, squared. Next time use that shortcut.
`;

  W.g2u8 = `
# 직각삼각형을 만드는 기계 // A machine that makes right triangles
@ tb; m·n,2·1,3·2,4·1,5·2/m^2 − n^2,3,5,15,21/2mn,4,12,8,20/m^2 + n^2,5,13,17,29 :: 두 수를 넣으면 직각삼각형의 세 변이 나온다 // Put in two numbers and out come the sides of a right triangle
k 2,1
~ 3, 4, 5와 5, 12, 13은 외우고 있죠? 이런 세 자연수는 얼마든지 만들 수 있어요. 고대 그리스 사람들이 이미 비법을 알고 있었어요. // You know 3, 4, 5 and 5, 12, 13. There are endlessly many such triples, and the ancient Greeks already knew a recipe.
? m > n인 두 자연수로 만든 m^2 − n^2, 2mn, m^2 + n^2은 언제나 직각삼각형의 세 변이 됨을 보이고, m = 5, n = 2일 때의 세 수를 구하세요. // Show that m^2 − n^2, 2mn and m^2 + n^2 (with m > n) always form a right triangle. Then find the triple for m = 5, n = 2.
- 가장 긴 변은 m^2 + n^2이다 // The longest side is m^2 + n^2
- 작은 두 수의 제곱을 더해 가장 큰 수의 제곱과 비교한다 // Add the squares of the smaller two and compare with the square of the largest
> (m^2 − n^2)^2 = m^4 − 2m^2 n^2 + n^4 :: 전개한다 // Expand
> (2mn)^2 = 4m^2 n^2
> m^4 + 2m^2 n^2 + n^4 = (m^2 + n^2)^2 :: 더하면 딱 맞는다 // The sum matches exactly
> 25 − 4 = 21, 2 × 5 × 2 = 20, 25 + 4 = 29 :: m = 5, n = 2
^ 21^2 + 20^2 = 441 + 400 = 841 = 29^2. // 21^2 + 20^2 = 441 + 400 = 841 = 29^2.
? 기계로 8, 15, 17을 만들려면 m과 n은? // Which m and n give 8, 15, 17?
> m^2 + n^2 = 17,  2mn = 8 :: 가장 긴 변과 짝수인 변 // The longest side and the even side
> m = 4, n = 1 :: 16 − 1 = 15
? 빗변과 다른 한 변의 차가 1인 세 수를 만들려면? 짧은 변이 11일 때를 구하세요. // How do you get triples in which the hypotenuse is 1 more than another side? Find the one with shortest side 11.
> c^2 − b^2 = (c − b)(c + b) = c + b = 121 :: c − b = 1이므로 // Because c − b = 1
> b = 60, c = 61 :: (11, 60, 61)
! 어떤 m, n이든 새로운 모양이 나온다 :: m = 3, n = 1이면 8, 6, 10으로 3, 4, 5의 2배일 뿐이다 // Every m and n gives a new shape :: m = 3, n = 1 gives 8, 6, 10, just twice 3, 4, 5
* m^2 − n^2, 2mn, m^2 + n^2: 자연수 직각삼각형의 설계도. // m^2 − n^2, 2mn, m^2 + n^2: the blueprint for whole-number right triangles.
---
: 삼, 사, 오. 오, 십이, 십삼. 이런 멋진 세 수를 누가 하나하나 찾아냈을까요? // Three, four, five. Five, twelve, thirteen. Did someone hunt these down one by one?
: 아니에요. 수를 넣으면 직각삼각형이 튀어나오는 기계가 있어요. // No. There is a machine: put numbers in and a right triangle pops out.
$ m^2 − n^2,   2mn,   m^2 + n^2 :: 자연수 두 개 엠과 엔을 넣으면 이 세 수가 나와요. // Feed in two whole numbers, m and n, and these three come out.
? 정말 언제나 직각삼각형일까요? // Is it really always a right triangle?
$ (m^2 − n^2)^2 + (2mn)^2 = (m^2 + n^2)^2 :: 전개해 보면 가운데 항이 마이너스 이에서 사를 더해 플러스 이가 돼요. 딱 완전제곱이죠. // Expand it. The middle term goes from minus two, plus four, to plus two. A perfect square.
$ 21, 20, 29 :: 오와 이를 넣어 볼게요. 이십일, 이십, 이십구. 교과서에서 못 보던 수죠? // Try five and two: twenty-one, twenty, twenty-nine. Not one you see every day.
$ 441 + 400 = 841 :: 확인해 봐도 정확해요. // Check it, and it is exact.
: 문자로 한 번 증명하면 세상의 모든 자연수에 대해 한꺼번에 확인한 셈이에요. // Prove it once with letters and you have checked every whole number in the world at the same time.
# 달 모양의 넓이가 딱 떨어진다고? // Moons with a perfectly neat area
@ gr; -6.6,6.6,-5.4,6.8; =; !; O0,0,5,5; O-3.2,2.4,3,3; O1.8,2.4,4,4; s-5,0,5,0,-1.4,4.8,-5,0; n-2.3,1.7,6; n1,1.7,8 :: 세 변을 지름으로 하는 원. 큰 원의 위쪽 반이 직각을 지난다 // Circles on the three sides. The upper half of the large one passes through the right angle
k 3,1
~ 원의 넓이에는 늘 π가 따라다녀요. 그런데 고대 그리스의 히포크라테스는 π 없이 넓이가 딱 떨어지는 달 모양을 찾아냈어요. // Circle areas always drag π along. Yet Hippocrates of ancient Greece found moon shapes whose areas have no π at all.
? 직각을 낀 두 변이 6 cm, 8 cm인 직각삼각형의 세 변을 지름으로 반원을 모두 위쪽(직각 쪽)으로 그립니다. 작은 두 반원에서 큰 반원 밖으로 나온 달 모양 두 개의 넓이의 합은? // A right triangle has legs 6 cm and 8 cm. Semicircles are drawn on its sides: outward on the legs, and on the hypotenuse through the right angle. Find the total area of the two moons outside the large semicircle.
- 달 = (작은 반원 둘 + 삼각형) − 큰 반원 // Moons = (two small semicircles + triangle) − large semicircle
- 반원 사이의 관계는 피타고라스 정리에서 나온다 // The Pythagorean theorem links the semicircles
> 6^2 + 8^2 = 10^2 → 10 :: 빗변 // The hypotenuse
> {1|2}π × 3^2 + {1|2}π × 4^2 = {25|2}π :: 작은 두 반원 // The two small semicircles
> {1|2}π × 5^2 = {25|2}π :: 큰 반원. 똑같다 // The large semicircle: the same
> {25|2}π + 24 − {25|2}π = 24 (cm²) :: 삼각형의 넓이만 남는다 // Only the triangle's area is left
^ 그래서 달 두 개의 넓이의 합은 언제나 삼각형의 넓이와 같아요. // So the two moons together always equal the triangle.
? 직각을 낀 두 변이 5 cm, 12 cm이면 두 달의 넓이의 합은? // If the legs are 5 cm and 12 cm, what is the total area of the moons?
> {1|2} × 5 × 12 = 30 (cm²)
? 세 변에 반원 대신 정삼각형을 그려도 작은 둘의 합이 큰 하나와 같을까요? // If equilateral triangles are drawn on the sides instead, do the two smaller still add up to the largest?
> k × a^2 + k × b^2 = k × c^2 :: 닮은 도형의 넓이는 변의 제곱에 비례한다 // Areas of similar shapes are proportional to the square of the side
> 언제나 같다 || Yes, always :: 어떤 모양이든 닮기만 하면 된다 // Any shape works, as long as the three are similar
! 달의 넓이 = 작은 반원 − 큰 반원 :: 큰 반원 안에는 삼각형도 있다. 삼각형을 더해 주어야 한다 // Moon = small semicircle − large semicircle :: The large semicircle also contains the triangle, so add it back
* 이름 없는 모양은 아는 모양의 덧셈과 뺄셈으로 쓴다. // Write a strange shape as sums and differences of familiar ones.
---
: 밤하늘의 초승달 모양을 종이에 그렸어요. 이 넓이를 잴 수 있을까요? // We draw a crescent moon on paper. Can we measure its area?
? 곡선으로만 둘러싸였으니 파이가 꼭 들어가겠죠? // It has only curved edges, so surely the answer has pi in it?
: 이천사백 년 전 히포크라테스도 그렇게 생각했다가 깜짝 놀랐어요. // Hippocrates thought so too, twenty-four hundred years ago, and got a surprise.
$ {9|2}π + 8π = {25|2}π :: 작은 두 반원을 더하면 이분의 이십오 파이. // Add the two small semicircles: twenty-five halves pi.
$ {1|2}π × 25 = {25|2}π :: 큰 반원도 똑같이 이분의 이십오 파이예요. 피타고라스 정리 덕분이죠. // The large one is twenty-five halves pi as well, thanks to Pythagoras.
: 작은 반원 둘과 삼각형을 붙인 모양에서 큰 반원을 걷어 내면 달 두 개만 남아요. // Take the small semicircles with the triangle, lift away the large semicircle, and only the two moons are left.
$ {25|2}π + 24 − {25|2}π = 24 :: 파이가 서로 지워지고 이십사만 남았어요! // The pi terms cancel, and just twenty-four remains!
: 둥근 달의 넓이가 반듯한 삼각형과 똑같다니. 수학에는 가끔 이런 마술 같은 순간이 있어요. // A curved moon with exactly the area of a straight triangle. Mathematics has moments that feel like magic.
`;

  W.g2u9 = `
# 문을 바꿀까, 그대로 둘까? // Switch doors or stay?
@ bar; 1:1/3; 2:2/3 :: 처음에 틀릴 확률 {2|3} 이 바꿀 때 이길 확률이 된다 // The {2|3} chance of being wrong at first becomes the chance of winning by switching
k 4,5
~ 문 세 개 가운데 하나 뒤에 자전거가 있어요. 하나를 고르면, 답을 아는 사회자가 남은 두 문에서 꽝인 문을 하나 열어 보이고 "바꾸시겠어요?" 하고 물어요. // A bike is behind one of three doors. You pick one. The host, who knows the answer, opens an empty door among the other two and asks, "Do you want to switch?"
? 바꾸는 것과 그대로 두는 것 가운데 어느 쪽이 유리할까요? 각각의 확률을 구하세요. // Is it better to switch or to stay? Find each probability.
- 처음에 고른 문이 맞았을 때와 틀렸을 때로 나눈다 // Split into: the first pick was right, or wrong
- 각 경우에 바꾸면 어떻게 되는지 본다 // See what switching does in each case
> {1|3} :: 처음에 맞을 확률. 그대로 두면 이긴다 // First pick right: staying wins
> {2|3} :: 처음에 틀릴 확률. 사회자가 나머지 꽝을 열어 주므로 바꾸면 반드시 이긴다 // First pick wrong: the host removes the other empty door, so switching must win
> 바꾸기 {2|3}, 그대로 {1|3} || switch {2|3}, stay {1|3}
^ 문이 100개라면 처음에 맞을 확률은 {1|100}. 사회자가 98개를 열어 준 뒤 바꾸지 않을 까닭이 없겠죠. // With 100 doors your first pick is right with chance {1|100}. After the host opens 98 empty ones, you would surely switch.
? 문이 4개이고 사회자가 꽝인 문 2개를 열어 줄 때 바꾸면 이길 확률은? // With 4 doors, the host opens 2 empty ones. What is the chance of winning by switching?
> 1 − {1|4} = {3|4} :: 처음에 틀리기만 하면 된다 // You only need to be wrong at first
? 문이 4개이고 사회자가 꽝인 문 1개만 열어 줄 때, 남은 두 문 중 하나로 바꾸면? // With 4 doors, the host opens only 1 empty door and you switch to one of the two others. What is the chance?
> {3|4} × {1|2} = {3|8} :: 처음에 틀리고, 남은 둘 중 맞는 것을 고른다 // Wrong at first, then right between two
> {3|8} > {1|4} :: 그래도 바꾸는 편이 낫다 // Switching is still better
! 문이 두 개 남았으니 반반이다 :: 사회자가 답을 알고 꽝만 열었으므로 두 문의 확률은 다르다 // Two doors are left, so it is fifty-fifty :: The host knew the answer and opened only an empty door, so the two are not equally likely
* 문의 개수가 아니라 처음부터의 경우를 센다. // Count the cases from the start, not the doors that are left.
---
: 세 개의 문, 그 뒤에 자전거 한 대. 문을 하나 골랐더니 사회자가 다른 문을 열어 꽝을 보여 줘요. // Three doors, one bike. You choose a door, and the host opens another to show it is empty.
? 바꿀 기회를 준대요. 바꾸시겠어요? // You are offered a switch. Will you take it?
: 남은 문이 둘이니 반반이라고 생각하기 쉬워요. 박사님들도 많이 틀렸던 문제예요. // Two doors left, so fifty-fifty? It is easy to think so. Many professors got this wrong too.
$ {1|3} :: 처음 고른 문이 맞았을 확률은 삼분의 일. 이때는 바꾸면 져요. // Your first pick was right one time in three. In that case switching loses.
$ {2|3} :: 틀렸을 확률은 삼분의 이. 이때가 중요해요. // It was wrong two times in three. This is the important case.
: 틀렸다면 나머지 두 문에 자전거와 꽝이 하나씩 있어요. 사회자는 꽝을 열 수밖에 없으니, 남은 문이 바로 자전거예요! // If you were wrong, the other two hide the bike and an empty door. The host has to open the empty one, so the one left is the bike!
: 그래서 바꾸면 삼분의 이로 이겨요. 두 배나 유리하죠. // So switching wins two times in three, twice as often.
: 믿기지 않으면 카드 세 장으로 서른 번쯤 해 보세요. 확률은 직접 해 보면 더 잘 믿어져요. // Not convinced? Try it thirty times with three cards. Probability is easier to believe when you see it.
# 제비는 먼저 뽑는 게 유리할까? // Is it better to draw first?
@ tr; {2|5}; {3|5}; {1|4}; {3|4}; {2|4}; {2|4} :: 위쪽 가지가 당첨. 둘째 사람의 당첨은 두 갈래를 더한다 // Upper branches win. Add two paths for the second person
k 5,4
~ 제비 5개 가운데 당첨이 2개 있어요. 차례로 하나씩 뽑고 다시 넣지 않아요. 모두 먼저 뽑겠다고 다투고 있어요. // There are 5 lots, 2 of them winners. People draw one each and do not put them back. Everyone is fighting to go first.
? 첫째 사람과 둘째 사람이 당첨될 확률을 비교하세요. // Compare the chances of the first and second person.
- 둘째 사람은 첫째 사람의 결과에 따라 두 갈래로 나뉜다 // The second person's chance splits by what the first drew
- 갈래마다 곱하고, 갈래끼리 더한다 // Multiply along a branch, add between branches
> {2|5} :: 첫째 사람 // First person
> {2|5} × {1|4} = {1|10} :: 첫째 당첨, 둘째 당첨 // First wins and second wins
> {3|5} × {2|4} = {3|10} :: 첫째 꽝, 둘째 당첨 // First loses and second wins
> {1|10} + {3|10} = {2|5} :: 똑같다 // Exactly the same
^ 제비 5개를 한 줄로 늘어놓으면 당첨이 몇 번째 자리에 있을지는 모두 똑같아요. // Lay the 5 lots in a row: a winner is equally likely to be in any place.
? 셋째 사람이 당첨될 확률은? // What is the chance that the third person wins?
> {2|5} :: 몇 번째든 같다. 늘어놓기를 생각하면 계산이 필요 없다 // The same for any place. Think of the row and no sums are needed
? 첫째 사람이 꽝을 뽑은 것을 본 뒤, 둘째 사람이 당첨될 확률은? // After seeing the first person lose, what is the second person's chance?
> {2|4} = {1|2} :: 정보가 생기면 확률이 바뀐다 // New information changes the probability
! 둘째는 {1|4} 아니면 {2|4} 이니 먼저가 유리하다 :: 두 갈래를 모두 더해야 한다. 더하면 {2|5} 로 같다 // The second gets {1|4} or {2|4}, so going first matters :: Add both branches. The total is {2|5}, the same
* 뽑는 순서는 공평하다. 결과를 보기 전까지는. // The order of drawing is fair, as long as nobody has seen a result.
---
: 급식실에서 제비뽑기를 해요. 다섯 개 가운데 두 개가 아이스크림 당첨! 다들 먼저 뽑겠대요. // There is a draw in the cafeteria. Two of the five lots win an ice cream, and everyone wants to go first.
? 정말 먼저 뽑는 사람이 유리할까요? // Does going first really help?
$ {2|5} :: 첫 사람은 간단해요. 오분의 이. // The first person is easy: two fifths.
: 둘째 사람은 앞사람이 무엇을 뽑았는지에 따라 달라져요. 그래서 나뭇가지처럼 두 갈래로 나눠요. // The second depends on what the first drew, so we split into two branches like a tree.
$ {2|5} × {1|4} = {1|10} :: 앞사람이 당첨을 가져갔다면 남은 당첨은 하나뿐. // If the first took a winner, only one is left.
$ {3|5} × {2|4} = {3|10} :: 앞사람이 꽝이면 넷 중 둘이 당첨이고요. // If the first drew a blank, two of the four are winners.
$ {1|10} + {3|10} = {2|5} :: 더하면 오분의 이. 첫 사람과 똑같네요! // Add them: two fifths. The same as the first!
: 먼저든 나중이든 공평해요. 줄 서서 다툴 필요가 없다는 걸 수학이 알려 줬어요. // First or last, it is fair. Mathematics just ended the argument in the line.
`;
})(typeof window !== 'undefined' ? window : globalThis);
