/* 중2 핵심 정리 페이지 (4~5단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.g2u4 = `
# 미지수가 2개인 일차방정식
~ 저금통에 100원짜리와 500원짜리만 들어 있고 모두 1700원이에요. 동전은 각각 몇 개일까요? 답이 하나가 아니에요! // A piggy bank holds only 100-won and 500-won coins, 1700 won in all. How many of each? There is more than one answer!
~ 모르는 것이 두 개면 문자도 두 개! 그런데 단서가 하나뿐이면 답은 여러 개가 될 수 있어요. // Two unknowns need two letters. But with a single clue there can be many answers.
= 해는 짝으로 // Solutions come in pairs
+ x + y = 5 를 참이 되게 하는 x, y의 값을 순서쌍 (x, y)로 써요. (1, 4)와 (4, 1)은 서로 다른 해예요. // A solution of x + y = 5 is written as an ordered pair (x, y). (1, 4) and (4, 1) are different solutions.
@ tb; x,1,2,3,4/y,4,3,2,1 :: x + y = 5 의 자연수 해는 4쌍 // x + y = 5 has 4 natural-number solutions
+ 자연수라는 조건이 없으면 (0, 5), (−1, 6), (2.5, 2.5)도 모두 해예요. 끝없이 많은 해를 점으로 찍으면 직선이 돼요. // Without the natural-number condition, (0, 5), (−1, 6) and (2.5, 2.5) work too. Plot the endless solutions and they form a line.
@ gr; -1,6.5,-1,6.5; P-1,5; p1,4,(1,4); p2,3; p3,2; p4,1,(4,1) :: x + y = 5 의 해를 모두 모은 직선 // All solutions of x + y = 5 form this line
= 자연수 해 찾는 요령 // Finding natural-number solutions
- 계수가 큰 문자부터 1, 2, 3, … 을 넣어요. 확인할 것이 적어져요. // Put 1, 2, 3, … into the letter with the larger coefficient. There is less to try.
- 다른 문자의 값을 구해요. // Work out the other letter.
- 0이나 음수, 분수가 나오면 버리거나 멈춰요. // Drop zeros, negatives and fractions.
= 연립방정식: 단서가 두 개 // A system: two clues
+ 동전 문제에 "동전은 모두 9개"라는 단서가 더해지면 답이 하나로 정해져요. 두 식을 함께 묶은 것이 연립방정식이고, 두 식을 모두 참이 되게 하는 짝이 그 해예요. // Add the clue “there are 9 coins in all” and only one answer is left. Two equations taken together are a system, and its solution makes both true.
% x (500원) ; y (100원) ; 금액 ; 개수 / 1 ; 12 ; 1700 ; 13 / 2 ; 7 ; 1700 ; 9 / 3 ; 2 ; 1700 ; 5 // x (500) ; y (100) ; amount ; coins / 1 ; 12 ; 1700 ; 13 / 2 ; 7 ; 1700 ; 9 / 3 ; 2 ; 1700 ; 5
? x + 2y = 8 의 자연수 해를 모두 구하세요. // Find all natural-number solutions of x + 2y = 8.
> x = 8 - 2y :: 계수가 큰 y에 차례로 넣는다 // Try values of y, which has the larger coefficient
> y = 1 → x = 6,  y = 2 → x = 4,  y = 3 → x = 2
> y = 4 → x = 0 :: 0은 자연수가 아니므로 멈춘다 // 0 is not a natural number, so stop
> (6, 1), (4, 2), (2, 3)
? (3, a)가 2x − y = 1 의 해일 때 a를 구하세요. // (3, a) is a solution of 2x − y = 1. Find a.
> 2 × 3 - a = 1 :: x 자리에 3, y 자리에 a를 넣는다 // Put 3 for x and a for y
> 6 - a = 1
> a = 5
^ 2 × 3 − 5 = 1. 맞아요! // 2 × 3 − 5 = 1. Correct!
? 100원과 500원 동전으로 1700원을 만드는 방법은 몇 가지일까요? (두 동전 모두 1개 이상) // In how many ways can 100-won and 500-won coins make 1700 won, using at least one of each?
> 100x + 500y = 1700 :: 100원 x개, 500원 y개 // x coins of 100 and y of 500
> x + 5y = 17 :: 양쪽을 100으로 나눈다 // Divide by 100
> y = 1 → x = 12,  y = 2 → x = 7,  y = 3 → x = 2
> y = 4 → x = -3 :: 음수이므로 멈춘다 // Negative, so stop
> 3가지 || 3 ways
? 연립방정식 ax + y = 7, x − by = −4 의 해가 (2, 3)일 때 a와 b를 구하세요. // The system ax + y = 7, x − by = −4 has the solution (2, 3). Find a and b.
> 2a + 3 = 7 :: 해는 첫째 식도 참이 되게 한다 // The solution makes the first equation true
> a = 2
> 2 - 3b = -4 :: 둘째 식에도 넣는다 // And the second one
> -3b = -6 → b = 2
! x + y = 5 의 해는 5개이다 :: 자연수 해는 4쌍, 조건이 없으면 끝없이 많다 // x + y = 5 has 5 solutions :: 4 in natural numbers; endless without that condition
! (2, 3)과 (3, 2)는 같은 해이다 :: 앞이 x, 뒤가 y이므로 다르다 // (2, 3) and (3, 2) are the same :: The first is x, the second y: they differ
! 한 식만 확인해도 연립방정식의 해이다 :: 두 식을 모두 참이 되게 해야 한다 // Checking one equation is enough :: A solution must satisfy both
& (1, 1)은 3x − 2y = 1 의 해일까요? :: 네, 3 − 2 = 1 // Is (1, 1) a solution of 3x − 2y = 1? :: Yes, 3 − 2 = 1
& 2x + y = 7 의 자연수 해는 몇 쌍? :: 3쌍: (1, 5), (2, 3), (3, 1) // How many natural solutions has 2x + y = 7? :: 3: (1, 5), (2, 3), (3, 1)
& (4, 2)는 x + y = 6, x − y = 3 의 해? :: 아니요. 둘째 식이 2 // Does (4, 2) solve x + y = 6, x − y = 3? :: No, the second gives 2
* 해는 짝 (x, y). 연립방정식의 해는 두 식을 모두 참이 되게 한다. // A solution is a pair (x, y); for a system it must satisfy both.
# 대입법
~ "내 용돈은 동생의 2배야. 둘이 합쳐 9000원." 동생이 얼마인지 어떻게 알까요? 내 용돈 자리에 "동생 둘"을 넣으면, 동생 셋이 9000원! // “I have twice as much as my sister, and together we have 9000 won.” Put “two sisters” in place of me: three sisters make 9000!
~ 한 문자를 다른 문자로 바꿔치기해서 문자를 하나로 줄이는 것이 대입법이에요. // Swapping one letter for an expression in the other leaves just one letter. That is substitution.
= 바꿔치기의 원리 // Why the swap works
+ y = 2x 라면 y와 2x는 같은 수예요. 그러니 다른 식의 y 자리에 2x를 넣어도 식은 여전히 참이에요. // If y = 2x, then y and 2x are the same number, so 2x may stand wherever y stands.
@ sc; x + y; 9
@ sc; x + 2x; 9 :: y를 똑같은 무게의 2x로 바꾸어도 저울은 수평 // Replace y by the equal weight 2x and the scale stays level
= 네 단계 // Four steps
- 한 식을 x = … 또는 y = … 꼴로 만들어요. 계수가 1이나 −1인 문자를 고르면 분수가 안 생겨요. // Write one equation as x = … or y = …. Choose a letter with coefficient 1 or −1 to avoid fractions.
- 다른 식의 그 문자 자리에 괄호를 씌워 통째로 넣어요. // Put the whole expression, in brackets, into the other equation.
- 문자가 하나인 방정식을 풀어요. // Solve the equation in one letter.
- 구한 값을 첫 단계의 식에 넣어 다른 문자를 구해요. // Put the value back into the first step to find the other letter.
= 괄호가 목숨! // Brackets save lives
+ x = y + 1 을 3x에 넣으면 3(y + 1) = 3y + 3 이에요. 괄호를 빼먹으면 3y + 1 이 되어 틀려요. // Putting x = y + 1 into 3x gives 3(y + 1) = 3y + 3. Without brackets you would get 3y + 1, which is wrong.
+ 꼭 다른 식에 넣어야 해요. 만든 식을 원래 식에 다시 넣으면 0 = 0 이 되어 아무것도 알 수 없어요. // Use the other equation. Putting it back into the one it came from gives 0 = 0, which tells you nothing.
? y = 2x, x + y = 9 를 푸세요. // Solve y = 2x, x + y = 9.
> x + 2x = 9 :: y 자리에 2x를 넣는다 // Put 2x for y
> 3x = 9 → x = 3
> y = 2 × 3 = 6 :: 첫 식에 넣는다 // Put it into the first equation
> (3, 6)
^ 3 + 6 = 9. 맞아요! // 3 + 6 = 9. Correct!
? x = y + 1, 3x − 2y = 7 을 푸세요. // Solve x = y + 1, 3x − 2y = 7.
> 3(y + 1) - 2y = 7 :: 괄호를 씌워 넣는다 // Substitute with brackets
> 3y + 3 - 2y = 7
> y + 3 = 7 → y = 4
> x = 4 + 1 = 5
> (5, 4)
^ 3 × 5 − 2 × 4 = 15 − 8 = 7. 맞아요! // 3 × 5 − 2 × 4 = 15 − 8 = 7. Correct!
? 2x + y = 7, 3x − 2y = 0 을 푸세요. // Solve 2x + y = 7, 3x − 2y = 0.
> y = 7 - 2x :: y의 계수가 1이므로 첫 식을 y로 정리한다 // y has coefficient 1, so solve the first for y
> 3x - 2(7 - 2x) = 0 :: 둘째 식에 넣는다 // Put it into the second
> 3x - 14 + 4x = 0 :: −2 × (−2x) = +4x
> 7x = 14 → x = 2
> y = 7 - 2 × 2 = 3
> (2, 3)
? 두 자리 자연수의 각 자리의 합은 11이고, 십의 자리 숫자는 일의 자리 숫자의 2배보다 1 작습니다. 이 수를 구하세요. // The digits of a two-digit number add to 11, and the tens digit is 1 less than twice the units digit. Find the number.
> x + y = 11,  x = 2y - 1 :: 십의 자리 x, 일의 자리 y // Tens digit x, units digit y
> (2y - 1) + y = 11 :: 대입한다 // Substitute
> 3y = 12 → y = 4
> x = 2 × 4 - 1 = 7
> 74
^ 7 + 4 = 11, 7 = 2 × 4 − 1. 맞아요! // 7 + 4 = 11 and 7 = 2 × 4 − 1. Correct!
! 3x에 x = y + 1 을 넣으면 3y + 1 이다 :: 괄호를 씌워 3(y + 1) = 3y + 3 // Putting x = y + 1 into 3x gives 3y + 1 :: With brackets, 3(y + 1) = 3y + 3
! x를 구하고 끝낸다 :: y도 구해서 짝으로 답한다 // Stop after finding x :: Find y too and answer with a pair
! 만든 식을 같은 식에 다시 넣는다 :: 반드시 다른 식에 넣는다 // Substitute back into the same equation :: Always use the other one
& y = x, x + y = 10 의 해는? :: (5, 5) // Solve y = x, x + y = 10. :: (5, 5)
& x = 3y, x − y = 8 의 해는? :: (12, 4) // Solve x = 3y, x − y = 8. :: (12, 4)
& 4x + y = 1 을 y로 정리하면? :: y = 1 − 4x // Solve 4x + y = 1 for y. :: y = 1 − 4x
* 한 문자를 괄호째 바꿔 넣어 문자를 하나로 줄인다. // Swap one letter, brackets and all, so only one letter is left.
# 가감법
~ 햄버거 1개와 콜라 1개는 7달러, 햄버거 1개에서 콜라값을 빼면 3달러. 두 단서를 더하면 콜라가 사라지고 햄버거 2개가 10달러! // A burger plus a cola is 7 dollars; a burger minus a cola is 3 dollars. Add the clues: the cola vanishes and 2 burgers cost 10!
~ 두 식을 더하거나 빼서 문자 하나를 사라지게 하는 것이 가감법이에요. // Adding or subtracting two equations to make a letter vanish is called elimination.
= 식끼리 더해도 될까? // May we add equations?
+ 수평인 저울 두 개의 왼쪽 것을 한데 모으고 오른쪽 것을 한데 모으면, 여전히 수평이에요. 같은 것에 같은 것을 더했으니까요. // Take two level scales, pool the left pans and pool the right pans: still level, because equals were added to equals.
@ sc; x + y; 7
@ sc; x − y; 3
@ sc; 2x; 10 :: 두 저울을 합치면 y가 사라진다 // Pool the two scales and y disappears
= 네 단계 // Four steps
- 없앨 문자를 골라요. // Choose the letter to remove.
- 그 문자의 계수(절댓값)가 같아지도록 식에 수를 곱해요. 오른쪽에도 꼭 곱해요! // Multiply so that its coefficients have the same size. Multiply the right side as well!
- 부호가 다르면 더하고, 같으면 빼요. // Opposite signs: add. Same signs: subtract.
- 남은 문자를 구하고, 쉬운 식에 넣어 다른 문자를 구해요. // Solve for the remaining letter, then use the easier equation for the other.
% 없앨 문자의 계수 ; 할 일 / +2y 와 −2y ; 더하기 / 2x 와 2x ; 빼기 / 3x 와 2x ; ×2, ×3 하여 6x로 맞춘 뒤 빼기 // coefficients ; do this / +2y and −2y ; add / 2x and 2x ; subtract / 3x and 2x ; ×2 and ×3 to get 6x, then subtract
= 뺄 때가 위험해요 // Subtracting is the danger zone
+ (2x + 3y) − (2x − y) 에서 y는 3y − (−y) = 4y 예요. 아래 식의 부호를 모두 바꾸어 적은 뒤 더하면 실수가 없어요. // In (2x + 3y) − (2x − y), the y part is 3y − (−y) = 4y. Flip all the signs of the lower equation and then add; it is safer.
? x + y = 7, x − y = 3 을 푸세요. // Solve x + y = 7, x − y = 3.
> (x + y) + (x - y) = 7 + 3 :: y의 부호가 반대이므로 더한다 // y has opposite signs, so add
> 2x = 10 → x = 5
> 5 + y = 7 → y = 2 :: 첫 식에 넣는다 // Put it into the first
> (5, 2)
^ 5 − 2 = 3. 둘째 식도 맞아요! // 5 − 2 = 3. The second equation works too!
? 2x + 3y = 12, 2x − y = 4 를 푸세요. // Solve 2x + 3y = 12, 2x − y = 4.
> (2x + 3y) - (2x - y) = 12 - 4 :: 2x가 같으므로 뺀다 // 2x is the same in both, so subtract
> 4y = 8 → y = 2 :: 3y − (−y) = 4y
> 2x - 2 = 4 → x = 3
> (3, 2)
? 3x + 2y = 7, 2x − 3y = −4 를 푸세요. // Solve 3x + 2y = 7, 2x − 3y = −4.
> 9x + 6y = 21 :: 첫 식에 3을 곱한다. 오른쪽에도! // Multiply the first by 3, right side too
> 4x - 6y = -8 :: 둘째 식에 2를 곱한다 // Multiply the second by 2
> 13x = 13 → x = 1 :: 부호가 반대이므로 더한다 // Opposite signs, so add
> 3 + 2y = 7 → y = 2
> (1, 2)
^ 2 × 1 − 3 × 2 = −4. 맞아요! // 2 × 1 − 3 × 2 = −4. Correct!
? 어른 2명과 어린이 3명의 입장료는 19달러, 어른 3명과 어린이 1명은 18달러입니다. 어른 한 명의 입장료는? // Two adults and three children pay 19 dollars; three adults and one child pay 18. What does one adult pay?
> 2x + 3y = 19,  3x + y = 18 :: 어른 x달러, 어린이 y달러 // Adult x, child y
> 9x + 3y = 54 :: 둘째 식에 3을 곱해 y의 계수를 맞춘다 // Multiply the second by 3 to match y
> (9x + 3y) - (2x + 3y) = 54 - 19 :: 큰 쪽에서 작은 쪽을 빼면 편하다 // Subtract the smaller from the larger
> 7x = 35 → x = 5
> 5달러 || 5 dollars :: 어린이는 18 − 15 = 3달러 // A child pays 18 − 15 = 3 dollars
^ 2 × 5 + 3 × 3 = 19. 맞아요! // 2 × 5 + 3 × 3 = 19. Correct!
! 3x + 2y = 7 에 3을 곱하면 9x + 6y = 7 :: 오른쪽에도 곱한다. 21 // Times 3, 3x + 2y = 7 is 9x + 6y = 7 :: Multiply the right side as well: 21
! 3y − (−y) = 2y :: 음수를 빼면 더하기이다. 4y // 3y − (−y) = 2y :: Subtracting a negative adds: 4y
! 부호가 같으면 더한다 :: 같으면 빼고, 다르면 더해야 사라진다 // Same signs: add :: Same signs subtract; opposite signs add
& x + 2y = 8, x − 2y = 0 의 해는? :: (4, 2) // Solve x + 2y = 8, x − 2y = 0. :: (4, 2)
& 5x + y = 11, 2x + y = 5 의 해는? :: (2, 1) // Solve 5x + y = 11, 2x + y = 5. :: (2, 1)
& 4x와 6x를 맞추려면 몇으로? :: 12x (×3, ×2) // Match 4x and 6x at? :: 12x (×3, ×2)
* 계수를 맞추고, 부호가 다르면 더하고 같으면 뺀다. // Match the coefficients; opposite signs add, same signs subtract.
# 복잡한 연립방정식
~ 괄호, 분수, 소수가 잔뜩 붙은 식은 무서워 보이지만 겉옷만 두꺼울 뿐이에요. 옷을 벗기면 앞에서 풀던 쉬운 식이 나와요. // Systems full of brackets, fractions and decimals look scary, but it is only thick clothing. Take it off and the easy kind appears.
~ 먼저 깨끗하게 정리하고, 그다음에 풀어요! // Clean first, solve second!
= 모양에 따른 정리법 // How to clean up
% 모양 ; 할 일 ; 예 / 괄호 ; 분배법칙으로 풀기 ; 2(x + y) → 2x + 2y / 분수 ; 분모의 최소공배수 곱하기 ; {x|2} + {y|3} = 3 → 3x + 2y = 18 / 소수 ; 10, 100 곱하기 ; 0.1x + 0.2y = 0.8 → x + 2y = 8 // form ; do this ; example / brackets ; expand ; 2(x + y) → 2x + 2y / fractions ; multiply by the LCM ; {x|2} + {y|3} = 3 → 3x + 2y = 18 / decimals ; multiply by 10 or 100 ; 0.1x + 0.2y = 0.8 → x + 2y = 8
+ 곱할 때는 등호 양쪽의 모든 항에 똑같이 곱해야 해요. 수로만 된 항이 가장 잘 빠져요. // Multiply every term on both sides. The plain number is the one most often forgotten.
= A = B = C 꼴 // The form A = B = C
+ 세 개가 모두 같다는 뜻이에요. 두 쌍만 고르면 충분해요. 가장 간단한 것(보통 수)을 두 번 쓰면 편해요. // All three are equal, so choosing two pairs is enough. Use the simplest one, usually the number, twice.
$ x + y = 2x − y = 6 → x + y = 6,  2x − y = 6
+ 세 쌍을 모두 쓸 필요는 없어요. A = B 이고 B = C 이면 A = C 는 저절로 되니까요. // You do not need all three pairs: A = B and B = C already give A = C.
= 순서 정리 // The order
- 괄호를 풀어요. // Open the brackets.
- 분수와 소수를 없애요. // Clear fractions and decimals.
- 동류항을 모아 ax + by = c 꼴로 정리해요. // Tidy into the form ax + by = c.
- 대입법이나 가감법으로 풀어요. // Solve by substitution or elimination.
- 구한 답을 처음 식에 넣어 확인해요. // Check in the original equations.
? {x|2} + {y|3} = 3, x − y = 1 을 푸세요. // Solve {x|2} + {y|3} = 3, x − y = 1.
> 3x + 2y = 18 :: 첫 식의 모든 항에 6을 곱한다 // Multiply every term of the first by 6
> x = y + 1 :: 둘째 식을 x로 정리한다 // Solve the second for x
> 3(y + 1) + 2y = 18 :: 대입한다 // Substitute
> 5y = 15 → y = 3
> x = 3 + 1 = 4
> (4, 3)
^ {4|2} + {3|3} = 2 + 1 = 3. 맞아요! // {4|2} + {3|3} = 2 + 1 = 3. Correct!
? 0.1x + 0.2y = 0.8, x − 2y = 0 을 푸세요. // Solve 0.1x + 0.2y = 0.8, x − 2y = 0.
> x + 2y = 8 :: 첫 식에 10을 곱한다 // Multiply the first by 10
> (x + 2y) + (x - 2y) = 8 + 0 :: y의 부호가 반대이므로 더한다 // Opposite signs in y, so add
> 2x = 8 → x = 4
> 4 - 2y = 0 → y = 2
> (4, 2)
? x + y = 2x − y = 6 을 푸세요. // Solve x + y = 2x − y = 6.
> x + y = 6,  2x - y = 6 :: 6을 두 번 써서 식 두 개로 나눈다 // Use the 6 twice to get two equations
> 3x = 12 → x = 4 :: 두 식을 더한다 // Add them
> 4 + y = 6 → y = 2
> (4, 2)
? 3(x − y) + 2y = 5, 2x − (x + y) = 1 을 푸세요. // Solve 3(x − y) + 2y = 5, 2x − (x + y) = 1.
> 3x - 3y + 2y = 5 → 3x - y = 5 :: 첫 식의 괄호를 푼다 // Open the bracket in the first
> 2x - x - y = 1 → x - y = 1 :: 앞이 −이므로 부호를 바꾼다 // Minus in front, so flip the signs
> (3x - y) - (x - y) = 5 - 1 :: −y가 같으므로 뺀다 // −y is the same, so subtract
> 2x = 4 → x = 2
> 2 - y = 1 → y = 1
> (2, 1)
^ 3 × 1 + 2 = 5, 4 − 3 = 1. 맞아요! // 3 × 1 + 2 = 5 and 4 − 3 = 1. Correct!
! {x|2} + {y|3} = 3 → 3x + 2y = 3 :: 오른쪽 3에도 6을 곱해 18이다 // {x|2} + {y|3} = 3 → 3x + 2y = 3 :: The 3 is multiplied by 6 too: 18
! 0.1x + 2y = 0.8 → x + 2y = 8 :: 2y에도 10을 곱한다. x + 20y = 8 // 0.1x + 2y = 0.8 → x + 2y = 8 :: Multiply 2y as well: x + 20y = 8
! A = B = C 에서 식 하나만 쓴다 :: 문자가 두 개이므로 식도 두 개가 필요하다 // Use only one equation from A = B = C :: Two letters need two equations
& {x|4} − {y|6} = 1 을 정리하면? :: 3x − 2y = 12 // Clear {x|4} − {y|6} = 1. :: 3x − 2y = 12
& 0.03x + 0.1y = 1 에는 몇을 곱할까요? :: 100 → 3x + 10y = 100 // Multiply 0.03x + 0.1y = 1 by? :: 100 → 3x + 10y = 100
& x = y = x + y − 3 의 해는? :: (3, 3) // Solve x = y = x + y − 3. :: (3, 3)
* 먼저 깨끗한 정수 식으로 정리하고, 그다음에 푼다. // Turn it into clean whole-number equations first, then solve.
# 해가 특별한 경우
~ 탐정이 단서 두 개를 받았어요. "둘의 나이 합은 20." "둘의 나이를 2배 해서 더하면 40." 두 번째 단서는 새로운 정보일까요? // A detective gets two clues: “Their ages add to 20.” “Twice their ages add to 40.” Is the second clue any news?
~ 아니에요, 똑같은 말이에요! 그런데 두 번째가 "41"이었다면? 누군가 거짓말을 하고 있는 거죠. // No, it says the same thing! And if the second had said “41”? Then someone is lying.
= 세 가지 경우 // Three possibilities
% 두 직선 ; 해 ; 풀면 나오는 것 / 한 점에서 만난다 ; 한 쌍 ; x = 2 처럼 / 겹친다 ; 무수히 많다 ; 0 = 0 / 평행하다 ; 없다 ; 0 = 1 처럼 거짓 // two lines ; solutions ; what you reach / cross at a point ; one pair ; such as x = 2 / coincide ; endlessly many ; 0 = 0 / parallel ; none ; something false, 0 = 1
@ gr; -2,5,-2,5; P-1,2; P-1,4 :: x + y = 2 와 x + y = 4 : 평행해서 만나지 않는다 → 해가 없다 // x + y = 2 and x + y = 4 are parallel and never meet: no solution
= 계수로 판별하기 // Telling from the coefficients
- 한 문자의 계수가 같아지도록 한 식에 수를 곱해요. // Multiply one equation so that one letter’s coefficients match.
- 다른 문자의 계수까지 같아지는지 봐요. 다르면 해는 한 쌍이에요. // See if the other letter matches too. If not, there is one solution.
- 둘 다 같으면 상수를 비교해요. 상수도 같으면 무수히 많고, 다르면 없어요. // If both match, compare the constants: equal means endless solutions, different means none.
$ {a|a′} = {b|b′} = {c|c′} → ∞
$ {a|a′} = {b|b′} ≠ {c|c′} → ×
+ 위의 a, b, c는 첫 식 ax + by = c, a′, b′, c′ 는 둘째 식의 계수예요. 비가 모두 같으면 같은 직선, 앞의 두 비만 같으면 평행선이에요. // Here a, b, c come from ax + by = c and a′, b′, c′ from the second equation. All ratios equal: the same line. Only the first two equal: parallel lines.
= "해가 없다"와 "해가 0"은 달라요 // “No solution” is not “the solution is 0”
+ x + y = 0, x − y = 0 의 해는 (0, 0) 한 쌍이에요. 0도 당당한 해예요. // x + y = 0, x − y = 0 has exactly one solution, (0, 0). Zero is a perfectly good answer.
? x + y = 2, 2x + 2y = 4 의 해를 구하세요. // Solve x + y = 2, 2x + 2y = 4.
> 2x + 2y = 4 :: 첫 식에 2를 곱한다 // Multiply the first by 2
> 둘째 식과 똑같다 || identical to the second :: 단서가 사실은 하나뿐이다 // There is really only one clue
> 해가 무수히 많다 || endlessly many solutions :: (0, 2), (1, 1), (2, 0), …
? x − 2y = 1, 3x − 6y = 5 의 해를 구하세요. // Solve x − 2y = 1, 3x − 6y = 5.
> 3x - 6y = 3 :: 첫 식에 3을 곱한다 // Multiply the first by 3
> 3 = 5 ? :: 왼쪽은 같은데 오른쪽이 다르다. 있을 수 없다 // Same left sides, different right sides: impossible
> 해가 없다 || no solution
? ax + 4y = 6, x + 2y = 3 의 해가 무수히 많을 때 a를 구하세요. // ax + 4y = 6, x + 2y = 3 has endlessly many solutions. Find a.
> 2x + 4y = 6 :: y의 계수가 4가 되도록 둘째 식에 2를 곱한다 // Double the second so that y has coefficient 4
> ax + 4y = 6 과 같아야 한다 || it must equal ax + 4y = 6
> a = 2
? 2x − y = 3, 6x + ky = 10 의 해가 없을 때 k를 구하세요. // 2x − y = 3, 6x + ky = 10 has no solution. Find k.
> 6x - 3y = 9 :: x의 계수가 6이 되도록 첫 식에 3을 곱한다 // Multiply the first by 3 so that x has coefficient 6
> k = -3 :: 왼쪽이 똑같아야 평행하다 // Parallel lines need identical left sides
> 9 ≠ 10 :: 상수가 다르므로 정말 해가 없다 // The constants differ, so there really is no solution
! 0 = 0 이 나오면 해는 0이다 :: 늘 참이라는 뜻이므로 해가 무수히 많다 // Reaching 0 = 0 means the answer is 0 :: It is always true, so there are endlessly many
! 해가 무수히 많으면 아무 수나 해이다 :: 직선 위의 점만 해이다. x + y = 2 에 (5, 5)는 안 된다 // Endless solutions means any pair :: Only points on the line: (5, 5) fails x + y = 2
! 왼쪽의 비만 같으면 무수히 많다 :: 상수의 비까지 같아야 한다. 다르면 해가 없다 // Equal ratios on the left give endless solutions :: The constants must match too, or there is none
& x + y = 1, x + y = 3 의 해는? :: 없다 // Solve x + y = 1, x + y = 3. :: None
& 3x − 3y = 6, x − y = 2 의 해는? :: 무수히 많다 // Solve 3x − 3y = 6, x − y = 2. :: Endlessly many
& 기울기가 다른 두 직선의 교점은 몇 개? :: 1개 // How many times do lines with different slopes meet? :: Once
* 겹치면 무수히 많고, 평행하면 없고, 그 밖에는 한 쌍. // Same line: endless. Parallel: none. Otherwise exactly one pair.`;

  W.g2u5 = `
# 함수와 함숫값
~ 자판기에서 콜라 단추를 누르면 콜라가 나와요. 같은 단추를 눌렀는데 어떤 날은 콜라, 어떤 날은 우유가 나온다면? 고장 난 자판기죠! // Press “cola” on a vending machine and you get cola. If the same button sometimes gave milk, the machine would be broken!
~ 함수는 고장 나지 않은 자판기예요. 넣는 것 하나에 나오는 것이 딱 하나로 정해져요. // A function is a machine that works: one input, exactly one output.
= 함수일까, 아닐까? // Function or not?
+ x의 값 하나에 y의 값이 오직 하나로 정해지면 y는 x의 함수예요. // If each x gives exactly one y, then y is a function of x.
% x → y ; 함수? ; 까닭 / 자연수 x의 약수 ; 아니요 ; 6의 약수는 4개나 된다 / 자연수 x의 약수의 개수 ; 네 ; 6이면 4 하나로 정해진다 / 한 변이 x인 정사각형의 둘레 ; 네 ; 4x 하나로 정해진다 / x보다 작은 자연수 ; 아니요 ; 5이면 1, 2, 3, 4 // x → y ; function? ; why / a factor of x ; no ; 6 has four factors / the number of factors of x ; yes ; for 6 it is just 4 / perimeter of a square of side x ; yes ; just 4x / a natural number below x ; no ; for 5: 1, 2, 3, 4
+ 서로 다른 x에서 같은 y가 나오는 것은 괜찮아요. 단추 두 개가 모두 콜라여도 자판기는 멀쩡하니까요. // Different x may give the same y. Two buttons that both give cola do not mean the machine is broken.
= f(x) 읽는 법 // Reading f(x)
$ f(x) = 3x − 2 → f(4) = 3 × 4 − 2 = 10
+ f는 기계의 이름, 괄호 안은 넣는 수예요. f(4)는 "f라는 기계에 4를 넣었을 때 나오는 수"이지 f 곱하기 4가 아니에요. // f is the machine’s name and the bracket holds the input. f(4) is what comes out when 4 goes in, not f times 4.
@ tb; x,−1,0,1,2,4/f(x),−5,−2,1,4,10 :: f(x) = 3x − 2 의 함숫값 // Values of f(x) = 3x − 2
= 일차함수 // Linear functions
+ y = ax + b (a는 0이 아님) 꼴이면 일차함수예요. y = 3x − 2, y = −{x|2} 는 일차함수, y = {3|x} 과 y = x^2 은 아니에요. // y = ax + b with a not 0 is a linear function. y = 3x − 2 and y = −{x|2} are linear; y = {3|x} and y = x^2 are not.
+ 모양이 복잡하면 먼저 정리해요. y = x(x + 1) − x^2 은 정리하면 y = x, 일차함수예요. // Tidy first if it looks complicated: y = x(x + 1) − x^2 is really y = x, which is linear.
? f(x) = 3x − 2 일 때 f(4)를 구하세요. // If f(x) = 3x − 2, find f(4).
> f(4) = 3 × 4 - 2 :: x 자리마다 4를 넣는다 // Put 4 in place of x
> = 12 - 2 = 10
? f(x) = −2x + 5 이고 f(a) = −1 일 때 a를 구하세요. // If f(x) = −2x + 5 and f(a) = −1, find a.
> f(a) = -2a + 5 :: x 자리에 a를 넣는다 // Put a in place of x
> -2a + 5 = -1 :: 나온 값이 −1 // The output is −1
> -2a = -6 → a = 3
^ f(3) = −6 + 5 = −1. 맞아요! // f(3) = −6 + 5 = −1. Correct!
? "자연수 x의 약수 y"는 함수일까요? // Is “y is a factor of the natural number x” a function?
> x = 6 → y = 1, 2, 3, 6 :: 하나만 확인해 봐도 된다 // One example is enough
> y가 하나로 정해지지 않는다 || y is not fixed
> 함수가 아니다 || not a function
? f(x) = ax + 3 이고 f(2) = 7 일 때 f(−1) + f(1)을 구하세요. // f(x) = ax + 3 and f(2) = 7. Find f(−1) + f(1).
> 2a + 3 = 7 → a = 2 :: 기계의 모르는 부품 a부터 찾는다 // First find the missing part a
> f(-1) = 2 × (-1) + 3 = 1
> f(1) = 2 × 1 + 3 = 5
> f(-1) + f(1) = 1 + 5 = 6
! f(3)은 f × 3 이다 :: x 자리에 3을 넣은 값이다 // f(3) means f × 3 :: It is the value when x is 3
! 서로 다른 x가 같은 y를 가지면 함수가 아니다 :: 괜찮다. x 하나에 y가 하나이면 된다 // Two x’s with the same y is not allowed :: It is fine, as long as each x has one y
! f(−2) = 3 × −2 − 2 = −4 :: 3 × (−2) = −6 이므로 −8이다 // f(−2) = 3 × −2 − 2 = −4 :: 3 × (−2) = −6, so it is −8
& f(x) = 5 − x 일 때 f(5)는? :: 0 // f(x) = 5 − x. f(5)? :: 0
& y = 7 은 일차함수? :: 아니요. x가 없다 // Is y = 7 a linear function? :: No, there is no x
& f(x) = {12|x} 일 때 f(3)은? :: 4 (함수이지만 일차함수는 아니다) // f(x) = {12|x}. f(3)? :: 4 (a function, but not linear)
* x 하나에 y가 딱 하나면 함수. f(a)는 a를 넣은 값. // One x, exactly one y: a function. f(a) is the value at a.
# 기울기
~ 스키장의 초급 코스와 상급 코스는 무엇이 다를까요? 옆으로 똑같이 10 m 갈 때 내려가는 높이가 달라요. 수학은 이 가파름을 숫자 하나로 나타내요. // What is the difference between a beginner and an expert ski run? How far you drop for the same 10 m across. Mathematics turns steepness into one number.
~ 그 숫자가 기울기예요. 도로 표지판의 "경사 10%"도 바로 기울기 {10|100} 이에요. // That number is the slope. A road sign saying “10% grade” means a slope of {10|100}.
= 기울기의 뜻 // What slope means
$ 기울기 = {y의 증가량|x의 증가량} // slope = {change in y|change in x}
+ 오른쪽으로 1칸 갈 때 위로 몇 칸 올라가는지예요. y = 2x + 1 은 x가 1 늘 때마다 y가 2씩 늘어요. 식에서 x 앞의 수가 바로 기울기! // It tells how far you go up for each step to the right. In y = 2x + 1, y grows by 2 for each 1 in x. The number in front of x is the slope!
@ tb; x,0,1,2,3,4/y,1,3,5,7,9 :: y = 2x + 1 : 옆으로 1칸마다 위로 2칸 // y = 2x + 1: one step across, two steps up
= 기울기가 말해 주는 것 // What the slope tells you
@ gr; -4,4,-4,4; P2,0; P0.5,0; P-1,0 :: 기울기 2, {1|2}, −1 인 세 직선 // Three lines with slopes 2, {1|2} and −1
% 기울기 ; 모양 / 양수 ; 오른쪽 위로 올라간다 / 음수 ; 오른쪽 아래로 내려간다 / 0 ; 평평하다 / 절댓값이 크다 ; 더 가파르다 // slope ; shape / positive ; rises to the right / negative ; falls to the right / 0 ; flat / large absolute value ; steeper
= 두 점에서 구하기 // From two points
- 두 점을 골라요. // Choose two points.
- 뒤 점의 y에서 앞 점의 y를 빼요. // Subtract the y’s: second minus first.
- x도 똑같은 순서로 빼요. 순서가 섞이면 부호가 틀려요! // Subtract the x’s in the same order. Mixing the order spoils the sign!
$ a = {y₂ − y₁|x₂ − x₁}
+ 직선 위의 어느 두 점으로 구해도 같아요. 그래서 세 점이 한 직선 위에 있는지도 기울기를 두 번 구해 비교하면 알 수 있어요. // Any two points on the line give the same answer. So to test whether three points are in line, find two slopes and compare.
? 두 점 (1, 2), (4, 11)을 지나는 직선의 기울기를 구하세요. // Find the slope of the line through (1, 2) and (4, 11).
> 11 - 2 = 9 :: y가 늘어난 양 // Change in y
> 4 - 1 = 3 :: x가 늘어난 양. 같은 순서로 뺀다 // Change in x, in the same order
> {9|3} = 3
? y = −2x + 1 에서 x가 3만큼 늘면 y는 어떻게 될까요? // In y = −2x + 1, what happens to y when x grows by 3?
> 기울기 = -2 || slope = -2 :: x가 1 늘면 y는 2 준다 // y drops 2 for each 1 in x
> 3 × (-2) = -6 :: 세 칸이므로 3배 // Three steps, so three times
> 6만큼 줄어든다 || y falls by 6
^ x = 0 이면 1, x = 3 이면 −5. 정말 6 줄었어요. // At x = 0 it is 1 and at x = 3 it is −5: down by 6.
? 세 점 (0, 1), (2, 5), (5, k)가 한 직선 위에 있을 때 k를 구하세요. // (0, 1), (2, 5) and (5, k) lie on one line. Find k.
> {5 − 1|2 − 0} = 2 :: 앞의 두 점으로 기울기를 구한다 // Slope from the first two
> {k − 5|5 − 2} = 2 :: 뒤의 두 점으로 구해도 같아야 한다 // The last two must agree
> k - 5 = 6 → k = 11
^ y = 2x + 1 에 x = 5 를 넣으면 11. 맞아요! // y = 2x + 1 at x = 5 gives 11. Correct!
? 휠체어 경사로의 기울기는 {1|12} 이하여야 안전합니다. 60 cm 높이의 문턱에 놓을 경사로는 옆으로 적어도 몇 m 필요할까요? // A wheelchair ramp is safe if its slope is at most {1|12}. A step is 60 cm high. How many metres long must the ramp be along the ground, at least?
> {60|x} ≤ {1|12} :: 옆으로 x cm // x cm along the ground
> 60 × 12 ≤ x :: 양쪽에 12x를 곱한다 (x는 양수) // Multiply by 12x, which is positive
> 720 ≤ x
> 7.2 m :: 720 cm = 7.2 m
! {x의 증가량|y의 증가량} 이 기울기이다 :: y가 위, x가 아래이다 // Slope is {change in x|change in y} :: y goes on top, x below
! (1, 2), (4, 11)에서 {11 − 2|1 − 4} = −3 :: x도 같은 순서로 4 − 1. 답은 3 // From (1, 2), (4, 11): {11 − 2|1 − 4} = −3 :: Use the same order, 4 − 1. The answer is 3
! 기울기 −3은 기울기 2보다 완만하다 :: 절댓값이 3으로 더 크므로 더 가파르다 // Slope −3 is gentler than slope 2 :: Its absolute value is larger, so it is steeper
& y = 5 − 4x 의 기울기는? :: −4 // Slope of y = 5 − 4x? :: −4
& (0, 0), (6, 3)을 지나는 직선의 기울기는? :: {1|2} // Slope through (0, 0) and (6, 3)? :: {1|2}
& 기울기가 0인 직선은? :: 평평한 가로선 // A line with slope 0? :: A flat horizontal line
* 기울기 = 위로 간 만큼 ÷ 옆으로 간 만큼 = x 앞의 수. // Slope = up ÷ across = the number in front of x.
# x절편과 y절편
~ 비행기가 활주로에서 뜨는 순간을 옆에서 보면, 비행기의 길이 땅과 만나는 점이 있어요. 직선이 축과 만나는 점도 이렇게 특별해요. // Watch a plane take off from the side: its path meets the ground at one special point. The points where a line meets the axes are special too.
~ 이 두 점만 알면 직선을 3초 만에 그릴 수 있어요! // Know those two points and you can draw the line in three seconds!
= 두 절편의 뜻 // What intercepts are
@ gr; -2,5,-7,3; P2,-6; p3,0,3; p0,-6,−6 :: y = 2x − 6 : x절편 3, y절편 −6 // y = 2x − 6: x-intercept 3, y-intercept −6
+ x절편은 x축과 만나는 점의 x의 값이에요. x축 위에서는 높이가 0이니 y = 0 을 넣어 구해요. // The x-intercept is where the line meets the x-axis. The height there is 0, so put y = 0.
+ y절편은 y축과 만나는 점의 y의 값이에요. y축 위에서는 x = 0 이니까 y = ax + b 에서 바로 b예요. // The y-intercept is where it meets the y-axis. There x = 0, so in y = ax + b it is simply b.
% 구하는 것 ; 넣는 값 ; y = 2x − 6 이면 / x절편 ; y = 0 ; 0 = 2x − 6, x = 3 / y절편 ; x = 0 ; y = −6 // find ; put in ; for y = 2x − 6 / x-intercept ; y = 0 ; 0 = 2x − 6, x = 3 / y-intercept ; x = 0 ; y = −6
+ 절편은 점이 아니라 수예요. "x절편은 3"이라고 하고, 점은 (3, 0)이라고 써요. // An intercept is a number, not a point: “the x-intercept is 3”, while the point is (3, 0).
= 절편으로 그래프 그리기 // Drawing from intercepts
- x절편을 x축에 점으로 찍어요. // Mark the x-intercept on the x-axis.
- y절편을 y축에 점으로 찍어요. // Mark the y-intercept on the y-axis.
- 두 점을 곧게 이어요. // Join them with a straight line.
= 직선과 두 축이 만드는 삼각형 // The triangle with the axes
+ 두 절편은 직각삼각형의 밑변과 높이가 돼요. 절편이 음수여도 길이는 절댓값으로! // The intercepts give the base and height of a right triangle. If one is negative, use its absolute value as the length.
$ 넓이 = {1|2} × ∣x절편∣ × ∣y절편∣ // area = {1|2} × ∣x-intercept∣ × ∣y-intercept∣
? y = 2x − 6 의 x절편과 y절편을 구하세요. // Find both intercepts of y = 2x − 6.
> 0 = 2x - 6 → x = 3 :: x절편은 y = 0 // For the x-intercept put y = 0
> y = 2 × 0 - 6 = -6 :: y절편은 x = 0 // For the y-intercept put x = 0
> x절편 3, y절편 −6 || x-intercept 3, y-intercept −6
? x절편이 4, y절편이 3인 직선과 두 축으로 둘러싸인 넓이를 구하세요. // A line has x-intercept 4 and y-intercept 3. Find the area between it and the axes.
@ gr; -1,6,-1,4.5; P-0.75,3; p4,0,4; p0,3,3
> 밑변 4, 높이 3인 직각삼각형 || right triangle with base 4 and height 3
> {1|2} × 4 × 3 = 6
? y = ax + 8 의 x절편이 −2 일 때 a를 구하세요. // The x-intercept of y = ax + 8 is −2. Find a.
> (-2, 0)을 지난다 || it passes (-2, 0) :: x절편의 뜻 // Meaning of the x-intercept
> 0 = -2a + 8
> 2a = 8 → a = 4
? y = −{2|3}x + 4 와 x축, y축으로 둘러싸인 삼각형의 넓이를 구하세요. // Find the area of the triangle formed by y = −{2|3}x + 4 and the axes.
> y절편 4 || y-intercept 4 :: x = 0 을 넣는다 // Put x = 0
> 0 = -{2|3}x + 4
> {2|3}x = 4 → x = 4 × {3|2} = 6 :: x절편은 6 // The x-intercept is 6
> {1|2} × 6 × 4 = 12
! x절편은 x = 0 을 넣어 구한다 :: x축 위에서는 y = 0 이다 // For the x-intercept put x = 0 :: On the x-axis it is y that is 0
! y = 2x − 6 의 y절편은 6이다 :: 부호까지 읽어 −6이다 // The y-intercept of y = 2x − 6 is 6 :: Read the sign as well: −6
! 절편이 −6이면 삼각형의 높이도 −6이다 :: 길이는 절댓값 6이다 // An intercept of −6 gives height −6 :: A length is the absolute value, 6
& y = −x + 5 의 두 절편은? :: 둘 다 5 // Intercepts of y = −x + 5? :: Both 5
& y = 3x 의 두 절편은? :: 둘 다 0. 원점을 지난다 // Intercepts of y = 3x? :: Both 0; it passes the origin
& y = 4x + 8 의 x절편은? :: −2 // x-intercept of y = 4x + 8? :: −2
* x절편은 y = 0, y절편은 x = 0. 두 점을 이으면 그래프 완성. // x-intercept: y = 0. y-intercept: x = 0. Join them and the graph is done.
# 평행이동과 a, b의 부호
~ 택시를 타면 움직이기도 전에 기본요금이 붙죠? 1 km마다 오르는 돈은 같은데 시작점만 위로 올라간 거예요. // A taxi charges a basic fare before it even moves. The price per kilometre is the same; only the starting point is higher.
~ y = ax 를 위로 쓱 밀어 올리면 y = ax + b 가 돼요. // Slide y = ax up and you get y = ax + b.
= 위로 밀어 올리기 // Sliding up
@ gr; -4,4,-5,6; P1,0; P1,3; p0,3,3 :: y = x 를 위로 3만큼 밀면 y = x + 3 // y = x moved up 3 becomes y = x + 3
@ tb; x,−2,−1,0,1,2/x,−2,−1,0,1,2/x + 3,1,2,3,4,5 :: 모든 곳에서 정확히 3씩 높다 // Exactly 3 higher everywhere
+ b가 양수면 위로, 음수면 아래로 옮겨요. 기울기는 변하지 않으니 원래 직선과 평행해요. // Positive b moves up, negative b moves down. The slope is unchanged, so the line stays parallel.
+ y = 2x + 1 을 다시 위로 4만큼 옮기면 y = 2x + 1 + 4 = 2x + 5 예요. 뒤에 더하기만 하면 돼요. // Move y = 2x + 1 up another 4: y = 2x + 1 + 4 = 2x + 5. Just add it on.
= a와 b의 부호 읽기 // Reading the signs of a and b
% 부호 ; 그래프에서 / a > 0 ; 오른쪽 위로 / a < 0 ; 오른쪽 아래로 / b > 0 ; y축과 원점 위에서 만난다 / b = 0 ; 원점을 지난다 / b < 0 ; y축과 원점 아래에서 만난다 // sign ; on the graph / a > 0 ; rises to the right / a < 0 ; falls to the right / b > 0 ; meets the y-axis above the origin / b = 0 ; passes the origin / b < 0 ; meets the y-axis below the origin
= 지나는 사분면 찾기 // Which quadrants?
- y축 위에 b를 찍어요. // Mark b on the y-axis.
- a의 부호대로 오른쪽 위나 오른쪽 아래로 직선을 그어요. // Draw the line up or down to the right, following the sign of a.
- 지나지 않는 사분면이 보여요! // The missing quadrant shows itself!
@ gr; -4,4,-4,4; P1,-2; p0,-2,b :: a > 0, b < 0 : 제2사분면을 지나지 않는다 // a > 0, b < 0: it misses quadrant 2
? y = 3x 를 아래로 4만큼 옮긴 식을 쓰세요. // Move y = 3x down 4. Write the equation.
> y = 3x + (-4) :: 아래로 옮기는 것은 −4 // Down means −4
> y = 3x - 4
? 오른쪽 아래로 내려가고 y절편이 양수인 직선 y = ax + b 에서 a, b의 부호를 정하세요. // The line y = ax + b falls to the right and has a positive y-intercept. Give the signs of a and b.
@ gr; -4,5,-3,5; P-1,2; p0,2,b
> 내려간다 → a < 0 || it falls → a < 0
> y절편이 양수 → b > 0 || positive y-intercept → b > 0
? a > 0, b < 0 일 때 y = ax + b 가 지나지 않는 사분면을 구하세요. // If a > 0 and b < 0, which quadrant does y = ax + b miss?
> b < 0 → 원점 아래에서 출발 || b < 0 → start below the origin
> a > 0 → 오른쪽 위로 → 제4, 제1사분면 || a > 0 → up to the right → quadrants 4 and 1
> 왼쪽으로는 아래로 → 제3사분면 || to the left it goes down → quadrant 3
> 제2사분면 || quadrant 2 :: 남은 하나를 지나지 않는다 // The one left over is missed
? y = 2x − 1 을 y축 방향으로 k만큼 평행이동했더니 (3, 9)를 지났습니다. k를 구하세요. // y = 2x − 1 is moved k units in the y-direction and passes (3, 9). Find k.
> y = 2x - 1 + k :: 뒤에 k를 더한다 // Add k at the end
> 9 = 2 × 3 - 1 + k
> 9 = 5 + k → k = 4
^ 원래는 x = 3 에서 5였어요. 9까지 4만큼 올라갔지요. // It used to be 5 at x = 3. It rose 4 to reach 9.
! y = 2x 를 위로 3 옮기면 y = 2x × 3 :: 더한다. y = 2x + 3 // Moving y = 2x up 3 gives y = 2x × 3 :: Add it: y = 2x + 3
! 평행이동하면 기울기가 변한다 :: 기울기는 그대로, y절편만 변한다 // Shifting changes the slope :: Only the y-intercept changes
! −a의 부호는 늘 음수이다 :: a가 음수이면 −a는 양수이다 // −a is always negative :: If a is negative, −a is positive
& y = −x + 2 를 아래로 5 옮기면? :: y = −x − 3 // Move y = −x + 2 down 5. :: y = −x − 3
& a < 0, b < 0 이면 지나지 않는 사분면은? :: 제1사분면 // Which quadrant is missed when a < 0, b < 0? :: Quadrant 1
& y = 4x + 1 과 y = 4x − 7 은? :: 평행하다 // y = 4x + 1 and y = 4x − 7 are? :: Parallel
* b는 위아래로 미는 만큼, a는 오르내림. 평행이동해도 기울기는 같다. // b slides it up or down, a tilts it. Shifting keeps the slope.
# 직선의 식 구하기
~ 20 cm 양초가 10분에 2 cm씩 타요. 불을 붙이고 45분 뒤에는 얼마나 남을까요? 계속 지켜보지 않아도 직선의 식 하나면 미래가 보여요! // A 20 cm candle burns 2 cm every 10 minutes. How much is left after 45 minutes? No need to watch it: one equation shows the future!
~ 직선을 정하려면 단서 두 개가 필요해요. 기울기와 한 점, 또는 두 점! // A line needs two clues: a slope and a point, or two points!
= 단서에 따라 구하기 // Three kinds of clue
% 아는 것 ; 할 일 / 기울기 a와 y절편 b ; 바로 y = ax + b / 기울기 a와 한 점 ; 점을 넣어 b 구하기 / 두 점 ; 기울기를 먼저, 그다음 b / x절편과 y절편 ; 두 점 (p, 0), (0, q)로 생각하기 // you know ; do this / slope a and y-intercept b ; write y = ax + b / slope a and a point ; put the point in to find b / two points ; slope first, then b / both intercepts ; use the points (p, 0) and (0, q)
= 두 점을 알 때 // From two points
- 기울기 a = {y₂ − y₁|x₂ − x₁} 을 구해요. // Find the slope a = {y₂ − y₁|x₂ − x₁}.
- y = ax + b 에 a를 써넣어요. // Write a into y = ax + b.
- 두 점 가운데 쉬운 점을 넣어 b를 구해요. // Put in the easier point to find b.
- 다른 점을 넣어 맞는지 확인해요. // Check with the other point.
@ gr; -4,4,-4,7; P-2,2; p-1,4,(−1,4); p2,-2,(2,−2) :: 두 점이 정해지면 직선은 하나뿐 // Two points allow only one line
= 평행하다는 단서 // The clue “parallel”
+ "y = 3x − 1 과 평행"은 "기울기가 3"이라는 뜻이에요. 기울기가 숨어 있는 말을 찾아내세요. // “Parallel to y = 3x − 1” means “the slope is 3”. Hunt for hidden slopes in the words.
= 생활 속 일차함수 // Linear functions in life
+ 처음 값이 b, 1만큼 변할 때마다 늘거나 주는 양이 a예요. 10분에 2 cm 타면 1분에 0.2 cm니까 a = −0.2 이고, 처음 길이 20이 b예요. // The starting amount is b, and the change per unit is a. Burning 2 cm in 10 minutes is 0.2 cm per minute, so a = −0.2, and the starting 20 is b.
? 기울기가 2이고 점 (1, 5)를 지나는 직선의 식을 구하세요. // Find the line with slope 2 through (1, 5).
> y = 2x + b :: 기울기를 써넣는다 // Write in the slope
> 5 = 2 × 1 + b → b = 3 :: 점을 넣는다 // Put in the point
> y = 2x + 3
? 두 점 (−1, 4), (2, −2)를 지나는 직선의 식을 구하세요. // Find the line through (−1, 4) and (2, −2).
> {−2 − 4|2 − (−1)} = {−6|3} = −2 :: 기울기부터 // Slope first
> y = -2x + b
> 4 = -2 × (-1) + b → b = 2 :: (−1, 4)를 넣는다 // Put in (−1, 4)
> y = -2x + 2
^ x = 2 를 넣으면 −4 + 2 = −2. 다른 점도 지나요! // x = 2 gives −4 + 2 = −2. The other point fits too!
? 20 cm 양초가 10분에 2 cm씩 탑니다. x분 뒤의 길이 y cm 의 식을 쓰고, 45분 뒤의 길이를 구하세요. // A 20 cm candle burns 2 cm every 10 minutes. Write its length y cm after x minutes, and find it at 45 minutes.
> 2 ÷ 10 = 0.2 :: 1분에 0.2 cm씩 준다 // It loses 0.2 cm a minute
> y = 20 - 0.2x :: 처음 길이에서 뺀다 // Subtract from the starting length
> 20 - 0.2 × 45 = 20 - 9 = 11 :: x = 45 를 넣는다 // Put x = 45
> 11 cm
^ 다 타는 때는 20 = 0.2x, 100분 뒤예요. 45분은 그 전이니 괜찮아요. // It burns out when 20 = 0.2x, at 100 minutes, so 45 is fine.
? y = −3x + 1 과 평행하고 x절편이 2인 직선의 식을 구하세요. // Find the line parallel to y = −3x + 1 with x-intercept 2.
> y = -3x + b :: 평행하면 기울기가 같다 // Parallel lines share a slope
> 0 = -3 × 2 + b :: x절편이 2이면 (2, 0)을 지난다 // An x-intercept of 2 means passing (2, 0)
> b = 6
> y = -3x + 6
! 10분에 2 cm 타면 기울기는 −2이다 :: 1분에 0.2 cm이므로 −0.2 // 2 cm in 10 minutes means slope −2 :: It is 0.2 cm per minute: −0.2
! 점 (1, 5)를 x = 5, y = 1 로 넣는다 :: 앞이 x, 뒤가 y이다 // Put (1, 5) in as x = 5, y = 1 :: x comes first, then y
! x절편이 2이면 b = 2 이다 :: b는 y절편이다. (2, 0)을 넣어 구한다 // An x-intercept of 2 means b = 2 :: b is the y-intercept; put in (2, 0)
& 기울기 −1, y절편 4인 직선은? :: y = −x + 4 // Slope −1 and y-intercept 4? :: y = −x + 4
& (0, 3), (1, 5)를 지나는 직선은? :: y = 2x + 3 // Line through (0, 3) and (1, 5)? :: y = 2x + 3
& 물 5 L에 1분마다 3 L씩 넣으면? :: y = 3x + 5 // 5 L of water, adding 3 L a minute? :: y = 3x + 5
* 기울기를 먼저, 그다음 한 점을 넣어 b. // Slope first, then a point to find b.
# 특별한 직선
~ 엘리베이터는 옆으로는 꼼짝 않고 위아래로만 움직여요. 1층 복도는 높이가 변하지 않고 옆으로만 뻗어 있죠. 직선에도 엘리베이터형과 복도형이 있어요. // An elevator never moves sideways, only up and down. A corridor never changes height. Lines come in elevator and corridor types too.
~ 이 둘은 식에 문자가 하나뿐이라 처음 보면 헷갈려요. // Their equations have only one letter, which can be confusing at first.
= x = p 와 y = q // x = p and y = q
@ gr; -2,6,-4,4; V3; p3,2; p3,0; p3,-3 :: x = 3 : 높이가 얼마든 x는 늘 3 → 세로로 선 직선 // x = 3: whatever the height, x is 3 → an upright line
@ gr; -4,5,-4,3; Y-2; p-3,-2; p0,-2; p3,-2 :: y = −2 : x가 얼마든 y는 늘 −2 → 가로로 누운 직선 // y = −2: whatever x is, y is −2 → a flat line
% 식 ; 모양 ; 평행한 축 ; 함수? / x = p ; 세로 ; y축 ; 아니요 (x 하나에 y가 많다) / y = q ; 가로 ; x축 ; 네 (기울기 0) // equation ; shape ; parallel to ; function? / x = p ; upright ; y-axis ; no (one x, many y) / y = q ; flat ; x-axis ; yes (slope 0)
+ "x축에 평행"과 "y축에 수직"은 같은 말이에요. 둘 다 가로로 누운 직선 y = q 예요. // “Parallel to the x-axis” and “perpendicular to the y-axis” mean the same: the flat line y = q.
= 교점은 연립방정식의 해 // A crossing solves a system
+ 두 직선이 만나는 점은 두 식을 모두 참이 되게 해요. 그래서 교점을 구하려면 연립방정식을 풀면 돼요. // The point where two lines cross makes both equations true, so solve the system to find it.
@ gr; -2,6,-1,7; P1,1; P-1,5; p2,3,(2,3) :: y = x + 1 과 y = −x + 5 의 교점 (2, 3) // y = x + 1 and y = −x + 5 cross at (2, 3)
= ax + by + c = 0 을 직선으로 // ax + by + c = 0 as a line
- y가 있는 항만 왼쪽에 남기고 이항해요. // Leave the y term on the left and move the rest.
- y의 계수로 나누어 y = … 꼴로 만들어요. // Divide by the coefficient of y to get y = ….
+ 2x − y + 3 = 0 은 y = 2x + 3, 기울기 2, y절편 3인 직선이에요. y가 없으면 x = p 꼴이 돼요. // 2x − y + 3 = 0 is y = 2x + 3, slope 2 and y-intercept 3. If there is no y, it becomes x = p.
? 점 (3, −2)를 지나고 x축에 평행한 직선의 식을 구하세요. // Find the line through (3, −2) parallel to the x-axis.
> x축에 평행 → 가로 || parallel to the x-axis → flat
> 높이가 늘 −2 || the height is always −2
> y = -2
? 두 직선 y = x + 1, y = −x + 5 의 교점을 구하세요. // Find where y = x + 1 and y = −x + 5 meet.
> x + 1 = -x + 5 :: 교점에서는 두 y가 같다 // At the crossing both y’s are equal
> 2x = 4 → x = 2
> y = 2 + 1 = 3
> (2, 3)
? 네 직선 x = 1, x = 4, y = 0, y = 5 로 둘러싸인 넓이를 구하세요. // Find the area enclosed by x = 1, x = 4, y = 0 and y = 5.
> 가로 = 4 - 1 = 3 || width = 4 - 1 = 3
> 세로 = 5 - 0 = 5 || height = 5 - 0 = 5
> 3 × 5 = 15
? 두 직선 y = x + 2, y = −2x + 8 과 x축으로 둘러싸인 삼각형의 넓이를 구하세요. // Find the area of the triangle formed by y = x + 2, y = −2x + 8 and the x-axis.
@ gr; -3,5,-1,6; P1,2; P-2,8; p-2,0,−2; p4,0,4; p2,4,(2,4)
> x + 2 = -2x + 8 → x = 2 :: 두 직선의 교점 // Where the lines cross
> y = 2 + 2 = 4 :: 교점의 높이가 삼각형의 높이 // Its height is the triangle’s height
> 0 = x + 2 → x = -2,  0 = -2x + 8 → x = 4 :: 두 x절편 // The two x-intercepts
> 밑변 = 4 - (-2) = 6 || base = 4 - (-2) = 6
> {1|2} × 6 × 4 = 12
! x = 3 은 가로로 누운 직선이다 :: x가 늘 3이므로 세로로 선다 // x = 3 is a flat line :: x is always 3, so it is upright
! y축에 평행한 직선은 y = q 이다 :: 세로이므로 x = p 이다 // Parallel to the y-axis means y = q :: That is upright: x = p
! x = 3 의 기울기는 0이다 :: 옆으로 가지 않으므로 기울기를 정할 수 없다. 0은 y = q // x = 3 has slope 0 :: It never goes across, so it has no slope; slope 0 is y = q
& y축의 식은? :: x = 0 // Equation of the y-axis? :: x = 0
& (5, 1), (5, 7)을 지나는 직선은? :: x = 5 // Line through (5, 1) and (5, 7)? :: x = 5
& y = 3 과 x = −1 의 교점은? :: (−1, 3) // Where do y = 3 and x = −1 meet? :: (−1, 3)
* x = p 는 세로, y = q 는 가로. 교점은 연립방정식의 해. // x = p is upright, y = q is flat. A crossing is the solution of the system.`;
})(typeof window !== 'undefined' ? window : globalThis);
