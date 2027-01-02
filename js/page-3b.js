/* 중3 핵심 정리 페이지 (3~4단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.g3u3 = `
# 이차방정식
~ 가로가 세로보다 3 m 긴 텃밭을 만들려고 해요. 넓이는 꼭 40 m^2. 세로를 x라 하면 x(x + 3) = 40. 어라, x가 두 번 곱해졌네? // You want a garden 3 m longer than it is wide, with area exactly 40 m^2. With width x: x(x + 3) = 40. Look, x is multiplied by itself!
~ 이렇게 x^2이 나타나는 방정식이 이차방정식. 넓이와 던진 공, 다리의 모양이 모두 이 안에 있어요. // An equation with x^2 is quadratic. Areas, thrown balls and bridges all live here.
= 이차방정식인지 가려내기 // Is it quadratic?
$ ax^2 + bx + c = 0  (a ≠ 0)
- 괄호를 풀고 모두 왼쪽으로 옮겨요. // Expand and move everything to the left.
- 동류항을 정리해요. // Collect like terms.
- x^2 이 살아남았으면 이차방정식이에요. // If x^2 survives, it is quadratic.
% 식 ; 정리하면 ; 이차방정식? / x^2 = 9 ; x^2 − 9 = 0 ; 예 / x(x + 2) = x^2 + 5 ; 2x − 5 = 0 ; 아니요 / (x + 1)^2 = 2x ; x^2 + 1 = 0 ; 예 // equation ; tidied ; quadratic? / x^2 = 9 ; x^2 − 9 = 0 ; yes / x(x + 2) = x^2 + 5 ; 2x − 5 = 0 ; no / (x + 1)^2 = 2x ; x^2 + 1 = 0 ; yes
= 해(근)란 // What a root is
+ 넣었을 때 등식을 참으로 만드는 x의 값이에요. 이차방정식의 해는 많아야 두 개예요. // A value of x that makes the equation true. A quadratic has at most two.
@ tb; x,0,1,2,3,4/식의 값//value,6,2,0,0,2 :: 하나씩 넣어 보면 x = 2, x = 3 에서 0 // Try values: it is 0 at x = 2 and x = 3
= 해가 주어지면 넣기 // Given a root, put it in
+ "x = 2가 해이다"라는 말은 "x에 2를 넣으면 참이다"라는 말이에요. 넣기만 하면 모르는 계수가 나와요. // “x = 2 is a root” means the equation is true at x = 2. Put it in and the unknown coefficient appears.
? x(x + 2) = x^2 + 5 는 이차방정식일까요? // Is x(x + 2) = x^2 + 5 quadratic?
> x^2 + 2x = x^2 + 5 :: 괄호를 푼다 // Expand
> 2x - 5 = 0 :: x^2 이 지워진다 // x^2 cancels
> 아니다. 일차방정식이다 || No, it is linear
? x = 2 가 x^2 + ax − 10 = 0 의 해일 때 a는? // x = 2 is a root of x^2 + ax − 10 = 0. Find a.
> 4 + 2a - 10 = 0 :: x에 2를 넣는다 // Put 2 for x
> 2a = 6
> a = 3
? 위 식의 다른 한 해는? // What is the other root?
> x^2 + 3x - 10 = 0 :: a = 3 을 넣는다 // With a = 3
> (x + 5)(x - 2) = 0
> x = -5
? x = p 가 x^2 − 4x + 1 = 0 의 해일 때 p + {1|p} 의 값은? // If x = p is a root of x^2 − 4x + 1 = 0, find p + {1|p}.
> p^2 - 4p + 1 = 0 :: 해를 넣는다 // Put the root in
> p - 4 + {1|p} = 0 :: 양쪽을 p로 나눈다. p = 0 이면 1 = 0 이 되니 p는 0이 아니다 // Divide by p, which is not 0 since 1 ≠ 0
> p + {1|p} = 4 :: p를 직접 구하지 않아도 된다! // No need to find p itself!
! x^2이 보이면 무조건 이차방정식이다 :: 정리했을 때 남아 있어야 한다 // Any equation showing x^2 is quadratic :: It must survive the tidying
! ax^2 + x − 1 = 0 은 언제나 이차방정식이다 :: a = 0 이면 일차방정식 // ax^2 + x − 1 = 0 is always quadratic :: If a = 0 it is linear
! x^2 = 9 의 해는 3뿐이다 :: −3도 해이다 // x^2 = 9 has only the root 3 :: −3 works too
& x = −1이 x^2 + 3x + k = 0의 해이면 k는? :: 2 // x = −1 is a root of x^2 + 3x + k = 0. k? :: 2
& (x − 1)(x + 1) = x^2 + x는 이차방정식? :: 아니다. x = −1 // Is (x − 1)(x + 1) = x^2 + x quadratic? :: No: x = −1
& x^2 − x − 6 = 0의 해는 1, 2, 3 중에서? :: 3 // Which of 1, 2, 3 is a root of x^2 − x − 6 = 0? :: 3
* 모두 왼쪽으로 옮겨 x^2이 남으면 이차방정식. 해는 넣으면 참. // Move all to the left: if x^2 survives it is quadratic. A root makes it true.
# 푸는 방법 고르기
~ 못을 박을 땐 망치, 나사를 조일 땐 드라이버! 이차방정식도 도구를 잘 고르면 3초, 잘못 고르면 3분이에요. // A hammer for nails, a screwdriver for screws! Pick the right tool and a quadratic takes three seconds instead of three minutes.
~ 도구는 세 개. 식의 생김새만 보면 바로 고를 수 있어요. // There are three tools, and the look of the equation tells you which.
= 도구 상자 // The toolbox
% 생김새 ; 도구 ; 예 / 인수분해가 된다 ; AB = 0 이면 A = 0 또는 B = 0 ; (x − 2)(x − 3) = 0 / (x − p)^2 = q ; 제곱근 ; (x − 1)^2 = 7 / 둘 다 안 된다 ; 근의 공식 ; x^2 + 3x + 1 = 0 // looks like ; tool ; example / it factors ; if AB = 0 then A = 0 or B = 0 ; (x − 2)(x − 3) = 0 / (x − p)^2 = q ; square roots ; (x − 1)^2 = 7 / neither ; the formula ; x^2 + 3x + 1 = 0
= 인수분해로 풀기 // By factoring
$ (x − 2)(x − 3) = 0 → x = 2 또는 x = 3 // (x − 2)(x − 3) = 0 → x = 2 or x = 3
@ gr; -1,6,-1.5,6; P1,-5,6; p2,0,2; p3,0,3 :: 곱이 0이 되는 곳에서 그래프가 x축과 만난다 // The graph meets the x-axis where the product is 0
+ 오른쪽이 반드시 0이어야 해요! (x − 2)(x − 3) = 6 에서는 이 방법을 쓸 수 없어요. // The right side must be 0! This does not work on (x − 2)(x − 3) = 6.
= 제곱근으로 풀기 // By square roots
$ (x − p)^2 = q → x = p ± √(q)  (q ≥ 0)
+ q > 0 이면 해 두 개, q = 0 이면 한 개(중근), q < 0 이면 해가 없어요. // q > 0 gives two roots, q = 0 one (a double root), q < 0 none.
= 절대로 x로 나누지 않기 // Never divide by x
- x^2 = 4x 의 양쪽을 x로 나누면 x = 4 만 남아요. // Divide x^2 = 4x by x and only x = 4 is left.
- 하지만 x = 0 을 넣어도 0 = 0, 참이에요! // But x = 0 gives 0 = 0, also true!
- x가 0일 수도 있으니 나누지 말고 옮겨서 묶어요. // x might be 0, so move it across and factor instead.
? x^2 − 5x + 6 = 0 을 푸세요. // Solve x^2 − 5x + 6 = 0.
> (x - 2)(x - 3) = 0 :: 곱 6, 합 −5 // Product 6, sum −5
> x = 2 또는 x = 3 || x = 2 or x = 3
? (x − 1)^2 = 7 을 푸세요. // Solve (x − 1)^2 = 7.
> x - 1 = ±√(7) :: 제곱해서 7이 되는 수는 두 개 // Two numbers square to 7
> x = 1 ± √(7)
? x^2 = 4x 를 푸세요. // Solve x^2 = 4x.
> x^2 - 4x = 0 :: 나누지 않고 옮긴다 // Move, do not divide
> x(x - 4) = 0
> x = 0 또는 x = 4 || x = 0 or x = 4
? (x + 1)(x − 4) = 6 을 푸세요. // Solve (x + 1)(x − 4) = 6.
> x^2 - 3x - 4 = 6 :: 오른쪽이 0이 아니므로 먼저 푼다 // The right side is not 0, so expand first
> x^2 - 3x - 10 = 0
> (x - 5)(x + 2) = 0
> x = 5 또는 x = -2 || x = 5 or x = -2
^ 6 × 1 = 6, (−1) × (−6) = 6. 둘 다 맞아요! // 6 × 1 = 6 and (−1) × (−6) = 6. Both work!
! (x + 1)(x − 4) = 6 → x + 1 = 6 또는 x − 4 = 6 :: 오른쪽이 0일 때만 나눌 수 있다 // (x + 1)(x − 4) = 6 → x + 1 = 6 or x − 4 = 6 :: Only when the right side is 0
! x^2 = 4x → x = 4 :: x = 0 을 잃어버렸다 // x^2 = 4x → x = 4 :: The root x = 0 is lost
! (x − 2)(x + 3) = 0 → x = −2, 3 :: 0이 되는 값은 2와 −3 // (x − 2)(x + 3) = 0 → x = −2, 3 :: The zeros are 2 and −3
& x^2 − 16 = 0은? :: x = ±4 // x^2 − 16 = 0? :: x = ±4
& 3x^2 = 15는? :: x = ±√(5) // 3x^2 = 15? :: x = ±√(5)
& x^2 + 4x − 12 = 0은? :: x = −6, 2 // x^2 + 4x − 12 = 0? :: x = −6, 2
* 인수분해 → 제곱근 → 근의 공식 순서로 고른다. x로 나누지 않는다. // Try factoring, then roots, then the formula. Never divide by x.
# 완전제곱식 만들기
~ 인수분해가 안 되는 x^2 + 6x + 2 = 0. 포기? 아니요! 없으면 만들면 돼요. 빠진 귀퉁이 조각을 직접 끼워 넣어 정사각형을 만드는 거예요. // x^2 + 6x + 2 = 0 will not factor. Give up? No! If there is no square, build one by adding the missing corner.
~ 이 기술을 익히면 근의 공식도 스스로 만들 수 있어요. // Master this and you can build the quadratic formula yourself.
= 그림으로 보기 // In a picture
@ tb; ×,x,3/x,x^2,3x/3,3x,9 :: x^2 + 6x 는 귀퉁이 9가 빠진 정사각형 // x^2 + 6x is a square missing its corner 9
$ x^2 + 6x + 9 = (x + 3)^2
= 다섯 단계 // Five steps
- x^2 의 계수가 1이 아니면 그 수로 나눠요. // If the x^2 coefficient is not 1, divide by it.
- 상수항을 오른쪽으로 옮겨요. // Move the constant to the right.
- x의 계수의 절반의 제곱을 양쪽에 더해요. // Add the square of half the x coefficient to both sides.
- 왼쪽을 (x + □)^2 으로 묶어요. // Write the left as (x + □)^2.
- 제곱근을 씌워 풀어요. // Take square roots.
= 왜 양쪽에 더할까 // Why both sides?
+ 저울의 한쪽에만 올리면 기울어지니까요. 왼쪽에 9를 끼워 넣었으면 오른쪽에도 9를 올려야 같아요. // Adding to one pan tips the scale. If 9 goes on the left, 9 goes on the right.
% 식 ; 절반의 제곱 ; 완전제곱식 / x^2 + 6x = −2 ; 3^2 = 9 ; (x + 3)^2 = 7 / x^2 − 8x = 9 ; (−4)^2 = 16 ; (x − 4)^2 = 25 / x^2 + 3x = 1 ; ({3|2})^2 = {9|4} ; (x + {3|2})^2 = {13|4} // equation ; half squared ; as a square / x^2 + 6x = −2 ; 3^2 = 9 ; (x + 3)^2 = 7 / x^2 − 8x = 9 ; (−4)^2 = 16 ; (x − 4)^2 = 25 / x^2 + 3x = 1 ; ({3|2})^2 = {9|4} ; (x + {3|2})^2 = {13|4}
? x^2 + 6x + 2 = 0 을 푸세요. // Solve x^2 + 6x + 2 = 0.
> x^2 + 6x = -2
> x^2 + 6x + 9 = -2 + 9 :: 6의 절반 3, 제곱 9 // Half of 6 is 3, squared 9
> (x + 3)^2 = 7
> x = -3 ± √(7)
? x^2 − 8x = 9 를 완전제곱식으로 푸세요. // Solve x^2 − 8x = 9 by completing the square.
> x^2 - 8x + 16 = 9 + 16
> (x - 4)^2 = 25
> x - 4 = ±5
> x = 9 또는 x = -1 || x = 9 or x = -1
? 2x^2 − 4x − 3 = 0 을 푸세요. // Solve 2x^2 − 4x − 3 = 0.
> x^2 - 2x = {3|2} :: 2로 나누고 옮긴다 // Divide by 2 and move
> x^2 - 2x + 1 = {3|2} + 1 = {5|2}
> (x - 1)^2 = {5|2}
> x = 1 ± √({5|2}) = 1 ± {√(10)|2} :: 유리화한다 // Rationalize
? x^2 + ax + b = 0 을 (x − 2)^2 = 3 으로 고쳤습니다. a와 b는? // x^2 + ax + b = 0 was rewritten as (x − 2)^2 = 3. Find a and b.
> x^2 - 4x + 4 = 3 :: 거꾸로 전개한다 // Expand back
> x^2 - 4x + 1 = 0
> a = -4, b = 1
! 왼쪽에만 9를 더한다 :: 양쪽에 똑같이 더해야 한다 // Add 9 on the left only :: Add the same to both sides
! 2x^2 − 4x 에서 바로 절반의 제곱 4를 더한다 :: 먼저 2로 나눈다 // Add 4 straight to 2x^2 − 4x :: Divide by 2 first
! (x + 3)^2 = 7 → x + 3 = √(7) :: ±를 빠뜨리면 해 하나를 잃는다 // (x + 3)^2 = 7 → x + 3 = √(7) :: Forgetting ± loses a root
& x^2 + 10x에 더할 수는? :: 25 // What to add to x^2 + 10x? :: 25
& x^2 − 2x = 4는? :: (x − 1)^2 = 5, x = 1 ± √(5) // x^2 − 2x = 4? :: (x − 1)^2 = 5, x = 1 ± √(5)
& x^2 + x에 더할 수는? :: {1|4} // What to add to x^2 + x? :: {1|4}
* 절반의 제곱을 양쪽에 더하면 정사각형이 된다. // Add half-squared to both sides and you have a square.
# 근의 공식
~ 어떤 이차방정식이든 a, b, c만 넣으면 답이 나오는 만능 열쇠가 있어요. 인수분해가 안 돼도, 소수가 섞여도 문제없어요! // There is a master key: put in a, b, c and out come the roots, even when nothing factors.
~ 외우기만 하지 말고 "완전제곱식을 미리 다 풀어 둔 결과"라고 생각하면 잊지 않아요. // Think of it as completing the square done in advance, and you will not forget it.
= 만능 열쇠 // The master key
$ x = {−b ± √(b^2 − 4ac)|2a}
+ 분수의 가로줄은 −b와 √ 전체 아래에 쭉 이어져 있어요. −b만 따로 떼어 놓으면 틀려요. // The bar runs under everything: both −b and the root. Leaving −b out of it is wrong.
= 안전하게 쓰는 순서 // Using it safely
- = 0 꼴로 만들고 a, b, c를 부호까지 적어요. // Make it = 0 and write a, b, c with signs.
- √ 안의 b^2 − 4ac 를 먼저 따로 계산해요. // Work out b^2 − 4ac by itself first.
- 넣고, √ 를 간단히 하고, 약분해요. // Substitute, simplify the root and cancel.
% 식 ; a, b, c ; b^2 − 4ac / x^2 + 3x + 1 = 0 ; 1, 3, 1 ; 9 − 4 = 5 / 2x^2 − 5x + 1 = 0 ; 2, −5, 1 ; 25 − 8 = 17 / 3x^2 + x − 2 = 0 ; 3, 1, −2 ; 1 + 24 = 25 // equation ; a, b, c ; b^2 − 4ac / x^2 + 3x + 1 = 0 ; 1, 3, 1 ; 9 − 4 = 5 / 2x^2 − 5x + 1 = 0 ; 2, −5, 1 ; 25 − 8 = 17 / 3x^2 + x − 2 = 0 ; 3, 1, −2 ; 1 + 24 = 25
= x의 계수가 짝수일 때 // When b is even
$ b = 2b′ → x = {−b′ ± √(b′^2 − ac)|a}
+ 4도 2도 사라져 숫자가 작아져요. x^2 − 4x − 1 = 0 이면 b′ = −2. // The 4 and the 2 disappear and the numbers shrink. For x^2 − 4x − 1 = 0, b′ = −2.
@ gr; -4,1,-2,4; P1,3,1; p-2.618,0; p-0.382,0 :: x^2 + 3x + 1 = 0 의 두 근은 그래프가 x축과 만나는 곳 // The roots of x^2 + 3x + 1 = 0 are where the graph meets the x-axis
? x^2 + 3x + 1 = 0 을 푸세요. // Solve x^2 + 3x + 1 = 0.
> a = 1, b = 3, c = 1
> b^2 - 4ac = 9 - 4 = 5
> x = {-3 ± √(5)|2}
? 2x^2 − 5x + 1 = 0 을 푸세요. // Solve 2x^2 − 5x + 1 = 0.
> a = 2, b = -5, c = 1
> b^2 - 4ac = 25 - 8 = 17
> x = {5 ± √(17)|4} :: −b = 5, 2a = 4
? x^2 − 4x − 1 = 0 을 푸세요. // Solve x^2 − 4x − 1 = 0.
> b′ = -2 :: 짝수이므로 짧은 공식 // Even, so use the short form
> x = {2 ± √(4 + 1)|1}
> x = 2 ± √(5)
? 0.2x^2 − 0.6x + 0.1 = 0 을 푸세요. // Solve 0.2x^2 − 0.6x + 0.1 = 0.
> 2x^2 - 6x + 1 = 0 :: 양쪽에 10을 곱한다 // Multiply by 10
> b′ = -3 → x = {3 ± √(9 - 2)|2}
> x = {3 ± √(7)|2}
! x = −b ± {√(b^2 − 4ac)|2a} :: −b도 2a로 나누어야 한다 // x = −b ± {√(b^2 − 4ac)|2a} :: −b is divided by 2a too
! b = −5 이면 −b = −5 :: −(−5) = 5 // b = −5, so −b = −5 :: −(−5) = 5
! {4 ± 2√(3)|2} = 4 ± √(3) :: 두 항을 모두 나눈다. 2 ± √(3) // {4 ± 2√(3)|2} = 4 ± √(3) :: Divide both terms: 2 ± √(3)
& x^2 + 5x + 2 = 0은? :: x = {−5 ± √(17)|2} // x^2 + 5x + 2 = 0? :: x = {−5 ± √(17)|2}
& x^2 − 6x + 4 = 0은? :: x = 3 ± √(5) // x^2 − 6x + 4 = 0? :: x = 3 ± √(5)
& 3x^2 + x − 2 = 0은? :: x = {2|3}, −1 // 3x^2 + x − 2 = 0? :: x = {2|3}, −1
* a, b, c를 부호까지 적고 b^2 − 4ac부터 계산한다. // Write a, b, c with signs and start with b^2 − 4ac.
# 근의 개수
~ 봉투를 열지 않고 안에 편지가 몇 장 있는지 아는 방법? 이차방정식에는 있어요. b^2 − 4ac 만 계산하면 풀지 않고도 해의 개수를 알아요! // Can you count the letters without opening the envelope? With quadratics, yes: b^2 − 4ac tells the number of roots without solving!
~ 비밀은 근의 공식의 √ 안에 숨어 있어요. // The secret hides under the root in the formula.
= √ 안을 보면 // Look under the root
% b^2 − 4ac ; 근의 개수 ; 그래프와 x축 / 양수 ; 2개 ; 두 번 만난다 / 0 ; 1개 (중근) ; 살짝 닿는다 / 음수 ; 0개 ; 만나지 않는다 // b^2 − 4ac ; number of roots ; graph and x-axis / positive ; 2 ; cross twice / 0 ; 1 (double) ; just touch / negative ; 0 ; never meet
@ gr; -3,5,-2,7; P1,-2,-1; P1,-2,1; P1,-2,3 :: 아래부터 두 번, 한 번, 만나지 않음 // From the bottom: twice, once, never
+ ± 뒤가 0이면 더해도 빼도 같아서 하나로 겹치고, 음수면 제곱근이 없어서 해도 없어요. // If the part after ± is 0, adding and subtracting agree; if it is negative there is no root at all.
= 중근은 완전제곱식 // Double root = perfect square
$ b^2 − 4ac = 0 ⇄ (완전제곱식) = 0 // b^2 − 4ac = 0 ⇄ (perfect square) = 0
+ "중근을 가진다"는 말이 나오면 b^2 − 4ac = 0 이라는 식을 하나 얻은 거예요. // “Has a double root” hands you the equation b^2 − 4ac = 0.
= 빠르게 알아보기 // A quick look
- a와 c의 부호가 다르면 −4ac가 양수라 언제나 해가 2개예요. // If a and c have opposite signs, −4ac is positive: always 2 roots.
- 부호가 같으면 b^2과 4ac의 크기를 견주어요. // If the signs agree, compare b^2 with 4ac.
- b가 짝수면 b′^2 − ac 의 부호만 봐도 돼요. // If b is even, the sign of b′^2 − ac is enough.
? x^2 + 2x + 5 = 0 의 근의 개수는? // How many roots has x^2 + 2x + 5 = 0?
> 2^2 - 4 × 1 × 5 = -16
> 0개 || none :: 음수의 제곱근은 없다 // A negative has no square root
? x^2 − 6x + 9 = 0 의 근의 개수는? // How many roots has x^2 − 6x + 9 = 0?
> 36 - 36 = 0
> 1개 (중근 x = 3) || 1 (double root x = 3) :: (x − 3)^2 = 0
? x^2 − 4x + k = 0 이 중근을 가질 때 k는? // x^2 − 4x + k = 0 has a double root. Find k.
> 16 - 4k = 0
> k = 4 :: (x − 2)^2 = 0
? x^2 + 6x + m = 0 이 서로 다른 두 근을 가질 때 자연수 m은 몇 개일까요? // x^2 + 6x + m = 0 has two different roots. How many natural numbers can m be?
> 36 - 4m > 0
> m < 9
> 1, 2, …, 8 → 8개 || 1, 2, …, 8 → 8 of them :: m = 9 는 중근이라 뺀다 // m = 9 gives a double root, so exclude it
! 중근이면 근이 0개이다 :: 겹쳐서 1개이다 // A double root means none :: It means one, counted twice
! x^2 − 3x − 1 = 0: 9 − 4 = 5 :: c = −1 이므로 9 + 4 = 13 // x^2 − 3x − 1 = 0: 9 − 4 = 5 :: c = −1, so 9 + 4 = 13
! b^2 − 4ac = 16 이므로 근이 16개 :: 크기가 아니라 부호를 본다 // b^2 − 4ac = 16 means 16 roots :: Look at its sign, not its size
& 2x^2 + x − 5 = 0은? :: 부호가 달라 2개 // 2x^2 + x − 5 = 0? :: Opposite signs: 2
& x^2 + x + 1 = 0은? :: 1 − 4 = −3, 0개 // x^2 + x + 1 = 0? :: 1 − 4 = −3, none
& x^2 + kx + 25 = 0이 중근이면 k는? :: ±10 // x^2 + kx + 25 = 0 has a double root. k? :: ±10
* b^2 − 4ac: 양수 2개, 0이면 1개, 음수면 0개. // b^2 − 4ac: positive 2, zero 1, negative none.
# 활용
~ 분수에서 솟은 물방울, 농구공, 불꽃놀이. 하늘로 던져진 모든 것은 이차식을 따라 날아요. 언제 땅에 떨어질지도 계산할 수 있어요! // Fountain drops, basketballs, fireworks: everything thrown follows a quadratic. You can even compute when it lands!
~ 답이 두 개 나왔을 때 "어느 것이 진짜일까?"를 가리는 것이 마지막 관문이에요. // When two answers appear, deciding which one is real is the last hurdle.
= 다섯 단계 // Five steps
- 구하는 것을 x로 놓아요. 단위도 적어요. // Call the unknown x, with its unit.
- 문장을 식으로 옮겨요. // Turn the sentence into an equation.
- 정리해서 풀어요. // Tidy up and solve.
- 조건에 맞는 것만 골라요. 길이 > 0, 개수는 자연수 // Keep only what fits: lengths positive, counts whole.
- 처음 문장에 넣어 확인해요. // Check in the original sentence.
= 자주 나오는 식 // Common set-ups
% 문제 ; 놓는 방법 / 연속한 두 자연수 ; x, x + 1 / 연속한 세 자연수 ; x − 1, x, x + 1 / 연속한 두 짝수 ; x, x + 2 / 둘레가 20인 직사각형 ; x, 10 − x / n각형의 대각선 ; {n(n − 3)|2} // problem ; set-up / two consecutive numbers ; x, x + 1 / three consecutive numbers ; x − 1, x, x + 1 / two consecutive even numbers ; x, x + 2 / rectangle of perimeter 20 ; x, 10 − x / diagonals of an n-gon ; {n(n − 3)|2}
= 던진 물체 // Thrown objects
@ gr; -0.5,4.8,-3,23; P-5,20,0; p1,15,15 m; p3,15; p4,0,4 :: 높이 20t − 5t^2 : 같은 높이 15 m를 두 번 지난다 // Height 20t − 5t^2: it passes 15 m twice
+ 올라갈 때 한 번, 내려올 때 한 번! 그래서 "높이가 15 m인 때"는 답이 두 개 모두 맞아요. // Once going up, once coming down! So “when is it at 15 m” truly has two answers.
? 연속한 두 자연수의 곱이 56입니다. 두 수는? // Two consecutive natural numbers have product 56. Find them.
> x(x + 1) = 56
> x^2 + x - 56 = 0
> (x + 8)(x - 7) = 0 → x = 7 :: 자연수이므로 −8은 버린다 // Natural, so drop −8
> 7, 8
? 가로가 세로보다 3 긴 직사각형의 넓이가 40입니다. 세로는? // A rectangle is 3 longer than wide with area 40. Find the width.
> x(x + 3) = 40
> x^2 + 3x - 40 = 0
> (x + 8)(x - 5) = 0
> 5 :: 길이는 양수 // Lengths are positive
? 공을 던진 지 t초 뒤 높이가 20t − 5t^2 (m)입니다. 땅에 떨어지는 때는? // A ball is 20t − 5t^2 metres high after t seconds. When does it land?
> 20t - 5t^2 = 0 :: 땅은 높이 0 // The ground is height 0
> 5t(4 - t) = 0 → t = 0, 4
> 4초 뒤 || after 4 seconds :: t = 0 은 던지는 순간 // t = 0 is the throw itself
? 가로 20 m, 세로 14 m인 땅에 폭이 일정한 길을 가로와 세로로 하나씩 냈더니 남은 땅이 216 m^2 입니다. 길의 폭은? // A 20 m by 14 m plot has one path across and one down, equally wide. The rest is 216 m^2. How wide is the path?
> 길을 가장자리로 밀면 남은 땅은 (20 - x)(14 - x) || slide the paths to the edge: the rest is (20 - x)(14 - x)
> 280 - 34x + x^2 = 216
> x^2 - 34x + 64 = 0
> (x - 2)(x - 32) = 0
> 2 m :: 32는 땅보다 넓으므로 버린다 // 32 is wider than the plot
! 해 두 개를 모두 답으로 쓴다 :: 길이, 개수, 나이는 조건에 맞는 것만 // Give both roots :: Keep only what fits lengths, counts or ages
! 음수는 언제나 버린다 :: "연속한 두 정수"라면 음수도 답이다 // Always drop negatives :: For consecutive integers, negatives count
! 길의 넓이를 20x + 14x 로 뺀다 :: 겹친 x^2을 두 번 뺀 것이다 // Subtract the paths as 20x + 14x :: That removes the crossing x^2 twice
& 연속한 두 짝수의 곱이 48이면? :: 6, 8 // Consecutive even numbers with product 48? :: 6, 8
& 대각선이 20개인 다각형은? :: 팔각형 // Polygon with 20 diagonals? :: An octagon
& 둘레 20, 넓이 24인 직사각형은? :: 4와 6 // Rectangle of perimeter 20 and area 24? :: 4 by 6
* 식을 세우고, 풀고, 마지막에 조건에 맞는 것만 고른다. // Set up, solve, and keep only what fits.`;

  W.g3u4 = `
# y = ax^2
~ 농구공이 그리는 길, 분수의 물줄기, 위성 안테나의 오목한 접시. 모두 같은 곡선이에요. 이름은 포물선, "물건을 던진 선"이라는 뜻! // A basketball’s path, a fountain’s jet, the dish of a satellite antenna: all the same curve, the parabola.
~ 그중 가장 단순한 것이 y = ax^2. 여기서 시작하면 모든 이차함수가 풀려요. // The simplest is y = ax^2, and every other quadratic grows from it.
= 표로 그리기 // From a table
@ tb; x,−2,−1,0,1,2/x^2,4,1,0,1,4/2x^2,8,2,0,2,8 :: 좌우가 똑같다. (−2)^2 = 2^2 이므로 // Left and right match because (−2)^2 = 2^2
@ gr; -4,4,-6,7; P1,0,0; P3,0,0; P-1,0,0 :: 파랑 y = x^2, 빨강 y = 3x^2, 초록 y = −x^2 // Blue y = x^2, red y = 3x^2, green y = −x^2
= a가 정하는 것 // What a decides
% a ; 모양 / a > 0 ; 아래로 볼록 (그릇) / a < 0 ; 위로 볼록 (언덕) / ∣a∣가 크다 ; 폭이 좁다 / ∣a∣가 작다 ; 폭이 넓다 / a와 −a ; x축에 대해 대칭 // a ; shape / a > 0 ; opens up (bowl) / a < 0 ; opens down (hill) / large ∣a∣ ; narrow / small ∣a∣ ; wide / a and −a ; mirror images in the x-axis
+ 왜 a가 크면 좁아질까요? 같은 x에서 높이가 a배로 솟으니까 가파르게 올라가 홀쭉해 보이는 거예요. // Why does a larger a look narrower? At each x the height is a times as great, so the curve climbs steeply.
= 늘 같은 것 // What never changes
- 꼭짓점은 원점 (0, 0) // The vertex is (0, 0)
- 축은 y축 (x = 0) // The axis is the y-axis (x = 0)
- a > 0 이면 x < 0 에서 내려가고 x > 0 에서 올라가요. // If a > 0 it falls for x < 0 and rises for x > 0.
? y = 2x^2 위에 있고 x = −3 인 점은? // Which point of y = 2x^2 has x = −3?
> 2 × (-3)^2 = 2 × 9 = 18 :: 제곱을 먼저 // Square first
> (-3, 18)
? y = x^2, y = 3x^2, y = {1|2}x^2 중 폭이 가장 좁은 것은? // Which of y = x^2, y = 3x^2, y = {1|2}x^2 is narrowest?
> ∣a∣ = 1, 3, {1|2}
> y = 3x^2 :: 절댓값이 가장 크다 // Largest absolute value
? y = ax^2 이 점 (2, −8)을 지날 때 a는? // y = ax^2 passes through (2, −8). Find a.
> -8 = a × 2^2 = 4a :: 점을 넣는다 // Put the point in
> a = -2
? y = x^2 위의 두 점 A, B는 y좌표가 9로 같고, 원점 O와 삼각형을 이룹니다. △OAB의 넓이는? // Points A and B on y = x^2 both have y = 9. Find the area of △OAB.
@ gr; -5,5,-1,11; P1,0,0; G-3,9,3,9; G0,0,3,9; G0,0,-3,9; p3,9,B; p-3,9,A
> x^2 = 9 → x = 3, -3
> 밑변 AB = 3 - (-3) = 6, 높이 9 || base AB = 3 - (-3) = 6, height 9
> {1|2} × 6 × 9 = 27
! y = 2x^2 에서 x = −3 → (−6)^2 = 36 :: 제곱을 먼저 한다. 2 × 9 = 18 // y = 2x^2 at x = −3: (−6)^2 = 36 :: Square first: 2 × 9 = 18
! a = −5 는 a = 2 보다 폭이 넓다 :: 절댓값으로 비교한다. −5가 더 좁다 // a = −5 is wider than a = 2 :: Compare absolute values: −5 is narrower
! 그래프를 꺾은선처럼 잇는다 :: 매끄러운 곡선이다 // Join the points with straight segments :: It is a smooth curve
& y = −x^2은 어느 쪽으로 볼록? :: 위로 // y = −x^2 opens? :: Down
& y = {1|3}x^2에서 x = 6이면? :: 12 // y = {1|3}x^2 at x = 6? :: 12
& y = 4x^2과 x축 대칭인 것은? :: y = −4x^2 // Mirror of y = 4x^2 in the x-axis? :: y = −4x^2
* 부호는 방향, 절댓값은 폭. 꼭짓점은 원점. // The sign gives the direction, the size gives the width. Vertex at the origin.
# 평행이동
~ 투명 종이에 포물선을 그려 놓고 오른쪽으로 2, 위로 3만큼 밀어 보세요. 모양은 그대로, 자리만 바뀌었죠? // Draw a parabola on tracing paper and slide it 2 right and 3 up. Same shape, new place.
~ 그런데 식을 보면 x + 2 가 아니라 x − 2 예요! 왜 거꾸로일까요? // But the equation says x − 2, not x + 2! Why backwards?
= 옮긴 식 // The shifted equation
$ y = a(x − p)^2 + q → 꼭짓점 (p, q), 축 x = p // y = a(x − p)^2 + q → vertex (p, q), axis x = p
@ gr; -3,5,-1,8; P1,0,0; P1,-4,7; p0,0; p2,3,(2,3); p1.75,3.062 :: 파랑 y = x^2 를 오른쪽 2, 위로 3 옮기면 빨강 // Blue y = x^2 moved 2 right and 3 up gives red
= 왜 x − 2 일까 // Why x − 2?
+ 원래 꼭짓점은 "제곱하는 것이 0"인 곳이에요. 새 꼭짓점 x = 2 에서 0이 되려면 x − 2 여야 해요. 2 − 2 = 0! // The vertex is where the squared part is 0. For that to happen at x = 2 we need x − 2, as 2 − 2 = 0!
% 식 ; 꼭짓점 ; 축 / y = 2x^2 + 3 ; (0, 3) ; x = 0 / y = 2(x − 1)^2 ; (1, 0) ; x = 1 / y = 2(x + 4)^2 − 5 ; (−4, −5) ; x = −4 // equation ; vertex ; axis / y = 2x^2 + 3 ; (0, 3) ; x = 0 / y = 2(x − 1)^2 ; (1, 0) ; x = 1 / y = 2(x + 4)^2 − 5 ; (−4, −5) ; x = −4
= 이미 옮긴 것을 또 옮기기 // Shifting again
- 식을 몰라도 꼭짓점만 옮기면 돼요. // You only need to move the vertex.
- 꼭짓점의 좌표에 이동한 만큼 더해요. // Add the shift to its coordinates.
- a는 절대로 바뀌지 않아요. // a never changes.
? y = (x − 2)^2 + 3 의 꼭짓점은? // Find the vertex of y = (x − 2)^2 + 3.
> x - 2 = 0 → x = 2 :: 괄호가 0이 되는 곳 // Where the bracket is 0
> (2, 3)
? y = −x^2 을 x축으로 −1, y축으로 4만큼 옮긴 식은? // Shift y = −x^2 by −1 along x and 4 along y.
> 꼭짓점 (0, 0) → (-1, 4) || vertex (0, 0) → (-1, 4)
> y = -(x + 1)^2 + 4 :: x − (−1) = x + 1
? y = 2(x + 3)^2 − 5 의 축의 방정식은? // Find the axis of y = 2(x + 3)^2 − 5.
> x + 3 = 0
> x = -3
? y = 3(x − 1)^2 + 2 를 x축으로 2, y축으로 −6만큼 옮긴 그래프가 점 (4, k)를 지날 때 k는? // y = 3(x − 1)^2 + 2 is shifted 2 along x and −6 along y, and passes through (4, k). Find k.
> 꼭짓점 (1, 2) → (3, -4) || vertex (1, 2) → (3, -4)
> y = 3(x - 3)^2 - 4 :: 3은 그대로 // The 3 stays
> k = 3 × 1 - 4 = -1 :: x = 4 를 넣는다 // Put x = 4
! y = (x + 3)^2 의 꼭짓점은 (3, 0) :: 괄호가 0이 되는 x는 −3 // The vertex of y = (x + 3)^2 is (3, 0) :: The bracket is 0 at x = −3
! 위로 3 옮기면 y = (x + 3)^2 :: 위아래는 괄호 밖에. y = x^2 + 3 // Up 3 gives y = (x + 3)^2 :: Up and down go outside: y = x^2 + 3
! 옮기면 폭도 달라진다 :: a가 그대로이므로 모양도 그대로 // Shifting changes the width :: a is the same, so the shape is too
& y = −(x − 5)^2 + 1의 꼭짓점은? :: (5, 1) // Vertex of y = −(x − 5)^2 + 1? :: (5, 1)
& y = x^2을 아래로 7 옮기면? :: y = x^2 − 7 // y = x^2 down 7? :: y = x^2 − 7
& y = (x − 4)^2이 커지기 시작하는 x는? :: x > 4 // Where does y = (x − 4)^2 rise? :: x > 4
* y = a(x − p)^2 + q의 꼭짓점은 (p, q). 괄호를 0으로 만드는 x를 찾는다. // The vertex is (p, q): find the x that makes the bracket 0.
# 일반형을 표준형으로
~ y = 2x^2 − 8x + 5 를 보고 꼭짓점이 어디인지 바로 보이나요? 안 보이죠. 옷을 갈아입혀 y = 2(x − 2)^2 − 3 으로 만들면 (2, −3)이 환히 보여요! // Can you see the vertex of y = 2x^2 − 8x + 5? Not really. Change its clothes to y = 2(x − 2)^2 − 3 and (2, −3) jumps out!
~ 이차방정식에서 쓴 "절반의 제곱"이 여기서 다시 활약해요. // Half-squared, your friend from quadratic equations, returns.
= 두 가지 옷 // Two outfits
% 이름 ; 식 ; 바로 보이는 것 / 일반형 ; y = ax^2 + bx + c ; y절편 c / 표준형 ; y = a(x − p)^2 + q ; 꼭짓점 (p, q)와 축 x = p // name ; equation ; what you see at once / general form ; y = ax^2 + bx + c ; y-intercept c / vertex form ; y = a(x − p)^2 + q ; vertex (p, q) and axis x = p
= 갈아입히는 순서 // Changing outfits
- x^2과 x가 있는 항만 a로 묶어요. 2(x^2 − 4x) + 5 // Factor a out of the x terms only: 2(x^2 − 4x) + 5
- 괄호 안에 절반의 제곱을 더하고 바로 빼요. 2(x^2 − 4x + 4 − 4) + 5 // Inside, add and at once subtract half-squared: 2(x^2 − 4x + 4 − 4) + 5
- 빼 준 수는 a를 곱해 밖으로 내보내요. 2(x − 2)^2 − 8 + 5 // Send the subtracted number out, multiplied by a: 2(x − 2)^2 − 8 + 5
- 상수끼리 정리해요. 2(x − 2)^2 − 3 // Tidy the constants: 2(x − 2)^2 − 3
+ 방정식에서는 양쪽에 더했지만, 함수에서는 한쪽만 있으니 더한 만큼 바로 빼서 값을 지켜요. // In an equation we add to both sides; here there is one side, so we add and subtract to keep the value.
= 축의 지름길 // A shortcut to the axis
$ x = −{b|2a}
@ gr; -1.5,5.5,-4.5,7; P2,-8,5; V2; p2,-3,(2,−3); p0,5 :: y = 2x^2 − 8x + 5 : 축 x = 2, y절편 5 // y = 2x^2 − 8x + 5: axis x = 2, y-intercept 5
+ 축을 구한 뒤 그 x를 식에 넣으면 꼭짓점의 y좌표도 나와요. // Put that x back into the equation to get the y of the vertex.
? y = x^2 − 6x + 11 을 표준형으로 바꾸세요. // Write y = x^2 − 6x + 11 in vertex form.
> y = (x^2 - 6x + 9 - 9) + 11
> y = (x - 3)^2 + 2 :: −9 + 11 = 2
? y = 2x^2 + 8x + 5 를 표준형으로 바꾸세요. // Write y = 2x^2 + 8x + 5 in vertex form.
> y = 2(x^2 + 4x + 4 - 4) + 5
> y = 2(x + 2)^2 - 8 + 5 :: −4에 2를 곱해 나온다 // −4 comes out times 2
> y = 2(x + 2)^2 - 3
? y = −x^2 + 4x + 1 의 꼭짓점은? // Find the vertex of y = −x^2 + 4x + 1.
> y = -(x^2 - 4x + 4 - 4) + 1 :: −로 묶으면 부호가 바뀐다 // Taking out − flips the signs
> y = -(x - 2)^2 + 4 + 1
> (2, 5)
? y = x^2 + 2kx + 3k 의 꼭짓점이 직선 y = 2 위에 있을 때 k의 값은? // The vertex of y = x^2 + 2kx + 3k lies on the line y = 2. Find k.
> y = (x + k)^2 - k^2 + 3k
> -k^2 + 3k = 2 :: 꼭짓점의 y좌표가 2 // The vertex has y = 2
> k^2 - 3k + 2 = 0 → (k - 1)(k - 2) = 0
> k = 1 또는 k = 2 || k = 1 or k = 2
! 2(x^2 + 4x + 4 − 4) + 5 = 2(x + 2)^2 − 4 + 5 :: −4도 2를 곱해 −8로 나온다 // 2(x^2 + 4x + 4 − 4) + 5 = 2(x + 2)^2 − 4 + 5 :: −4 leaves as −8
! −(x^2 + 4x) 로 묶는다 :: −x^2 + 4x = −(x^2 − 4x) // Take out − as −(x^2 + 4x) :: −x^2 + 4x = −(x^2 − 4x)
! 함수의 식을 a로 나눈다 :: y의 식이 달라진다. 나누지 말고 묶는다 // Divide the function by a :: That changes y; factor instead
& y = x^2 + 10x의 꼭짓점은? :: (−5, −25) // Vertex of y = x^2 + 10x? :: (−5, −25)
& y = 3x^2 − 12x + 1의 축은? :: x = 2 // Axis of y = 3x^2 − 12x + 1? :: x = 2
& y = −x^2 − 2x의 꼭짓점은? :: (−1, 1) // Vertex of y = −x^2 − 2x? :: (−1, 1)
* a로 묶고, 절반의 제곱을 더하고 빼고, 나올 때 a를 곱한다. // Factor a, add and subtract half-squared, multiply by a on the way out.
# 축과 만나는 점
~ 돌고래가 물 밖으로 뛰어올랐다가 다시 들어가요. 수면이 x축이라면, 나온 곳과 들어간 곳이 바로 x절편이에요. // A dolphin leaps out and dives back in. If the water is the x-axis, the two splashes are the x-intercepts.
~ 두 곳의 한가운데에서 가장 높이 떠 있었겠죠? // And its highest point was exactly halfway between.
= 넣기만 하면 // Just substitute
% 구하는 것 ; 방법 ; y = x^2 − 2x − 8 / y절편 ; x = 0 ; −8 / x절편 ; y = 0 ; x = −2, 4 // find ; how ; y = x^2 − 2x − 8 / y-intercept ; x = 0 ; −8 / x-intercepts ; y = 0 ; x = −2, 4
@ gr; -4,6,-11,5; P1,-2,-8; V1; p-2,0,−2; p4,0,4; p0,-8; p1,-9 :: 두 x절편의 한가운데가 축 x = 1 // The axis x = 1 is midway between the x-intercepts
= 축은 한가운데 // The axis is in the middle
$ (축) = {(왼쪽 x절편) + (오른쪽 x절편)|2} // axis = {left intercept + right intercept|2}
+ 포물선은 축을 접는 선으로 완벽하게 겹쳐요. 그래서 높이가 같은 두 점의 한가운데도 언제나 축이에요. // A parabola folds perfectly along its axis, so the middle of any two points at equal height is on it.
= 부호 읽기 // Reading the signs
- a: 아래로 볼록이면 +, 위로 볼록이면 − // a: + if it opens up, − if down
- b: 축이 y축의 왼쪽이면 a와 같은 부호, 오른쪽이면 다른 부호 // b: same sign as a if the axis is left of the y-axis, opposite if right
- c: y절편이 0보다 위면 +, 아래면 − // c: + if the y-intercept is above 0, − if below
= x축과 만나는 횟수 // How often it meets the x-axis
+ ax^2 + bx + c = 0 의 근의 개수와 똑같아요. b^2 − 4ac 의 부호로 알 수 있어요. // The same as the number of roots, decided by the sign of b^2 − 4ac.
? y = x^2 − 2x − 8 의 x절편은? // Find the x-intercepts of y = x^2 − 2x − 8.
> x^2 - 2x - 8 = 0 :: y = 0
> (x - 4)(x + 2) = 0
> 4, -2
? 위 그래프의 축은? // What is its axis?
> {4 + (-2)|2} = 1 :: 두 x절편의 한가운데 // Midway between the intercepts
> x = 1
? 위 그래프의 두 x절편 A, B와 y절편 C로 만든 삼각형의 넓이는? // Find the area of the triangle made by its x-intercepts A, B and y-intercept C.
> AB = 4 - (-2) = 6
> C(0, -8) → 높이 8 || C(0, -8) → height 8
> {1|2} × 6 × 8 = 24
? 축이 x = 3 이고 x절편 사이의 거리가 4인 포물선 y = x^2 + bx + c 의 식은? // The parabola y = x^2 + bx + c has axis x = 3 and x-intercepts 4 apart. Find it.
> 축에서 양쪽으로 2씩 → 1, 5 || 2 each side of the axis → 1, 5
> y = (x - 1)(x - 5)
> y = x^2 - 6x + 5
! y절편을 구하려고 y = 0을 넣는다 :: y절편은 x = 0 // Put y = 0 for the y-intercept :: Use x = 0
! 높이는 −8 :: 길이이므로 8 // The height is −8 :: A length: 8
! 모든 포물선은 x축과 두 번 만난다 :: 한 번이거나 만나지 않을 수도 있다 // Every parabola meets the x-axis twice :: It may touch once or never
& y = x^2 − 9의 x절편은? :: ±3 // x-intercepts of y = x^2 − 9? :: ±3
& x절편이 −1, 7이면 축은? :: x = 3 // Intercepts −1 and 7. Axis? :: x = 3
& y = −x^2 + 5x의 y절편은? :: 0 // y-intercept of y = −x^2 + 5x? :: 0
* y절편은 x = 0, x절편은 y = 0, 축은 x절편의 한가운데. // x = 0 for the y-intercept, y = 0 for the x-intercepts, axis in the middle.
# 최댓값과 최솟값
~ 20 m 끈으로 가장 넓은 울타리를 만들려면? 길쭉하게? 네모나게? 직접 다 해 보지 않아도 포물선의 꼭대기가 답을 알려 줘요. // With 20 m of rope, what shape fences the most ground? Long and thin? Square? The top of a parabola tells you.
~ 가장 큰 이익, 가장 적은 비용, 가장 높은 곳. "가장"이 나오면 꼭짓점을 찾으세요! // Biggest profit, lowest cost, greatest height: when you hear “most” or “least”, look for the vertex!
= 꼭짓점이 답 // The vertex is the answer
% y = a(x − p)^2 + q ; 최댓값 ; 최솟값 / a > 0 (그릇) ; 없다 ; q (x = p 일 때) / a < 0 (언덕) ; q (x = p 일 때) ; 없다 // y = a(x − p)^2 + q ; maximum ; minimum / a > 0 (bowl) ; none ; q (at x = p) / a < 0 (hill) ; q (at x = p) ; none
@ gr; -1,7,-2,11; P-1,6,0; p3,9,(3,9) :: y = −x^2 + 6x : x = 3 에서 최댓값 9 // y = −x^2 + 6x: maximum 9 at x = 3
+ 제곱은 아무리 작아도 0이에요. a > 0 이면 a(x − p)^2 이 0일 때 가장 작고, a < 0 이면 0일 때 가장 커요. // A square is at least 0. If a > 0 the smallest a(x − p)^2 is 0; if a < 0 the largest is 0.
= 활용 순서 // In word problems
- 변하는 것을 x로 놓고, 크기를 재려는 것을 y로 놓아요. // Call the changing thing x and the thing you measure y.
- y를 x의 이차식으로 써요. // Write y as a quadratic in x.
- 표준형으로 바꿔 꼭짓점을 읽어요. // Change to vertex form and read the vertex.
- x가 가능한 값인지 확인해요. // Check that x is possible.
? y = 3(x − 1)^2 + 7 의 최솟값은? // Find the minimum of y = 3(x − 1)^2 + 7.
> 3(x - 1)^2 ≥ 0 :: 가장 작아야 0 // At least 0
> 7 :: x = 1 일 때 // At x = 1
? y = −x^2 + 6x 의 최댓값은? // Find the maximum of y = −x^2 + 6x.
> y = -(x^2 - 6x + 9 - 9) = -(x - 3)^2 + 9
> 9 :: x = 3 일 때 // At x = 3
? 둘레가 20인 직사각형의 넓이가 가장 클 때는? // When is the area of a rectangle with perimeter 20 greatest?
> 가로 x, 세로 10 - x || width x, height 10 - x
> y = x(10 - x) = -(x - 5)^2 + 25
> 가로와 세로가 모두 5인 정사각형, 넓이 25 || a 5 by 5 square, area 25
? 한 개에 100원 하는 물건이 하루 200개 팔립니다. 값을 1원 올릴 때마다 1개씩 덜 팔린다면 하루 매출이 가장 큰 값은? // An item at 100 won sells 200 a day. Each 1 won increase loses 1 sale. Which price gives the greatest daily income?
> 매출 y = (100 + x)(200 - x) || income y = (100 + x)(200 - x) :: x원 올렸을 때 // After raising by x won
> = -x^2 + 100x + 20000
> = -(x - 50)^2 + 22500
> 150원 || 150 won :: x = 50, 매출 22500원 // x = 50, income 22500 won
! 최솟값은 x = 1 이다 :: 최솟값은 y의 값. 7 // The minimum is x = 1 :: It is a y value: 7
! a > 0 이면 최댓값도 있다 :: 끝없이 커지므로 없다 // a > 0 has a maximum too :: It grows for ever, so no
! y = −x^2 + 6x = −(x − 3)^2 − 9 :: −(−9) = +9 // y = −x^2 + 6x = −(x − 3)^2 − 9 :: −(−9) = +9
& y = −2(x + 4)^2 − 1의 최댓값은? :: −1 // Maximum of y = −2(x + 4)^2 − 1? :: −1
& y = x^2 − 4x의 최솟값은? :: −4 // Minimum of y = x^2 − 4x? :: −4
& 합이 12인 두 수의 곱의 최댓값은? :: 36 // Greatest product of two numbers with sum 12? :: 36
* 그릇은 최솟값, 언덕은 최댓값. 답은 꼭짓점의 y좌표. // A bowl has a minimum, a hill a maximum: the y of the vertex.
# 식 구하기
~ 발자국 몇 개만 보고 어떤 동물인지 맞히는 탐정처럼, 점 몇 개만 보고 포물선의 식을 알아낼 수 있어요. // A detective names an animal from a few footprints. You can name a parabola from a few points.
~ 어떤 단서가 있는지에 따라 시작하는 식을 골라요. 잘 고르면 계산이 반으로 줄어요! // Choose your starting equation by the clues you have. Choose well and halve the work!
= 단서와 시작하는 식 // Clues and starting points
% 단서 ; 시작하는 식 / 꼭짓점 (p, q) ; y = a(x − p)^2 + q / 축 x = p ; y = a(x − p)^2 + q / x절편 m, n ; y = a(x − m)(x − n) / 세 점 ; y = ax^2 + bx + c // clue ; start with / vertex (p, q) ; y = a(x − p)^2 + q / axis x = p ; y = a(x − p)^2 + q / x-intercepts m, n ; y = a(x − m)(x − n) / three points ; y = ax^2 + bx + c
- 단서에 맞는 식을 골라 써요. // Pick the equation that fits the clue.
- 남은 점을 넣어 모르는 수를 구해요. // Put in the remaining points.
- 구한 식에 주어진 점을 모두 넣어 확인해요. // Check with every given point.
= 점은 몇 개 필요할까 // How many points?
+ 모르는 수의 개수만큼 단서가 필요해요. a, b, c 세 개면 점도 세 개! 꼭짓점은 p와 q를 한꺼번에 알려 주니 점 하나만 더 있으면 돼요. // You need as many clues as unknowns. For a, b, c, three points! A vertex gives both p and q, so one more point is enough.
@ gr; -2,4.5,-1,11; P2,-4,4; p1,2,(1,2); p3,10,(3,10) :: 꼭짓점 (1, 2)와 점 (3, 10) → 포물선은 하나로 정해진다 // Vertex (1, 2) and point (3, 10) fix one parabola
? 꼭짓점 (1, 2), 점 (3, 10)을 지나는 식은? // Find the parabola with vertex (1, 2) through (3, 10).
> y = a(x - 1)^2 + 2
> 10 = 4a + 2 → a = 2 :: (3, 10)을 넣는다 // Put (3, 10) in
> y = 2(x - 1)^2 + 2
? x절편이 −1, 3이고 y절편이 6인 식은? // Find the parabola with x-intercepts −1, 3 and y-intercept 6.
> y = a(x + 1)(x - 3)
> 6 = a × 1 × (-3) → a = -2 :: (0, 6)을 넣는다 // Put (0, 6) in
> y = -2(x + 1)(x - 3)
> y = -2x^2 + 4x + 6 :: 전개한 모양 // Expanded
? 세 점 (0, 1), (1, 4), (−1, 0)을 지나는 식은? // Find the parabola through (0, 1), (1, 4), (−1, 0).
> c = 1 :: (0, 1)부터 넣는다 // Start with (0, 1)
> a + b + 1 = 4,  a - b + 1 = 0
> 2a + 2 = 4 → a = 1 :: 두 식을 더한다 // Add the two
> b = 2 → y = x^2 + 2x + 1
? 축이 x = 2 이고 두 점 (0, 3), (1, 0)을 지나는 식은? // Find the parabola with axis x = 2 through (0, 3) and (1, 0).
> y = a(x - 2)^2 + q :: 축은 p만 알려 준다 // The axis gives only p
> 4a + q = 3,  a + q = 0
> 3a = 3 → a = 1,  q = -1
> y = (x - 2)^2 - 1
! 꼭짓점 (−1, 5) → y = a(x − 1)^2 + 5 :: x + 1 이어야 한다 // Vertex (−1, 5) → y = a(x − 1)^2 + 5 :: It must be x + 1
! x절편 −1, 3 → y = (x + 1)(x − 3) 이 답 :: a가 1이라는 보장이 없다 // Intercepts −1, 3 → y = (x + 1)(x − 3) at once :: a need not be 1
! 축 x = 2 만 보고 q = 0 으로 둔다 :: 축은 높이를 알려 주지 않는다 // Axis x = 2, so q = 0 :: The axis says nothing about height
& 꼭짓점이 원점이고 (2, 12)를 지나면? :: y = 3x^2 // Vertex at the origin through (2, 12)? :: y = 3x^2
& x절편이 0, 4이고 (1, 3)을 지나면? :: y = −x(x − 4) // Intercepts 0 and 4 through (1, 3)? :: y = −x(x − 4)
& 꼭짓점 (0, −2), (1, 1)을 지나면? :: y = 3x^2 − 2 // Vertex (0, −2) through (1, 1)? :: y = 3x^2 − 2
* 꼭짓점이면 표준형, x절편이면 인수 꼴, 세 점이면 일반형. // Vertex: vertex form. Intercepts: factored form. Three points: general form.`;
})(typeof window !== 'undefined' ? window : globalThis);
