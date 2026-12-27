/* 고1 핵심 정리 페이지 (1~4단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.h1u1 = `
# 다항식의 덧셈과 곱셈
~ 큐브를 가로, 세로, 높이로 한 번씩 자르면 몇 조각이 될까요? 여덟 조각! 그 부피를 모두 더한 것이 바로 (a + b)^3 의 전개식이에요. // Cut a cube once in each direction and how many pieces do you get? Eight! Add their volumes and you have the expansion of (a + b)^3.
~ 중학교의 정사각형 그림이 이제 정육면체로 자랐어요. // The square picture from middle school has grown into a cube.
= 정리하고 모으기 // Order and collect
+ 한 문자를 기준으로 차수가 높은 것부터 쓰는 것이 내림차순이에요. 두 식을 내림차순으로 맞춰 세로로 놓으면 동류항이 한 줄에 서요. // Writing from the highest power down is descending order. Line two polynomials up this way and like terms stand in one column.
@ tb; ,x^2,x,1/A,2,−3,1/B,1,5,−4/A + B,3,2,−3 :: 계수만 모아 더하면 3x^2 + 2x − 3 // Add just the coefficients: 3x^2 + 2x − 3
= 고등학교 곱셈 공식 // High school products
% 이름 ; 공식 / 세제곱 (합) ; (a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3 / 세제곱 (차) ; (a − b)^3 = a^3 − 3a^2 b + 3ab^2 − b^3 / 세제곱의 합 ; (a + b)(a^2 − ab + b^2) = a^3 + b^3 / 세제곱의 차 ; (a − b)(a^2 + ab + b^2) = a^3 − b^3 / 세 항의 제곱 ; (a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca // name ; formula / cube of a sum ; (a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3 / cube of a difference ; (a − b)^3 = a^3 − 3a^2 b + 3ab^2 − b^3 / sum of cubes ; (a + b)(a^2 − ab + b^2) = a^3 + b^3 / difference of cubes ; (a − b)(a^2 + ab + b^2) = a^3 − b^3 / square of three terms ; (a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca
+ 세제곱의 합에서 뒤 괄호의 가운데 부호는 앞 괄호와 반대예요. 그래야 가운데 항이 모두 지워져요. // In a sum of cubes the middle sign of the long bracket is the opposite of the short one, so the middle terms cancel.
= 변형해서 쓰기 // Rearranged
$ a^3 + b^3 = (a + b)^3 − 3ab(a + b)
$ a^2 + b^2 + c^2 = (a + b + c)^2 − 2(ab + bc + ca)
- 구하려는 식과 가장 닮은 공식을 골라요. // Choose the formula most like what you want.
- 전개했을 때 남는 것을 빼 줘요. // Subtract whatever extra it brings.
- 합과 곱의 값만 넣어요. a, b를 따로 구하지 않아요. // Put in only sums and products; there is no need for a and b themselves.
? (x + 2)^3 을 전개하세요. // Expand (x + 2)^3.
> x^3 + 3 × x^2 × 2 + 3 × x × 2^2 + 2^3 :: a = x, b = 2 // Take a = x, b = 2
> x^3 + 6x^2 + 12x + 8
? (2x + 3)(4x^2 − 6x + 9) 를 전개하세요. // Expand (2x + 3)(4x^2 − 6x + 9).
> a = 2x, b = 3 → a^2 = 4x^2, ab = 6x, b^2 = 9 :: 세제곱의 합의 모양이다 // The shape of a sum of cubes
> (2x)^3 + 3^3
> 8x^3 + 27
? a + b + c = 6, ab + bc + ca = 11 일 때 a^2 + b^2 + c^2 은? // If a + b + c = 6 and ab + bc + ca = 11, find a^2 + b^2 + c^2.
> 6^2 - 2 × 11
> 14
^ a = 1, b = 2, c = 3 이면 1 + 4 + 9 = 14. 맞아요! // With 1, 2, 3: 1 + 4 + 9 = 14. Correct!
? x + {1|x} = 3 일 때 x^3 + {1|x^3} 의 값은? // If x + {1|x} = 3, find x^3 + {1|x^3}.
> a = x, b = {1|x} → ab = 1 :: 곱하면 1이 되는 것이 열쇠 // The key is that the product is 1
> (x + {1|x})^3 - 3(x + {1|x})
> 27 - 9 = 18
! (x + 2)^3 = x^3 + 8 :: 가운데 6x^2 + 12x 가 빠졌다 // (x + 2)^3 = x^3 + 8 :: 6x^2 + 12x is missing
! a^3 + b^3 = (a + b)(a^2 − 2ab + b^2) :: 가운데는 −ab 이다 // a^3 + b^3 = (a + b)(a^2 − 2ab + b^2) :: The middle is −ab
! (a − b)^3 의 부호를 모두 −로 쓴다 :: +, −, +, − 로 번갈아 나온다 // Make every sign in (a − b)^3 negative :: They alternate +, −, +, −
& (x − 1)^3은? :: x^3 − 3x^2 + 3x − 1 // (x − 1)^3? :: x^3 − 3x^2 + 3x − 1
& a + b = 4, ab = 2이면 a^3 + b^3은? :: 64 − 24 = 40 // a + b = 4, ab = 2: a^3 + b^3? :: 64 − 24 = 40
& (x + y + 1)^2의 항은 몇 개? :: 6개 // How many terms has (x + y + 1)^2? :: 6
* 세제곱의 계수는 1, 3, 3, 1. 합과 곱만 알면 다 구한다. // Cubes go 1, 3, 3, 1. Sums and products are enough.
# 다항식의 나눗셈
~ 17 ÷ 5 = 3 나머지 2. 그러니까 17 = 5 × 3 + 2. 이 초등학교 식이 고등학교 수학의 주인공으로 돌아왔어요! // 17 ÷ 5 = 3 remainder 2, so 17 = 5 × 3 + 2. This primary school line returns as the star of high school algebra!
= 나눗셈의 식 // The division equation
$ A = BQ + R  (R의 차수 < B의 차수) // A = BQ + R  (degree of R < degree of B)
+ 수에서는 나머지가 나누는 수보다 작았죠? 다항식에서는 차수가 낮아야 해요. 이차식으로 나누면 나머지는 일차식 또는 상수예요. // For numbers the remainder is smaller than the divisor; for polynomials its degree is lower. Divide by a quadratic and the remainder is linear or constant.
@ bar; 5:5; 5:5; 5:5; 2:2 :: 17 = 5 × 3 + 2 : 묶고 남은 것이 나머지 // 17 = 5 × 3 + 2: what is left over is the remainder
= 세로로 나누기 // Long division
- 가장 높은 차수끼리 나눠 몫의 첫 항을 정해요. // Divide the leading terms to get the first term of the quotient.
- 나누는 식에 곱해서 빼요. 부호를 조심! // Multiply back and subtract, watching the signs.
- 남은 식의 차수가 나누는 식보다 낮아질 때까지 되풀이해요. // Repeat until the degree drops below the divisor.
- A = BQ + R 로 확인해요. // Check with A = BQ + R.
% 단계 ; x^2 + 5x + 8 을 x + 2 로 / 1 ; x^2 ÷ x = x → x(x + 2) = x^2 + 2x 를 뺀다 → 3x + 8 / 2 ; 3x ÷ x = 3 → 3(x + 2) = 3x + 6 을 뺀다 → 2 / 끝 ; 몫 x + 3, 나머지 2 // step ; x^2 + 5x + 8 by x + 2 / 1 ; x^2 ÷ x = x → subtract x(x + 2) = x^2 + 2x → 3x + 8 / 2 ; 3x ÷ x = 3 → subtract 3(x + 2) = 3x + 6 → 2 / end ; quotient x + 3, remainder 2
= 빠진 자리는 0 // Fill gaps with 0
+ 2x^3 + x − 1 에는 x^2 항이 없어요. 2x^3 + 0x^2 + x − 1 처럼 자리를 비워 두면 줄이 밀리지 않아요. // 2x^3 + x − 1 has no x^2 term. Write 2x^3 + 0x^2 + x − 1 and the columns stay aligned.
? x^2 + 5x + 8 을 x + 2 로 나눈 몫과 나머지는? // Divide x^2 + 5x + 8 by x + 2.
> x^2 + 5x + 8 - x(x + 2) = 3x + 8
> 3x + 8 - 3(x + 2) = 2
> 몫 x + 3, 나머지 2 || quotient x + 3, remainder 2
? x + 1 로 나눈 몫이 x^2 − 2, 나머지가 5인 다항식은? // Dividing by x + 1 gives quotient x^2 − 2 and remainder 5. Find the polynomial.
> (x + 1)(x^2 - 2) + 5 :: A = BQ + R
> x^3 + x^2 - 2x - 2 + 5
> x^3 + x^2 - 2x + 3
? 2x^3 + x − 1 을 x^2 + 1 로 나눈 나머지는? // Find the remainder when 2x^3 + x − 1 is divided by x^2 + 1.
> 2x^3 + x - 1 - 2x(x^2 + 1) = -x - 1 :: 2x^3 ÷ x^2 = 2x
> 일차식은 이차식보다 차수가 낮다 → 나머지 -x - 1 || degree 1 is below 2 → remainder -x - 1
? x^2 + x + 1 = 0 일 때 x^4 + 2x^3 + 3x^2 + 3x + 5 의 값은? // If x^2 + x + 1 = 0, find x^4 + 2x^3 + 3x^2 + 3x + 5.
> 나누면 (x^2 + x + 1)(x^2 + x + 1) + x + 4 || dividing: (x^2 + x + 1)(x^2 + x + 1) + x + 4
> 앞부분은 0 → 남는 것은 나머지 x + 4 || the first part is 0 → only the remainder x + 4 is left
> x = {−1 ± √(3)i|2} → x + 4 = {7 ± √(3)i|2} :: 나머지만 계산하면 된다 // Only the remainder needs computing
! 나머지는 언제나 상수이다 :: 이차식으로 나누면 일차식일 수 있다 // The remainder is always a constant :: Dividing by a quadratic it can be linear
! 뺄 때 첫 항만 부호를 바꾼다 :: 모든 항의 부호가 바뀐다 // Change only the first sign when subtracting :: Every sign changes
! 빠진 차수를 건너뛴다 :: 0을 써서 자리를 지킨다 // Skip missing powers :: Hold the place with 0
& x^2 − 1을 x − 1로 나누면? :: 몫 x + 1, 나머지 0 // x^2 − 1 divided by x − 1? :: Quotient x + 1, remainder 0
& 삼차식을 일차식으로 나눈 몫의 차수는? :: 2차 // Degree of a cubic divided by a linear expression? :: 2
& x^3을 x^2 + 1로 나눈 나머지는? :: −x // Remainder of x^3 by x^2 + 1? :: −x
* A = BQ + R, 나머지의 차수는 나누는 식보다 낮다. // A = BQ + R, and R has lower degree than B.
# 항등식과 미정계수
~ x + 3 = 5 는 x = 2 일 때만 참. 그런데 2(x + 1) = 2x + 2 는 x에 무엇을 넣어도 참이에요. 이런 천하무적 등식이 항등식! // x + 3 = 5 is true only for x = 2. But 2(x + 1) = 2x + 2 is true whatever x is. Such an invincible equation is an identity!
~ 어떤 x를 넣어도 된다는 건, 내 마음대로 편한 x를 넣어도 된다는 뜻이에요. // If every x works, you may choose the x you like best.
= 두 가지 방법 // Two methods
% 방법 ; 하는 일 ; 좋을 때 / 계수비교법 ; 같은 차수의 계수를 맞춘다 ; 전개가 쉬울 때 / 수치대입법 ; 편한 x를 넣는다 ; 괄호가 0이 될 수 있을 때 // method ; what to do ; when / compare coefficients ; match equal powers ; easy to expand / substitute values ; put in a handy x ; a bracket can be made 0
$ ax^2 + bx + c = a′x^2 + b′x + c′ → a = a′,  b = b′,  c = c′
= 왜 계수가 같을까 // Why must coefficients match?
+ 모두 왼쪽으로 옮기면 px^2 + qx + r = 0 이 모든 x에서 참이에요. x = 0 을 넣으면 r = 0, x = 1 과 −1 을 넣으면 p + q = 0, p − q = 0. 그래서 셋 다 0! // Move everything left: px^2 + qx + r = 0 for all x. x = 0 gives r = 0; x = 1 and −1 give p + q = 0 and p − q = 0. So all three are 0!
= 항등식을 알리는 말 // Words that mean identity
- "x의 값에 관계없이 항상 성립한다" // “holds regardless of the value of x”
- "모든 x에 대하여" , "임의의 x에 대하여" // “for all x”, “for any x”
- 다항식의 나눗셈 A = BQ + R 도 언제나 항등식! // The division equation A = BQ + R is always an identity!
? 3x + 5 = a(x + 1) + b 가 항등식일 때 a, b는? // 3x + 5 = a(x + 1) + b is an identity. Find a and b.
> ax + a + b
> a = 3,  a + b = 5 :: 계수를 비교 // Compare coefficients
> a = 3, b = 2
? x^2 = a(x − 1)^2 + b(x − 1) + c 일 때 a, b, c는? // Find a, b, c if x^2 = a(x − 1)^2 + b(x − 1) + c for all x.
> x = 1 → c = 1 :: 두 괄호가 한꺼번에 0 // Both brackets vanish
> x^2의 계수 → a = 1 || x^2 coefficient → a = 1
> x = 0 → 0 = 1 - b + 1 → b = 2
> a = 1, b = 2, c = 1
? (x + 1)^5 = a₀ + a₁x + … + a₅x^5 일 때 계수의 합은? // (x + 1)^5 = a₀ + a₁x + … + a₅x^5. Find the sum of the coefficients.
> x = 1 → (1 + 1)^5 = a₀ + a₁ + … + a₅ :: x = 1 이면 계수만 남는다 // At x = 1 only the coefficients remain
> 2^5 = 32
? 위 식에서 a₀ + a₂ + a₄ 의 값은? // In that identity, find a₀ + a₂ + a₄.
> x = 1: a₀ + a₁ + a₂ + a₃ + a₄ + a₅ = 32
> x = -1: a₀ - a₁ + a₂ - a₃ + a₄ - a₅ = 0
> 2(a₀ + a₂ + a₄) = 32 :: 더하면 홀수 번호가 지워진다 // Adding removes the odd ones
> 16
! 항등식에서 x를 구하려고 한다 :: x는 무엇이든 된다. 구하는 것은 계수 // Solve an identity for x :: Any x works; find the coefficients
! x = 1 만 넣고 a, b, c를 모두 구하려 한다 :: 모르는 수만큼 다른 값을 넣는다 // Use only x = 1 for three unknowns :: Use as many values as unknowns
! 계수의 합을 x = 0 으로 구한다 :: x = 0 은 상수항만 준다. x = 1 을 넣는다 // Use x = 0 for the sum of coefficients :: That gives only the constant; use x = 1
& (2x − 1)^3의 계수의 합은? :: 1 // Sum of coefficients of (2x − 1)^3? :: 1
& (a − 2)x + b + 1 = 0이 항등식이면? :: a = 2, b = −1 // (a − 2)x + b + 1 = 0 is an identity? :: a = 2, b = −1
& 모든 k에 대해 k(x − 1) + (y − 2) = 0이면? :: x = 1, y = 2 // k(x − 1) + (y − 2) = 0 for all k? :: x = 1, y = 2
* 모든 x에서 참이면 계수가 같다. 편한 x를 넣어라. // True for all x means equal coefficients. Substitute the handiest x.
# 나머지정리와 인수정리
~ x^100 을 x − 1 로 나눈 나머지는? 세로로 나누면 공책 한 권이 필요하지만, 이 정리를 알면 1초. 답은 1! // What is the remainder when x^100 is divided by x − 1? Long division would fill a notebook. With this theorem, one second: 1!
= 나누지 않고 나머지 알기 // Remainders without dividing
$ f(x) ÷ (x − a) 의 나머지 = f(a) // remainder of f(x) ÷ (x − a) = f(a)
+ f(x) = (x − a)Q(x) + R 에서 x = a 를 넣으면 (x − a) 가 0이 되어 몫이 통째로 사라져요. 남는 것은 R뿐! // In f(x) = (x − a)Q(x) + R put x = a: the factor (x − a) becomes 0 and the whole quotient vanishes. Only R is left!
% 나누는 식 ; 넣는 x / x − 3 ; 3 / x + 2 ; −2 / 2x − 1 ; {1|2} / ax + b ; −{b|a} // divisor ; x to use / x − 3 ; 3 / x + 2 ; −2 / 2x − 1 ; {1|2} / ax + b ; −{b|a}
= 인수정리 // The factor theorem
$ f(a) = 0 ⇄ f(x)는 x − a 로 나누어떨어진다 // f(a) = 0 ⇄ x − a divides f(x)
@ gr; -2.5,3.5,-5,9; P1,-2,-1,2; p-1,0,−1; p1,0,1; p2,0,2 :: f(x) = x^3 − 2x^2 − x + 2 : x축과 만나는 곳마다 인수가 하나씩 // f(x) = x^3 − 2x^2 − x + 2: one factor for each crossing
= 이차식으로 나눌 때 // Dividing by a quadratic
- 나머지를 ax + b 라고 놓아요. // Let the remainder be ax + b.
- 나누는 식을 0으로 만드는 x 두 개를 넣어요. // Put in the two x-values that make the divisor 0.
- 연립방정식으로 a, b를 구해요. // Solve for a and b.
? x^3 − 2x + 4 를 x − 2 로 나눈 나머지는? // Find the remainder of x^3 − 2x + 4 by x − 2.
> f(2) = 8 - 4 + 4 :: x − 2 = 0 이 되는 x = 2 // x = 2 makes x − 2 zero
> 8
? x^3 + ax − 6 이 x − 1 로 나누어떨어질 때 a는? // x − 1 divides x^3 + ax − 6. Find a.
> f(1) = 1 + a - 6 = 0 :: 인수정리 // The factor theorem
> a = 5
? f(x)를 x − 1 로 나눈 나머지가 3, x + 1 로 나눈 나머지가 −1 입니다. x^2 − 1 로 나눈 나머지는? // f(x) leaves 3 on division by x − 1 and −1 by x + 1. Find the remainder by x^2 − 1.
> f(x) = (x^2 - 1)Q(x) + ax + b
> f(1) = a + b = 3,  f(-1) = -a + b = -1
> 2b = 2 → b = 1, a = 2
> 2x + 1
? 7^50 을 6으로 나눈 나머지는? // Find the remainder when 7^50 is divided by 6.
> x^50 을 x - 1 로 나눈 나머지 = 1 || remainder of x^50 by x - 1 = 1 :: x = 7 이면 x − 1 = 6 // With x = 7, x − 1 = 6
> 7^50 = 6 × Q(7) + 1
> 1
! x + 2 로 나누면 f(2) :: x + 2 = 0 이 되는 −2를 넣는다 // Divide by x + 2 → f(2) :: Use −2, which makes x + 2 zero
! x^2 − 1 로 나눈 나머지를 상수로 놓는다 :: 일차식 ax + b 로 놓는다 // Let the remainder by x^2 − 1 be a constant :: Use ax + b
! 2x − 1 로 나눈 나머지는 f(1) :: f({1|2}) 이다 // The remainder by 2x − 1 is f(1) :: It is f({1|2})
& x^10을 x + 1로 나눈 나머지는? :: 1 // Remainder of x^10 by x + 1? :: 1
& f(3) = 0이면 어떤 인수를 갖는가? :: x − 3 // f(3) = 0. Which factor? :: x − 3
& x^3 + 1을 x + 1로 나눈 나머지는? :: 0 // Remainder of x^3 + 1 by x + 1? :: 0
* 0이 되는 x를 넣으면 나머지. 그 값이 0이면 인수. // Put in the x that makes the divisor 0. If the result is 0, it is a factor.
# 조립제법과 인수분해
~ 삼차식을 인수분해하는 보물지도가 있어요. 단서는 상수항! 보물은 언제나 상수항의 약수 속에 숨어 있거든요. // There is a treasure map for factoring cubics, and the clue is the constant term: the treasure hides among its divisors.
= 첫 번째 인수 찾기 // Finding the first factor
+ x^3 − 6x^2 + 11x − 6 에서 정수근 후보는 6의 약수 ±1, ±2, ±3, ±6 뿐이에요. 작은 수부터 넣어 0이 되는 것을 찾아요. // For x^3 − 6x^2 + 11x − 6 the only integer candidates are the divisors of 6: ±1, ±2, ±3, ±6. Try the small ones first.
= 조립제법 // Synthetic division
@ tb; 1 ↓,1,−6,11,−6/ ,,1,−5,6/ ,1,−5,6,0 :: 1을 넣는다: 아래로 더하고, 옆으로 1을 곱해 올린다. 마지막 0이 나머지 // Use 1: add down, multiply by 1 and carry across. The last 0 is the remainder
- 계수를 내림차순으로 적어요. 빠진 차수는 0! // Write the coefficients in order, with 0 for missing powers.
- 첫 계수를 그대로 내려요. // Bring the first one down.
- a를 곱해 다음 칸 위에 쓰고, 세로로 더해요. 끝까지 되풀이! // Multiply by a, write it under the next, add down. Repeat.
- 마지막 수가 나머지, 나머지 수들이 몫의 계수예요. // The last number is the remainder; the others are the quotient.
= x^2 이 되풀이되는 식 // Expressions in x^2
+ x^4 − 5x^2 + 4 는 x^2 = t 라고 놓으면 t^2 − 5t + 4, 익숙한 이차식이 돼요. 마지막에 되돌리는 것을 잊지 마세요. // With x^2 = t, x^4 − 5x^2 + 4 becomes the familiar t^2 − 5t + 4. Remember to put x^2 back.
% 모양 ; 방법 / 상수항의 약수로 0이 된다 ; 조립제법 / x^4 + ax^2 + b ; x^2 = t / 그래도 안 되면 ; A^2 − B^2 꼴로 만든다 // shape ; method / a divisor of the constant gives 0 ; synthetic division / x^4 + ax^2 + b ; x^2 = t / if that fails ; make A^2 − B^2
? x^3 − 6x^2 + 11x − 6 을 인수분해하세요. // Factor x^3 − 6x^2 + 11x − 6.
> f(1) = 1 - 6 + 11 - 6 = 0 → 인수 x - 1 || f(1) = 1 - 6 + 11 - 6 = 0 → factor x - 1
> 몫 = x^2 - 5x + 6 || quotient = x^2 - 5x + 6
> (x - 1)(x - 2)(x - 3)
? x^3 − 3x + 2 를 인수분해하세요. // Factor x^3 − 3x + 2.
> f(1) = 1 - 3 + 2 = 0
> 계수 1, 0, -3, 2 → 몫 x^2 + x - 2 || coefficients 1, 0, -3, 2 → quotient x^2 + x - 2 :: x^2 의 자리에 0 // A 0 for x^2
> (x - 1)(x + 2)(x - 1) = (x - 1)^2 (x + 2)
? x^4 − 5x^2 + 4 를 인수분해하세요. // Factor x^4 − 5x^2 + 4.
> t^2 - 5t + 4 = (t - 1)(t - 4) :: x^2 = t
> (x^2 - 1)(x^2 - 4)
> (x + 1)(x - 1)(x + 2)(x - 2) :: 제곱의 차가 두 번 더 // Two more differences of squares
? x^4 + x^2 + 1 을 인수분해하세요. // Factor x^4 + x^2 + 1.
> x^4 + 2x^2 + 1 - x^2 :: x^2을 더하고 뺀다 // Add and subtract x^2
> (x^2 + 1)^2 - x^2
> (x^2 + x + 1)(x^2 - x + 1) :: 제곱의 차 // A difference of squares
! x^3 − 3x + 2 의 계수를 1, −3, 2 로 쓴다 :: 1, 0, −3, 2 // Use 1, −3, 2 for x^3 − 3x + 2 :: Use 1, 0, −3, 2
! 조립제법에서 세로로 뺀다 :: 더한다 // Subtract down the columns :: Add
! x^2 = t 로 바꾼 채 답을 쓴다 :: x로 되돌리고 더 나눈다 // Leave the answer in t :: Go back to x and keep factoring
& x^3 − 1은? :: (x − 1)(x^2 + x + 1) // x^3 − 1? :: (x − 1)(x^2 + x + 1)
& x^3 − 7x + 6의 첫 인수는? :: x − 1 // A first factor of x^3 − 7x + 6? :: x − 1
& x^4 − 16은? :: (x^2 + 4)(x + 2)(x − 2) // x^4 − 16? :: (x^2 + 4)(x + 2)(x − 2)
* 상수항의 약수로 0을 찾고, 조립제법으로 차수를 낮춘다. // Find a zero among the divisors of the constant, then lower the degree.`;

  W.h1u2 = `
# 복소수의 계산
~ 제곱해서 −1이 되는 수? 말도 안 돼! 500년 전 수학자들도 똑같이 소리쳤어요. 그런데 이 "말도 안 되는 수"가 지금 여러분의 휴대폰 신호를 나르고 있답니다. // A number whose square is −1? Nonsense! Mathematicians shouted that 500 years ago too. Today that nonsense carries your phone signal.
= 약속 하나 // One agreement
$ i^2 = −1,  √(−a) = √(a) i  (a > 0)
+ 복소수는 a + bi 꼴이에요. a를 실수부분, b를 허수부분이라고 해요. 허수부분은 bi가 아니라 b! // A complex number is a + bi. a is the real part and b, not bi, is the imaginary part.
= 문자처럼 계산하기 // Compute as with letters
% 계산 ; 방법 / 덧셈, 뺄셈 ; 실수끼리, 허수끼리 모은다 / 곱셈 ; 분배법칙으로 풀고 i^2 = −1 / 같다 ; a + bi = c + di ⇄ a = c, b = d // operation ; how / add, subtract ; collect real and imaginary parts / multiply ; expand and use i^2 = −1 / equality ; a + bi = c + di ⇄ a = c, b = d
= 네 박자 // A four-beat rhythm
@ ce; i,−1,−i,1 :: i, i^2, i^3, i^4 : 네 번마다 되풀이 // i, i^2, i^3, i^4: repeats every four
- 지수를 4로 나눠요. // Divide the exponent by 4.
- 나머지가 1, 2, 3, 0 이면 차례로 i, −1, −i, 1 이에요. // Remainders 1, 2, 3, 0 give i, −1, −i, 1.
+ 네 개를 이어서 더하면 i − 1 − i + 1 = 0. 긴 합도 네 개씩 묶으면 사라져요! // Four in a row add to i − 1 − i + 1 = 0, so long sums collapse in fours!
? (3 + 2i) + (1 − 5i) 는? // (3 + 2i) + (1 − 5i)?
> (3 + 1) + (2 - 5)i
> 4 - 3i
? (2 + i)(3 − i) 는? // (2 + i)(3 − i)?
> 6 - 2i + 3i - i^2
> 6 + i + 1 :: −i^2 = −(−1) = 1
> 7 + i
? i^50 의 값은? // Find i^50.
> 50 = 4 × 12 + 2
> i^50 = i^2
> -1
? i + i^2 + i^3 + … + i^30 의 값은? // Find i + i^2 + i^3 + … + i^30.
> 30 = 4 × 7 + 2 → 일곱 묶음은 모두 0 || 30 = 4 × 7 + 2 → seven groups are 0
> 남은 것 i^29 + i^30 = i + i^2 || left over: i^29 + i^30 = i + i^2
> -1 + i
! √(−2) × √(−8) = √(16) = 4 :: 먼저 i로 바꾼다. √(2)i × √(8)i = −4 // √(−2) × √(−8) = √(16) = 4 :: Change to i first: √(2)i × √(8)i = −4
! 3 + 2i 의 허수부분은 2i :: 2이다 // The imaginary part of 3 + 2i is 2i :: It is 2
! 2 + 3i = 5i :: 실수와 허수는 합칠 수 없다 // 2 + 3i = 5i :: Real and imaginary parts do not merge
& i^7은? :: −i // i^7? :: −i
& (1 + i)^2은? :: 2i // (1 + i)^2? :: 2i
& x + 2i = 3 + yi이면 (x, y 실수)? :: x = 3, y = 2 // x + 2i = 3 + yi with x, y real? :: x = 3, y = 2
* i^2 = −1. 나머지는 문자처럼, 거듭제곱은 네 박자. // i^2 = −1. Otherwise like letters, and powers go in fours.
# 켤레복소수
~ 거울 앞에 선 a + bi. 거울 속에는 a − bi 가 있어요. 둘이 만나 더하거나 곱하면 허수가 감쪽같이 사라져요! // a + bi stands before a mirror, and there is a − bi. Add or multiply the pair and the imaginary part vanishes!
= 거울 쌍 // Mirror pairs
@ gr; -1,5,-5,5; G0,0,3,4; G0,0,3,-4; p3,4,3 + 4i; p3,-4,3 − 4i :: 가로는 실수, 세로는 허수. 서로 위아래로 대칭 // Real across, imaginary up: mirror images
$ (a + bi) + (a − bi) = 2a
$ (a + bi)(a − bi) = a^2 + b^2
= 분모의 i 없애기 // Clearing i from below
- 분모의 켤레를 위아래에 곱해요. // Multiply top and bottom by the conjugate of the denominator.
- 분모는 a^2 + b^2, 곧 실수가 돼요. // The bottom becomes a^2 + b^2, a real number.
- 분자를 전개해 a + bi 꼴로 나눠 써요. // Expand the top and split it into a + bi.
+ 무리수에서 하던 유리화와 똑같은 생각이에요. √ 대신 i를 없애는 "실수화"! // The same idea as rationalizing, only clearing i instead of √.
= 켤레의 성질 // Properties
% z = a + bi ; 결과 / 켤레와 같다 ; b = 0, 실수 / 켤레와 부호만 반대 ; a = 0, 순허수 또는 0 / 실수 계수 이차방정식의 허근 ; 언제나 켤레와 함께 나온다 // z = a + bi ; result / equals its conjugate ; b = 0, real / opposite of its conjugate ; a = 0, pure imaginary or 0 / complex root of a real quadratic ; always comes with its conjugate
? 3 + 4i 와 그 켤레복소수의 곱은? // Multiply 3 + 4i by its conjugate.
> (3 + 4i)(3 - 4i) = 9 - 16i^2
> 9 + 16 = 25
? {1|1 + i} 을 a + bi 꼴로 나타내세요. // Write {1|1 + i} as a + bi.
> {1 − i|(1 + i)(1 − i)} = {1 − i|2} :: 켤레 1 − i 를 곱한다 // Multiply by the conjugate 1 − i
> {1|2} - {1|2}i
? {2 + i|1 − i} 는? // {2 + i|1 − i}?
> {(2 + i)(1 + i)|(1 − i)(1 + i)}
> (2 + i)(1 + i) = 2 + 2i + i + i^2 = 1 + 3i
> {1 + 3i|2} = {1|2} + {3|2}i
? ({1 + i|1 − i})^10 의 값은? // Find ({1 + i|1 − i})^10.
> {1 + i|1 − i} = {(1 + i)^2|2} = {2i|2} = i :: 먼저 괄호 안을 간단히 // Simplify the inside first
> i^10 = i^2
> -1
! (a + bi)(a − bi) = a^2 − b^2 :: i^2 = −1 이므로 a^2 + b^2 // (a + bi)(a − bi) = a^2 − b^2 :: i^2 = −1, so a^2 + b^2
! {1|1 + i} 에 1 + i 를 곱한다 :: (1 + i)^2 = 2i 라 i가 남는다 // Multiply {1|1 + i} by 1 + i :: That leaves 2i below
! 켤레는 부호를 모두 바꾼 −a − bi :: 허수부분만 바꾼다 // The conjugate is −a − bi :: Change only the imaginary sign
& 5i의 켤레는? :: −5i // Conjugate of 5i? :: −5i
& (2 + i)(2 − i)는? :: 5 // (2 + i)(2 − i)? :: 5
& {1|i}은? :: −i // {1|i}? :: −i
* 켤레와 더하면 2a, 곱하면 a^2 + b^2. 분모의 i를 없앤다. // Adding gives 2a, multiplying a^2 + b^2: use it to clear i below.
# 판별식
~ 중학교에서는 b^2 − 4ac < 0 이면 "근이 없다"고 했죠. 이제 허수를 알게 됐으니 말을 바꿔요. "근이 두 개 있다. 다만 실수가 아닐 뿐!" // In middle school b^2 − 4ac < 0 meant “no roots”. Now you know better: there are two, they just are not real!
= 이름표 D // The name tag D
$ D = b^2 − 4ac
% D ; 근 ; 그래프 / D > 0 ; 서로 다른 두 실근 ; x축과 두 점 / D = 0 ; 중근 (실근) ; x축에 접한다 / D < 0 ; 서로 다른 두 허근 ; x축과 만나지 않는다 // D ; roots ; graph / D > 0 ; two different real roots ; crosses twice / D = 0 ; a double real root ; touches / D < 0 ; two different complex roots ; never meets
@ gr; -3,5,-2,7; P1,-2,-1; P1,-2,1; P1,-2,3 :: 파랑 D > 0, 빨강 D = 0, 초록 D < 0 // Blue D > 0, red D = 0, green D < 0
= 말을 식으로 // Words into inequalities
- "실근을 가진다" → D ≥ 0 (중근도 실근!) // “has real roots” → D ≥ 0 (a double root is real!)
- "서로 다른 두 실근" → D > 0 // “two different real roots” → D > 0
- "완전제곱식이다" → D = 0 // “is a perfect square” → D = 0
= 절반으로 줄이기 // Halving the work
$ b = 2b′ → {D|4} = b′^2 − ac
+ 부호만 보면 되니 4로 나누어도 결과가 같아요. // Only the sign matters, so dividing by 4 is fine.
? x^2 − 3x + 5 = 0 의 근은 어떤 수일까요? // What kind of roots has x^2 − 3x + 5 = 0?
> D = 9 - 20 = -11
> 서로 다른 두 허근 || two different complex roots
? x^2 + 4x + k = 0 이 실근을 가질 k의 범위는? // For which k has x^2 + 4x + k = 0 real roots?
> D = 4^2 - 4k = 16 - 4k ≥ 0 :: 중근도 포함하므로 ≥ // ≥, as a double root counts
> k ≤ 4
? x^2 + 2kx + k + 2 = 0 이 중근을 갖는 k는? // For which k has x^2 + 2kx + k + 2 = 0 a double root?
> D = (2k)^2 - 4(k + 2) = 4(k^2 - k - 2) = 0
> (k - 2)(k + 1) = 0
> k = 2, -1
? 모든 실수 k에 대해 x^2 + 2(k + a)x + k^2 + 4k + b = 0 이 중근을 가질 때 a, b는? // x^2 + 2(k + a)x + k^2 + 4k + b = 0 has a double root for every real k. Find a and b.
> D = 4(k + a)^2 - 4(k^2 + 4k + b) = 0 :: 양변을 4로 나누고 정리하면 아래 식 // Divide by 4 and tidy up to get the next line
> (2a - 4)k + a^2 - b = 0 :: 모든 k에서 참 → 항등식 // True for all k → an identity
> a = 2, b = 4
! 실근을 가지면 D > 0 :: 중근도 실근이므로 D ≥ 0 // Real roots mean D > 0 :: Include the double root: D ≥ 0
! x^2의 계수에 문자가 있어도 바로 D를 쓴다 :: 0이면 이차방정식이 아니다. 먼저 확인 // Use D at once even with a letter on x^2 :: If it is 0 it is not quadratic
! x^2 + 6x + 2 = 0에서 {D|4} = 6^2 − 2 :: 6의 절반인 3을 쓴다: 3^2 − 2 = 7 // For x^2 + 6x + 2 = 0, {D|4} = 6^2 − 2 :: Use 3, half of 6: 3^2 − 2 = 7
& x^2 + x + 1 = 0은? :: 두 허근 // x^2 + x + 1 = 0? :: Two complex roots
& x^2 − 2x + k = 0이 허근을 가지면? :: k > 1 // x^2 − 2x + k = 0 has complex roots when? :: k > 1
& a와 c의 부호가 다르면? :: 언제나 두 실근 // a and c have opposite signs? :: Always two real roots
* 실근 D ≥ 0, 중근 D = 0, 허근 D < 0. // Real D ≥ 0, double D = 0, complex D < 0.
# 근과 계수의 관계
~ 두 사람의 나이를 몰라도 합과 곱을 알면 이야기할 수 있는 것이 많아요. 이차방정식의 두 근도 그래요. 풀지 않아도 합과 곱이 계수에 쓰여 있거든요! // You may not know two numbers, yet their sum and product tell you a lot. For a quadratic’s roots, both are written in the coefficients!
= 합과 곱 // Sum and product
$ α + β = −{b|a},  αβ = {c|a}
+ a(x − α)(x − β) 를 전개해 ax^2 + bx + c 와 견주면 바로 나와요. // Expand a(x − α)(x − β) and compare with ax^2 + bx + c.
% 구하는 것 ; 합과 곱으로 / α^2 + β^2 ; (α + β)^2 − 2αβ / (α − β)^2 ; (α + β)^2 − 4αβ / {1|α} + {1|β} ; {α + β|αβ} / α^3 + β^3 ; (α + β)^3 − 3αβ(α + β) // wanted ; from sum and product / α^2 + β^2 ; (α + β)^2 − 2αβ / (α − β)^2 ; (α + β)^2 − 4αβ / {1|α} + {1|β} ; {α + β|αβ} / α^3 + β^3 ; (α + β)^3 − 3αβ(α + β)
= 거꾸로 방정식 만들기 // Building the equation
$ x^2 − (α + β)x + αβ = 0
@ bar; 3:α; 5:β :: 합 α + β 와 곱 αβ 만 있으면 방정식이 정해진다 // The sum α + β and product αβ fix the equation
= 짝이 있는 근 // Roots that come in pairs
- 계수가 유리수이고 p + q√(m) 이 근이면 p − q√(m) 도 근이에요. // With rational coefficients, p + q√(m) brings p − q√(m).
- 계수가 실수이고 p + qi 가 근이면 p − qi 도 근이에요. // With real coefficients, p + qi brings p − qi.
- 짝을 찾은 뒤 합과 곱으로 계수를 구해요. // Find the partner, then use sum and product.
? 2x^2 − 6x + 3 = 0 의 두 근의 합과 곱은? // Find the sum and product of the roots of 2x^2 − 6x + 3 = 0.
> α + β = -{-6|2} = 3
> αβ = {3|2}
> 합 3, 곱 {3|2} || sum 3, product {3|2}
? 두 근 α, β가 x^2 − 4x + 1 = 0 의 해일 때 α^2 + β^2 은? // α, β are the roots of x^2 − 4x + 1 = 0. Find α^2 + β^2.
> α + β = 4,  αβ = 1
> 4^2 - 2 × 1 = 14
? 3 + √(2) 가 한 근인 계수가 유리수인 이차방정식(x^2 의 계수 1)은? // Find the quadratic with rational coefficients, leading coefficient 1, and root 3 + √(2).
> 다른 근 3 - √(2) || other root 3 - √(2)
> 합 6, 곱 9 - 2 = 7 || sum 6, product 9 - 2 = 7
> x^2 - 6x + 7 = 0
? x^2 − 5x + k = 0 의 두 근의 차가 3일 때 k는? // The roots of x^2 − 5x + k = 0 differ by 3. Find k.
> (α - β)^2 = (α + β)^2 - 4αβ
> 9 = 25 - 4k
> k = 4 :: 두 근은 1과 4 // The roots are 1 and 4
! 합 = {b|a} :: 앞에 −가 있다 // Sum = {b|a} :: There is a minus sign
! x^2 + (합)x + (곱) = 0 :: x의 계수는 −(합) // x^2 + (sum)x + (product) = 0 :: The coefficient is −(sum)
! 계수가 무리수인데 켤레근을 쓴다 :: x^2 − √(2)x = 0 처럼 짝이 없을 수 있다 // Use conjugate roots with irrational coefficients :: x^2 − √(2)x = 0 has no such pair
& x^2 + 7x + 2 = 0의 두 근의 합은? :: −7 // Sum of the roots of x^2 + 7x + 2 = 0? :: −7
& 두 근이 2, −5인 방정식은? :: x^2 + 3x − 10 = 0 // Equation with roots 2 and −5? :: x^2 + 3x − 10 = 0
& 1 + i가 근이면 (실계수) 두 근의 곱은? :: 2 // 1 + i is a root (real coefficients). Product? :: 2
* 합은 −{b|a}, 곱은 {c|a}. 거꾸로는 x^2 − (합)x + (곱). // Sum −{b|a}, product {c|a}. Backwards: x^2 − (sum)x + (product).
# 이차함수와 방정식
~ 포물선과 직선이 만나는 곳을 자로 재지 않고 알 수 있을까요? 두 식이 "같다"고 쓰는 순간, 그림 문제가 방정식 문제로 변신해요. // Can you find where a parabola meets a line without measuring? Write that the two are equal, and the picture becomes an equation.
= 만나는 점 = 방정식의 근 // Meeting points are roots
@ gr; -3,4,-2,6; P1,0,-1; P1,1; p-1,0; p2,3,(2,3) :: y = x^2 − 1 과 y = x + 1 : 교점의 x좌표는 −1, 2 // y = x^2 − 1 and y = x + 1 meet at x = −1 and 2
$ x^2 − 1 = x + 1 → x^2 − x − 2 = 0
% 이차함수와 직선 ; 합친 방정식의 D / 두 점에서 만난다 ; D > 0 / 접한다 ; D = 0 / 만나지 않는다 ; D < 0 // parabola and line ; D of the combined equation / meet twice ; D > 0 / tangent ; D = 0 / do not meet ; D < 0
= 범위가 있는 최대·최소 // Maximum and minimum on an interval
- 꼭짓점의 x좌표가 범위 안에 있는지 봐요. // Is the vertex inside the interval?
- 안에 있으면 꼭짓점과 양 끝, 세 값을 견줘요. // If so compare the vertex and both ends.
- 밖에 있으면 양 끝만 견줘요. // If not, just the ends.
+ 아래로 볼록할 때, 꼭짓점에서 더 먼 끝이 최댓값이에요. // For a bowl, the end farther from the vertex gives the maximum.
? y = x^2 − 1 과 y = x + 1 의 교점은? // Where do y = x^2 − 1 and y = x + 1 meet?
> x^2 - x - 2 = 0 → (x - 2)(x + 1) = 0
> x = 2, -1
> (2, 3), (-1, 0) :: 직선의 식에 넣는 것이 쉽다 // Easiest in the line
? y = x^2 + 2x + k 가 x축에 접할 때 k는? // y = x^2 + 2x + k touches the x-axis. Find k.
> D = 2^2 - 4k = 4 - 4k = 0 :: 접하면 중근 // Tangent means a double root
> k = 1
? −1 ≤ x ≤ 3 에서 y = x^2 − 4x + 1 의 최댓값과 최솟값은? // Find the maximum and minimum of y = x^2 − 4x + 1 for −1 ≤ x ≤ 3.
> y = (x - 2)^2 - 3 :: 꼭짓점 x = 2 는 범위 안 // The vertex x = 2 is inside
> x = 2 → -3,  x = -1 → 6,  x = 3 → -2
> 최댓값 6, 최솟값 -3 || maximum 6, minimum -3
? 직선 y = x + k 가 y = x^2 − 3x + 5 와 만나지 않는 k의 범위는? // For which k does y = x + k miss y = x^2 − 3x + 5?
> x^2 - 4x + 5 - k = 0
> D = (-4)^2 - 4(5 - k) = 4k - 4 < 0
> k < 1
! 양 끝만 넣어 최솟값을 구한다 :: 꼭짓점이 범위 안이면 꼭 넣는다 // Check only the ends :: Include the vertex if it lies inside
! 교점을 x = 2, −1 로만 답한다 :: 점이므로 y좌표도 구한다 // Give only x = 2, −1 :: A point needs y too
! y = x^2 + 2x + k 만의 D로 직선과의 관계를 본다 :: 두 식을 합친 방정식의 D // Use D of the parabola alone for a line :: Combine the two equations first
& y = x^2과 y = 2x − 1은? :: 접한다 (D = 0) // y = x^2 and y = 2x − 1? :: Tangent (D = 0)
& 0 ≤ x ≤ 1에서 y = x^2의 최댓값은? :: 1 // Maximum of y = x^2 on 0 ≤ x ≤ 1? :: 1
& y = x^2 + 3이 x축과 만나는 횟수는? :: 0번 // How often does y = x^2 + 3 meet the x-axis? :: Never
* 만나는 점은 합친 방정식의 근. 접하면 D = 0. // Meeting points are roots of the combined equation. Tangent: D = 0.
# 이차부등식
~ 롤러코스터가 땅 아래 터널을 지나는 구간은 어디일까요? 레일이 땅과 만나는 두 곳만 알면, 그 사이가 바로 답이에요. // Where does a roller coaster run underground? Find the two places it crosses ground level: the answer lies between.
= 그래프로 보면 끝 // The graph says it all
@ gr; -4,5,-7.5,7; P1,-1,-6; p-2,0,−2; p3,0,3 :: x^2 − x − 6 : −2와 3 사이에서 x축 아래 // x^2 − x − 6 is below the axis between −2 and 3
% a > 0, 근 α < β ; 해 / (x − α)(x − β) < 0 ; α < x < β (사이) / (x − α)(x − β) > 0 ; x < α 또는 x > β (바깥) // a > 0, roots α < β ; solution / (x − α)(x − β) < 0 ; α < x < β (between) / (x − α)(x − β) > 0 ; x < α or x > β (outside)
= 푸는 순서 // Steps
- x^2의 계수가 양수가 되게 고쳐요. 음수면 −1을 곱하고 부등호를 뒤집어요. // Make the x^2 coefficient positive, flipping the sign if you multiply by −1.
- = 0 의 근을 구해요. // Find the roots of = 0.
- < 이면 사이, > 이면 바깥. 등호가 있으면 끝점도 포함! // < means between, > means outside. With an equals sign include the ends.
= 근이 하나거나 없을 때 // One root or none
% x^2의 계수가 양수일 때 ; > 0 ; ≥ 0 ; < 0 ; ≤ 0 / D = 0, 중근 α ; x ≠ α ; 모든 실수 ; 없다 ; x = α / D < 0 ; 모든 실수 ; 모든 실수 ; 없다 ; 없다 // positive x^2 coefficient ; > 0 ; ≥ 0 ; < 0 ; ≤ 0 / D = 0, root α ; x ≠ α ; all real ; none ; x = α / D < 0 ; all real ; all real ; none ; none
? x^2 − x − 6 < 0 을 푸세요. // Solve x^2 − x − 6 < 0.
> (x - 3)(x + 2) < 0
> -2 < x < 3 :: 0보다 작으면 사이 // Less than 0: between
? x^2 − 4x + 3 ≥ 0 을 푸세요. // Solve x^2 − 4x + 3 ≥ 0.
> (x - 1)(x - 3) ≥ 0
> x ≤ 1 또는 x ≥ 3 || x ≤ 1 or x ≥ 3
? 모든 x에 대해 x^2 + 2x + k > 0 일 때 k의 범위는? // For which k is x^2 + 2x + k > 0 for all x?
> 그래프가 x축 위에 떠 있다 → D < 0 || the graph floats above the axis → D < 0
> D = 2^2 - 4k = 4 - 4k < 0
> k > 1
? x^2 + ax + b < 0 의 해가 −1 < x < 4 일 때 a, b는? // The solution of x^2 + ax + b < 0 is −1 < x < 4. Find a and b.
> (x + 1)(x - 4) < 0 :: 해의 양 끝이 근 // The ends are the roots
> x^2 - 3x - 4 < 0
> a = -3, b = -4
! (x − 1)(x − 3) > 0 → x > 1, x > 3 :: 바깥이다. x < 1 또는 x > 3 // (x − 1)(x − 3) > 0 → x > 1, x > 3 :: Outside: x < 1 or x > 3
! x^2 > 9 → x > 3 :: x < −3 도 해이다 // x^2 > 9 → x > 3 :: x < −3 as well
! −x^2 + x + 6 > 0 에서 바로 "바깥" :: −1을 곱하면 x^2 − x − 6 < 0, 사이 // −x^2 + x + 6 > 0 so “outside” :: Times −1 it is x^2 − x − 6 < 0: between
& x^2 < 25는? :: −5 < x < 5 // x^2 < 25? :: −5 < x < 5
& (x − 2)^2 ≤ 0은? :: x = 2 // (x − 2)^2 ≤ 0? :: x = 2
& x^2 + 1 < 0은? :: 해가 없다 // x^2 + 1 < 0? :: No solution
* 0보다 작으면 두 근 사이, 크면 바깥. // Less than 0: between the roots. Greater: outside.`;

  W.h1u3 = `
# 합의 법칙과 곱의 법칙
~ 비밀번호 네 자리는 몇 가지일까요? 10 × 10 × 10 × 10 = 10000가지. 영어 소문자까지 섞으면 36^4 = 1679616가지! 곱의 법칙이 여러분의 휴대폰을 지키고 있어요. // How many 4-digit PINs are there? 10 × 10 × 10 × 10 = 10000. Allow small letters too and it is 36^4 = 1,679,616! The multiplication rule guards your phone.
= 두 법칙 // The two rules
% 상황 ; 말의 단서 ; 계산 / 동시에 일어나지 않는 경우 ; 또는, 경우를 나눈다 ; 더하기 / 잇달아 일어나는 일 ; 그리고, 이어서 ; 곱하기 // situation ; clue ; do / cases that cannot happen together ; or, splitting into cases ; add / steps one after another ; and, then ; multiply
@ vn; 8; 2; 4; 16; 3; 5 :: 1~30에서 3의 배수 10개, 5의 배수 6개, 둘 다 2개 // From 1 to 30: 10 multiples of 3, 6 of 5, 2 of both
$ n(A 또는 B) = n(A) + n(B) − n(A 그리고 B) // n(A or B) = n(A) + n(B) − n(A and B)
= 약수의 개수 // Counting divisors
$ N = p^a × q^b → (a + 1)(b + 1)
+ 72 = 2^3 × 3^2 의 약수는 2를 0~3번(4가지), 3을 0~2번(3가지) 고르는 것이에요. 그래서 4 × 3 = 12개. // A divisor of 72 = 2^3 × 3^2 picks 2 zero to three times (4 ways) and 3 zero to twice (3 ways): 4 × 3 = 12.
= 세는 순서 // How to count
- 까다로운 조건이 있는 자리부터 채워요. // Fill the most restricted place first.
- 앞의 선택에 따라 다음 가짓수가 달라지면 경우를 나눠요. // If a choice changes the next count, split into cases.
- 경우 안에서는 곱하고, 경우끼리는 더해요. // Multiply within a case, add between cases.
? 1부터 30까지에서 3의 배수 또는 5의 배수의 개수는? // How many numbers from 1 to 30 are multiples of 3 or 5?
> 3의 배수 10개, 5의 배수 6개, 15의 배수 2개 || 10 multiples of 3, 6 of 5, 2 of 15
> 10 + 6 - 2 = 14
? 72의 양의 약수의 개수는? // How many positive divisors has 72?
> 72 = 2^3 × 3^2
> (3 + 1)(2 + 1) = 12
? 0, 1, 2, 3, 4로 만들 수 있는 서로 다른 숫자의 세 자리 수는? // How many three-digit numbers with different digits come from 0, 1, 2, 3, 4?
> 백의 자리: 0을 뺀 4가지 || hundreds: 4, not 0
> 십의 자리: 남은 4가지 (0 포함), 일의 자리: 3가지 || tens: 4 left, including 0; units: 3
> 4 × 4 × 3 = 48
? 네 영역 A, B, C, D가 A–B–C–D–A 로 둥글게 이웃합니다. 4가지 색으로 이웃끼리 다르게 칠하는 방법은? (같은 색을 여러 번 써도 된다) // Regions A, B, C, D touch in a ring A–B–C–D–A. With 4 colours, neighbours different and repeats allowed, how many ways?
> A와 C가 같은 색: 4 × 3 × 1 × 3 = 36 || A and C alike: 4 × 3 × 1 × 3 = 36 :: A, B, C, D 순서 // In the order A, B, C, D
> A와 C가 다른 색: 4 × 3 × 2 × 2 = 48 || A and C different: 4 × 3 × 2 × 2 = 48 :: B는 A와 다르고, C는 A, B와 달라야, D는 A, C와 달라야 한다 // B avoids A, C avoids A and B, D avoids A and C
> 36 + 48 = 84
! 겹치는 15의 배수를 빼지 않는다 :: 두 번 세었으므로 한 번 뺀다 // Forget the multiples of 15 :: They were counted twice
! 72의 약수는 3 × 2 = 6개 :: 0번 고르는 것도 있으므로 1씩 더한다 // 72 has 3 × 2 = 6 divisors :: Choosing zero times counts, so add 1 to each
! 백의 자리에 0을 넣는다 :: 012는 세 자리 수가 아니다 // Allow 0 in the hundreds :: 012 is not a three-digit number
& 200의 약수는 몇 개? :: 2^3 × 5^2 → 12개 // How many divisors has 200? :: 2^3 × 5^2 → 12
& (a + b)(x + y + z)를 전개한 항은? :: 6개 // Terms in (a + b)(x + y + z)? :: 6
& 주사위 두 개의 눈의 합이 4 또는 5인 경우는? :: 3 + 4 = 7가지 // Two dice with sum 4 or 5? :: 3 + 4 = 7
* 경우를 나누면 더하기, 이어지면 곱하기, 겹치면 빼기. // Cases add, steps multiply, overlaps subtract.
# 순열
~ 책 10권을 책장에 꽂는 방법은 3628800가지. 1초에 하나씩 꽂아도 42일이 걸려요! 그래서 우리는 세지 않고 계산해요. // Ten books can stand on a shelf in 3,628,800 ways. At one per second that takes 42 days! So we calculate instead of counting.
= 뽑아서 줄 세우기 // Choose and line up
@ ce; 7,6,5 :: 7명 중 3명을 줄 세우기 : 7 × 6 × 5 = 210 // Lining up 3 of 7: 7 × 6 × 5 = 210
$ nPr = n(n − 1)(n − 2)…(n − r + 1) = {n!|(n − r)!}
- n부터 시작해요. // Start at n.
- 하나씩 줄이면서 모두 r개를 곱해요. // Go down by one, multiplying r numbers in all.
- 마지막 수가 n − r + 1 인지 확인해요. // Check that the last is n − r + 1.
= 계승 // Factorials
% n ; 0 ; 1 ; 2 ; 3 ; 4 ; 5 ; 6 / n! ; 1 ; 1 ; 2 ; 6 ; 24 ; 120 ; 720 // n ; 0 ; 1 ; 2 ; 3 ; 4 ; 5 ; 6 / n! ; 1 ; 1 ; 2 ; 6 ; 24 ; 120 ; 720
+ 0! = 1 이에요. 아무도 없는 줄은 "빈 줄" 하나뿐이니까 1가지! // 0! = 1: with nobody to line up there is exactly one arrangement, the empty one!
= 순열인지 알아보기 // Is it a permutation?
+ 뽑은 사람들의 자리를 서로 바꿨을 때 다른 결과가 되면 순열이에요. 회장과 총무는 바꾸면 다르고, 청소 당번 두 명은 바꿔도 같아요. // If swapping two chosen people changes the result, it is a permutation. President and treasurer: yes. Two cleaners: no.
? 5P2 의 값은? // Find 5P2.
> 5부터 두 개를 곱한다 || two numbers starting at 5
> 5 × 4 = 20
? 6명 중 회장, 부회장, 총무를 뽑는 방법은? // Choose a president, vice-president and treasurer from 6.
> 맡은 일이 다르다 → 순열 6P3 || the jobs differ → 6P3
> 6 × 5 × 4 = 120
? nP2 = 72 일 때 n은? // If nP2 = 72, find n.
> n(n - 1) = 72
> 9 × 8 = 72 :: 이어진 두 자연수 // Two consecutive numbers
> 9
? 다섯 문자 a, b, c, d, e를 사전 순서로 모두 늘어놓을 때 bdace는 몇 번째일까요? // List all arrangements of a, b, c, d, e in dictionary order. In which place is bdace?
> a로 시작: 4! = 24 || starting with a: 4! = 24
> ba…, bc… : 3! + 3! = 12
> bda로 시작하는 첫째가 bdace || the first starting with bda is bdace
> 24 + 12 + 1 = 37번째 || 24 + 12 + 1 = 37th
! 7P3 = 7 × 6 × 5 × 4 :: 세 개만 곱한다 // 7P3 = 7 × 6 × 5 × 4 :: Only three numbers
! 0! = 0 :: 1로 정한다 // 0! = 0 :: It is defined as 1
! (3 + 2)! = 3! + 2! :: 120과 8은 다르다 // (3 + 2)! = 3! + 2! :: 120 is not 8
& 8P1은? :: 8 // 8P1? :: 8
& {10!|8!}은? :: 90 // {10!|8!}? :: 90
& 4명을 모두 줄 세우면? :: 24가지 // Line up all 4? :: 24
* n부터 하나씩 줄이며 r개를 곱한다. // Start at n, go down by one, multiply r numbers.
# 이웃하거나 이웃하지 않는 배열
~ 단짝은 꼭 붙어 앉아야 하고, 다툰 두 친구는 떨어져 앉아야 해요. 자리 배치, 선생님의 진짜 수학 문제! // Best friends must sit together, and two who quarrelled must sit apart. Seating plans are a teacher’s real maths problem!
= 이웃하면 묶는다 // Together: tie them
@ bar; 2:A B; 1:C; 1:D; 1:E :: A와 B를 끈으로 묶어 네 덩어리로 // Tie A and B: four items
$ (묶음을 한 명으로 센 배열) × (묶음 안의 배열) // (arrangements with the bundle as one) × (orders inside)
= 이웃하지 않으면 끼운다 // Apart: slot them in
@ ce; ∨,남//B,∨,남//B,∨,남//B,∨ :: 남학생 3명을 먼저 세우면 끼울 자리 ∨가 4개 // Three boys first: four slots ∨
- 이웃해도 되는 사람을 먼저 세워요. // First line up those who may sit together.
- 사이사이와 양 끝의 자리를 세요. n명이면 n + 1 자리 // Count the gaps and both ends: n + 1 slots for n people.
- 떨어져야 하는 사람을 그 자리에 하나씩 넣어요. 순서가 있으니 순열! // Put the others into different slots, in order: a permutation.
= 번갈아 세우기 // Alternating
% 인원 ; 방법 / 남 n명, 여 n명 ; 2 × n! × n! / 남 n + 1명, 여 n명 ; (n + 1)! × n! // people ; ways / n boys, n girls ; 2 × n! × n! / n + 1 boys, n girls ; (n + 1)! × n!
+ 수가 같으면 남학생이 먼저인 줄과 여학생이 먼저인 줄, 두 가지로 시작할 수 있어요. // With equal numbers, either a boy or a girl can start, so double.
? A, B, C, D, E 중 A와 B가 이웃하는 배열은? // In how many arrangements of A, B, C, D, E are A and B together?
> 묶으면 4덩어리 → 4! = 24 || tied: 4 items → 4! = 24
> 묶음 안 2! = 2 || inside: 2! = 2
> 24 × 2 = 48
? 남학생 3명, 여학생 2명을 여학생끼리 이웃하지 않게 세우는 방법은? // Line up 3 boys and 2 girls with the girls apart.
> 남학생 3! = 6 || boys: 3! = 6
> 자리 4개에 여학생 2명: 4P2 = 12 || 2 girls in 4 slots: 4P2 = 12
> 6 × 12 = 72
^ 전체 120 − 이웃 48 = 72. 똑같아요! // Total 120 − together 48 = 72. The same!
? 남학생 3명과 여학생 3명이 번갈아 서는 방법은? // Alternate 3 boys and 3 girls.
> 3! × 3! = 36
> 36 × 2 = 72 :: 누가 먼저 서느냐로 2가지 // Either can start
? 여학생 3명이 서로 이웃하지 않게 남학생 4명과 한 줄로 설 때, 양 끝에 모두 남학생이 서는 방법은? // Line up 4 boys and 3 girls with no two girls together and a boy at both ends.
> 남학생 4! = 24 || boys: 4! = 24
> 양 끝을 뺀 사이 3자리에 여학생 3명: 3! = 6 || 3 girls in the 3 inner gaps: 3! = 6
> 24 × 6 = 144
! 묶음 안의 순서를 잊는다 :: AB와 BA는 다르다 // Forget the order inside the bundle :: AB and BA differ
! 3명이 이웃하지 않는 경우 = 전체 − 3명이 모두 이웃 :: 두 명만 붙은 경우가 남는다. 끼워 넣기를 쓴다 // None of 3 together = total − all 3 together :: Pairs would remain; use slots
! 3명 사이의 자리는 2개뿐이다 :: 양 끝도 있어 4개 // Three people make 2 slots :: Both ends count: 4
& 6명 중 특정한 3명이 이웃하면? :: 4! × 3! = 144 // 6 people, 3 particular ones together? :: 4! × 3! = 144
& 남 2명, 여 1명이 번갈아 서면? :: 2가지 // 2 boys and 1 girl alternate? :: 2
& 남 4명을 세우면 끼울 자리는? :: 5자리 // Slots around 4 boys? :: 5
* 이웃은 묶고, 안 이웃은 사이에 끼운다. // Together: tie. Apart: slot in.
# 조합
~ 피자 토핑 7가지 중 2가지를 고르면? 버섯 다음 치즈, 치즈 다음 버섯. 피자는 똑같아요! 순서가 없는 뽑기, 조합이에요. // Pick 2 of 7 pizza toppings. Mushroom then cheese, or cheese then mushroom: the same pizza! Choosing without order is a combination.
= 순열을 나누기 // Divide the permutations
$ nCr = {nPr|r!} = {n!|r!(n − r)!}
+ 뽑힌 r명을 줄 세우는 r! 가지가 모두 같은 뽑기예요. 그만큼 겹쳐 세었으니 나눠요. // The r! orders of the same r people are one choice, so divide by them.
@ tb; r,0,1,2,3,4,5,6,7/7Cr,1,7,21,35,35,21,7,1 :: 좌우가 똑같다 : 7C2 = 7C5 // Symmetric: 7C2 = 7C5
= 거울 성질 // The mirror property
$ nCr = nC(n − r)
- r이 절반보다 크면 버릴 사람을 고르는 쪽으로 바꿔요. // If r is more than half, choose who is left out instead.
- 위에서 r개를 곱하고, 아래에 r!을 써요. // Multiply r numbers on top and put r! below.
- 약분한 뒤 곱해요. // Cancel, then multiply.
= 도형 세기 // Counting shapes
% 문제 ; 조합 / 점 n개로 만드는 선분 (세 점이 한 직선에 없다) ; nC2 / 삼각형 ; nC3 / n각형의 대각선 ; nC2 − n / 가로선 m개, 세로선 n개의 직사각형 ; mC2 × nC2 // problem ; combination / segments from n points, no three in line ; nC2 / triangles ; nC3 / diagonals of an n-gon ; nC2 − n / rectangles from m horizontal and n vertical lines ; mC2 × nC2
? 7C2 의 값은? // Find 7C2.
> {7 × 6|2 × 1}
> 21
? 10C8 을 쉽게 구하세요. // Find 10C8 the easy way.
> 10C8 = 10C2 :: 버릴 2개를 고른다 // Choose the 2 left out
> {10 × 9|2} = 45
? 원 위의 7개 점으로 만들 수 있는 삼각형은? // How many triangles from 7 points on a circle?
> 점 3개를 고른다: 7C3 || choose 3 points: 7C3 :: 원 위의 세 점은 한 직선에 있지 않다 // No three are in line
> {7 × 6 × 5|3 × 2 × 1} = 35
? 9명을 3명씩 세 조로 나누는 방법은? (조에 이름이 없다) // Split 9 people into three unnamed groups of 3.
> 9C3 × 6C3 × 3C3 = 84 × 20 × 1 = 1680
> 조의 순서 3! = 6 으로 나눈다 || divide by the 3! = 6 orders of the groups :: 이름이 없으면 조를 바꾸어도 같다 // Unnamed groups can be swapped
> 1680 ÷ 6 = 280
! 7C2 = 7 × 6 = 42 :: 2!로 나눈다 // 7C2 = 7 × 6 = 42 :: Divide by 2!
! 인원이 같은 조로 나누고 순서를 나누지 않는다 :: 같은 크기의 조가 k개면 k!로 나눈다 // Ignore the order of equal groups :: With k equal groups divide by k!
! 대표 2명도 순열이다 :: 자격이 같으면 조합 // Two representatives is a permutation :: Same job: combination
& 6C0은? :: 1 // 6C0? :: 1
& 8C3은? :: 56 // 8C3? :: 56
& nC2 = 15이면 n은? :: 6 // nC2 = 15. n? :: 6
* 순서가 없으면 r!로 나눈다. nCr = nC(n − r). // No order: divide by r!. nCr = nC(n − r).
# 적어도
~ "적어도 한 명은 숙제를 안 했다"를 세려면 1명, 2명, 3명, … 다 세야 할까요? 거꾸로 "모두 숙제를 했다"를 전체에서 빼면 한 번에 끝! // To count “at least one forgot the homework”, must you count one, two, three…? No: take “everyone did it” away from the total. Done!
= 뒤집기 // Flip it
$ (적어도 하나) = (전체) − (하나도 없음) // (at least one) = (total) − (none)
@ bar; 15:15; 6:6 :: 7명 중 2명 21가지 = 여학생이 있는 15가지 + 모두 남학생 6가지 // 21 pairs from 7 = 15 with a girl + 6 all boys
% 말 ; 반대말 / 적어도 하나는 A ; 모두 A가 아니다 / 모두 A ; 적어도 하나는 A가 아니다 / 적어도 둘 ; 0개 또는 1개 / 곱이 짝수 ; 모두 홀수 // phrase ; opposite / at least one is A ; none is A / all are A ; at least one is not A / at least two ; none or one / product is even ; all are odd
= 언제 뒤집을까 // When to flip
- 세어야 할 경우가 몇 가지인지 적어 봐요. // List the cases you would have to count.
- 반대쪽 경우가 더 적으면 뒤집어요. // If the opposite has fewer cases, flip.
- 전체와 반대를 같은 방법으로 세요. 순서가 있으면 둘 다 순열! // Count both the same way: with order in both, or in neither.
? 남 4명, 여 3명 중 2명을 뽑을 때 여학생이 적어도 1명인 경우는? // Choose 2 from 4 boys and 3 girls with at least one girl.
> 전체 7C2 = 21 || total 7C2 = 21
> 모두 남학생 4C2 = 6 || all boys 4C2 = 6
> 21 - 6 = 15
? A, B, C, D, E를 한 줄로 세울 때 적어도 한쪽 끝에 A 또는 B가 오는 경우는? // Line up A, B, C, D, E with A or B at one end at least.
> 전체 5! = 120 || total 5! = 120
> 양 끝이 모두 C, D, E: 3P2 × 3! = 36 || both ends from C, D, E: 3P2 × 3! = 36
> 120 - 36 = 84
? 1에서 9까지에서 서로 다른 3개를 뽑아 곱이 짝수인 경우는? // Choose 3 different numbers from 1 to 9 with an even product.
> 전체 9C3 = 84 || total 9C3 = 84
> 모두 홀수 5C3 = 10 || all odd 5C3 = 10
> 84 - 10 = 74
? 10명 중 4명을 뽑을 때, 갑과 을 가운데 적어도 한 명이 뽑히는 경우는? // Choose 4 of 10 people including at least one of two named people.
> 전체 10C4 = 210 || total 10C4 = 210
> 둘 다 안 뽑힌다: 8C4 = 70 || neither: 8C4 = 70
> 140
! "적어도 1명"의 반대는 "1명" :: 0명이다 // The opposite of “at least 1” is “exactly 1” :: It is none
! 여학생 1명을 먼저 뽑고(3) 나머지에서 1명(6) → 18 :: 여학생 둘인 경우를 두 번 세었다 // Pick a girl (3), then anyone (6) → 18 :: Two-girl pairs are counted twice
! "적어도 둘"에서 0개만 뺀다 :: 1개인 경우도 뺀다 // For “at least two” subtract only none :: Subtract exactly one too
& 동전 4개를 던져 적어도 하나가 앞면인 경우는? :: 16 − 1 = 15 // 4 coins, at least one head? :: 16 − 1 = 15
& 5명 중 3명을 뽑을 때 A가 뽑히는 경우는? :: 4C2 = 6 // Choose 3 of 5 including A? :: 4C2 = 6
& 주사위 두 개의 곱이 짝수인 경우는? :: 36 − 9 = 27 // Two dice with even product? :: 36 − 9 = 27
* "적어도"가 보이면 전체에서 "하나도 없음"을 뺀다. // See “at least”? Subtract “none” from the total.`;

  W.h1u4 = `
# 행렬의 뜻
~ 게임 캐릭터의 능력치 표, 우리 반 성적표, 사진의 밝기 값. 모두 숫자를 네모나게 늘어놓은 것이에요. 이 네모에 이름을 붙이면 표 하나를 숫자 하나처럼 계산할 수 있어요! // Character stats, a mark sheet, the brightness values of a photo: all are numbers in a rectangle. Give the rectangle a name and you can calculate with a whole table as if it were one number!
= 읽는 법 // How to read it
$ A = ⟦3,1,4;0,5,2⟧
@ tb; ,1열//col 1,2열//col 2,3열//col 3/1행//row 1,3,1,4/2행//row 2,0,5,2 :: 가로줄이 행, 세로줄이 열. 2 × 3 행렬 // Rows go across, columns go down: a 2 × 3 matrix
+ 크기는 언제나 (행의 수) × (열의 수), 자리도 행을 먼저 말해요. a₂₃ 은 2행 3열의 수, 위에서는 2예요. // Size is always rows × columns, and places name the row first. a₂₃ is row 2, column 3: here, 2.
= 서로 같은 행렬 // Equal matrices
- 크기가 같은지 확인해요. // Check that the sizes match.
- 같은 자리끼리 모두 같다고 식을 세워요. // Set each matching pair equal.
- 식을 풀어요. 2 × 2 이면 식이 네 개! // Solve: a 2 × 2 gives four equations!
= 특별한 이름 // Special names
% 이름 ; 모양 / 정사각행렬 ; 행과 열의 수가 같다 / 영행렬 O ; 모두 0 / 단위행렬 E ; 대각선만 1, 나머지 0 / 행행렬, 열행렬 ; 한 줄뿐 // name ; shape / square matrix ; as many rows as columns / zero matrix O ; all 0 / identity E ; 1 on the diagonal, 0 elsewhere / row or column matrix ; just one line
? A = ⟦3,1,4;0,5,2⟧ 의 크기와 a₂₁은? // For A = ⟦3,1,4;0,5,2⟧, give the size and a₂₁.
> 행 2개, 열 3개 → 2 × 3 || 2 rows, 3 columns → 2 × 3
> 2행 1열 → 0 || row 2, column 1 → 0
? a_ij = i + 2j 인 2 × 2 행렬은? // Write the 2 × 2 matrix with a_ij = i + 2j.
> a₁₁ = 3,  a₁₂ = 5 :: i = 1, j = 1, 2
> a₂₁ = 4,  a₂₂ = 6 :: i = 2
> ⟦3,5;4,6⟧
? ⟦x,3;2,y⟧ = ⟦5,3;2,x − 1⟧ 일 때 y는? // If ⟦x,3;2,y⟧ = ⟦5,3;2,x − 1⟧, find y.
> x = 5 :: 1행 1열 // Row 1, column 1
> y = x - 1 = 4 :: 2행 2열 // Row 2, column 2
? 세 도시 사이의 길을 나타낸 행렬에서 a_ij는 i에서 j로 바로 가는 길의 수입니다. A = ⟦0,2,1;2,0,0;1,0,0⟧ 일 때 1번 도시에 이어진 길은 모두 몇 개일까요? // a_ij counts direct roads from city i to j. For A = ⟦0,2,1;2,0,0;1,0,0⟧, how many roads touch city 1?
> 1행을 읽는다: 0, 2, 1 || read row 1: 0, 2, 1
> 0 + 2 + 1 = 3
! a₂₃ 을 2열 3행으로 읽는다 :: 행이 먼저, 2행 3열 // Read a₂₃ as column 2, row 3 :: Row first
! 수가 같으면 모양이 달라도 같은 행렬이다 :: 크기와 자리까지 같아야 한다 // Same numbers, so equal :: Size and places must match too
! 2 × 3 행렬에는 수가 5개 :: 2 × 3 = 6개 // A 2 × 3 matrix has 5 numbers :: 2 × 3 = 6
& 3 × 1 행렬은 몇 행 몇 열? :: 3행 1열 // A 3 × 1 matrix has? :: 3 rows, 1 column
& a_ij = i × j인 2 × 2 행렬은? :: ⟦1,2;2,4⟧ // The 2 × 2 matrix a_ij = i × j? :: ⟦1,2;2,4⟧
& 4 × 4 단위행렬에 1은 몇 개? :: 4개 // How many 1s in the 4 × 4 identity? :: 4
* 행 먼저, 열 나중. 같으려면 크기와 모든 자리가 같다. // Rows first, columns second. Equal means same size and every place equal.
# 덧셈, 뺄셈, 실수배
~ 1월 판매표와 2월 판매표를 더하려면? 같은 가게, 같은 물건끼리 더하면 돼요. 행렬의 덧셈이 바로 그거예요. 외울 게 없죠! // To add the January and February sales tables, add the same shop and item. That is matrix addition. Nothing to memorize!
= 같은 자리끼리 // Place by place
$ ⟦a,b;c,d⟧ + ⟦p,q;r,s⟧ = ⟦a + p,b + q;c + r,d + s⟧
$ k⟦a,b;c,d⟧ = ⟦ka,kb;kc,kd⟧
@ tb; 1월//Jan,사과//apple,배//pear/가//A,1,2/나//B,3,4
@ tb; 2월//Feb,사과//apple,배//pear/가//A,5,0/나//B,−1,2 :: 두 달의 합은 ⟦6,2;2,6⟧ (−1은 반품 하나) // Together: ⟦6,2;2,6⟧ (−1 is one returned item)
= 문자식처럼 // Just like algebra
% 성질 ; 식 / 교환법칙 ; A + B = B + A / 결합법칙 ; (A + B) + C = A + (B + C) / 분배법칙 ; k(A + B) = kA + kB / 영행렬 ; A + O = A, A − A = O // property ; formula / commutative ; A + B = B + A / associative ; (A + B) + C = A + (B + C) / distributive ; k(A + B) = kA + kB / zero ; A + O = A, A − A = O
- 행렬 방정식은 이항해서 X = … 꼴로 먼저 정리해요. // Solve matrix equations for X first.
- 그다음에 숫자를 넣어요. // Only then put in numbers.
= 크기가 다르면 // Different sizes
+ 2 × 2 와 2 × 3 은 더할 수 없어요. 짝이 없는 칸이 생기거든요. // You cannot add a 2 × 2 and a 2 × 3: some places have no partner.
? ⟦1,2;3,4⟧ + ⟦5,0;−1,2⟧ 는? // ⟦1,2;3,4⟧ + ⟦5,0;−1,2⟧?
> 1 + 5,  2 + 0,  3 - 1,  4 + 2
> ⟦6,2;2,6⟧
? A = ⟦2,−1;0,3⟧ 일 때 3A는? // If A = ⟦2,−1;0,3⟧, find 3A.
> 모든 칸에 3을 곱한다 || multiply every entry by 3
> ⟦6,−3;0,9⟧
? 2X + A = B 이고 A = ⟦1,0;2,1⟧, B = ⟦5,4;0,3⟧ 일 때 X는? // 2X + A = B with A = ⟦1,0;2,1⟧, B = ⟦5,4;0,3⟧. Find X.
> 2X = B - A = ⟦4,4;−2,2⟧
> X = ⟦2,2;−1,1⟧ :: {1|2}을 곱한다 // Multiply by {1|2}
? X + Y = ⟦5,1;2,7⟧, X − Y = ⟦1,3;0,−1⟧ 일 때 X, Y는? // X + Y = ⟦5,1;2,7⟧ and X − Y = ⟦1,3;0,−1⟧. Find X and Y.
> 2X = ⟦6,4;2,6⟧ → X = ⟦3,2;1,3⟧ :: 두 식을 더한다 // Add the two
> Y = ⟦5,1;2,7⟧ - ⟦3,2;1,3⟧ = ⟦2,−1;1,4⟧
! 3A에서 한 칸만 3배 한다 :: 모든 칸에 곱한다 // Triple only one entry :: Every entry
! 2X + A = B → X = {B|2} − A :: A도 2로 나눈다. {1|2}(B − A) // 2X + A = B → X = {B|2} − A :: Halve A too: {1|2}(B − A)
! A + 2 처럼 행렬에 수를 더한다 :: 크기가 다르다. A + 2E 는 된다 // Add a number as in A + 2 :: Sizes differ; A + 2E is fine
& ⟦1,2⟧ − ⟦3,5⟧는? :: ⟦−2,−3⟧ // ⟦1,2⟧ − ⟦3,5⟧? :: ⟦−2,−3⟧
& A − 2A + 3A는? :: 2A // A − 2A + 3A? :: 2A
& X + A = O이면 X는? :: −A // X + A = O. X? :: −A
* 같은 자리끼리 더하고, 실수배는 모든 자리에. // Add place by place; a multiple scales every entry.
# 곱셈
~ 행렬의 곱셈은 이상해요. 같은 자리끼리 곱하는 게 아니거든요! 하지만 영수증을 떠올리면 당연해져요. 개수 × 값을 더하는 것, 매일 하는 계산이죠. // Matrix multiplication looks odd: you do not multiply matching places! But think of a shopping bill: count × price, then add. You do it every day.
= 행 × 열 // Row × column
$ ⟦a,b;c,d⟧ ⟦p;q⟧ = ⟦ap + bq;cp + dq⟧
@ tb; ,가게 가//shop A,가게 나//shop B/사과//apple,800,900/배//pear,1000,900 :: 사과 2개, 배 3개 : 가 2 × 800 + 3 × 1000, 나 2 × 900 + 3 × 900 // 2 apples, 3 pears: A 2 × 800 + 3 × 1000, B 2 × 900 + 3 × 900
= 곱할 수 있을까? // Can you multiply?
$ (m × n)(n × p) → m × p
+ 가운데 두 수가 같아야 해요. 앞 행렬의 가로 길이와 뒤 행렬의 세로 길이가 맞아야 짝이 지어지니까요. 바깥의 두 수가 결과의 크기! // The two inner numbers must match so that a row and a column pair up. The outer two give the size of the answer!
= 손으로 하는 순서 // By hand
- 앞 행렬의 1행을 왼손 손가락으로, 뒤 행렬의 1열을 오른손 손가락으로 짚어요. // Left finger on row 1 of the first, right finger on column 1 of the second.
- 짝지어 곱하고 모두 더해 1행 1열에 써요. // Multiply in pairs, add, write in row 1, column 1.
- 오른손을 다음 열로 옮겨요. 열이 끝나면 왼손을 다음 행으로! // Move the right finger to the next column; when the columns end, move the left to the next row.
% 앞 ; 뒤 ; 결과 / 1 × 2 ; 2 × 1 ; 1 × 1 / 2 × 1 ; 1 × 2 ; 2 × 2 / 2 × 3 ; 2 × 3 ; 곱할 수 없다 // first ; second ; result / 1 × 2 ; 2 × 1 ; 1 × 1 / 2 × 1 ; 1 × 2 ; 2 × 2 / 2 × 3 ; 2 × 3 ; impossible
? ⟦1,2⟧ ⟦3;4⟧ 는? // ⟦1,2⟧ ⟦3;4⟧?
> 1 × 3 + 2 × 4 :: 짝지어 곱하고 더한다 // Multiply in pairs and add
> 11
? ⟦1,2;0,1⟧ ⟦3,1;2,5⟧ 는? // ⟦1,2;0,1⟧ ⟦3,1;2,5⟧?
> 1행: 1 × 3 + 2 × 2 = 7,  1 × 1 + 2 × 5 = 11 || row 1: 1 × 3 + 2 × 2 = 7,  1 × 1 + 2 × 5 = 11
> 2행: 0 × 3 + 1 × 2 = 2,  0 × 1 + 1 × 5 = 5 || row 2: 0 × 3 + 1 × 2 = 2,  0 × 1 + 1 × 5 = 5
> ⟦7,11;2,5⟧
? 사과 2개, 배 3개를 삽니다. 값이 가게 가: 800원, 1000원, 나: 900원, 900원일 때 행렬로 구하면? // Buy 2 apples and 3 pears. Shop A charges 800 and 1000, shop B 900 and 900. Use matrices.
> ⟦2,3⟧ ⟦800,900;1000,900⟧
> 2 × 800 + 3 × 1000 = 4600,  2 × 900 + 3 × 900 = 4500
> ⟦4600,4500⟧ :: 가게 나가 더 싸다 // Shop B is cheaper
? ⟦1,a;2,3⟧ ⟦2;1⟧ = ⟦5;b⟧ 일 때 a, b는? // If ⟦1,a;2,3⟧ ⟦2;1⟧ = ⟦5;b⟧, find a and b.
> 2 + a = 5 → a = 3
> 4 + 3 = b → b = 7
! 같은 자리끼리 곱한다 :: 행과 열을 짝짓는다 // Multiply matching places :: Pair rows with columns
! (2 × 3)(2 × 3) 을 곱한다 :: 가운데 3과 2가 달라 곱할 수 없다 // Multiply (2 × 3)(2 × 3) :: The inner 3 and 2 differ
! A^2 은 모든 칸을 제곱한 것 :: A × A 를 행 × 열로 계산한다 // A^2 squares every entry :: Compute A × A row by column
& ⟦2,0;0,3⟧ ⟦1;1⟧은? :: ⟦2;3⟧ // ⟦2,0;0,3⟧ ⟦1;1⟧? :: ⟦2;3⟧
& (3 × 2)(2 × 4)의 크기는? :: 3 × 4 // Size of (3 × 2)(2 × 4)? :: 3 × 4
& ⟦1;2⟧ ⟦3,4⟧는? :: ⟦3,4;6,8⟧ // ⟦1;2⟧ ⟦3,4⟧? :: ⟦3,4;6,8⟧
* 앞의 행 × 뒤의 열. 가운데 수가 같아야 곱한다. // Row of the first × column of the second; the inner numbers must match.
# 곱셈의 성질
~ 양말을 신고 신발을 신는 것과, 신발을 신고 양말을 신는 것. 결과가 전혀 다르죠? 행렬도 순서를 바꾸면 결과가 달라져요! // Socks then shoes, or shoes then socks: quite different results! Matrices care about order too.
= 되는 것과 안 되는 것 // What works and what does not
% 성질 ; 행렬에서는? / AB = BA ; 보통 안 된다 / (AB)C = A(BC) ; 된다 / A(B + C) = AB + AC ; 된다 / AB = O 이면 A = O 또는 B = O ; 안 된다 / AB = AC 이면 B = C ; 안 된다 // property ; for matrices? / AB = BA ; usually false / (AB)C = A(BC) ; true / A(B + C) = AB + AC ; true / AB = O means A = O or B = O ; false / AB = AC means B = C ; false
@ ce; A,B; AB ≠ BA :: 순서를 지켜야 한다 // Keep the order
= 곱셈 공식도 다시 // Special products revisited
$ (A + B)^2 = A^2 + AB + BA + B^2
$ (A + B)(A − B) = A^2 − AB + BA − B^2
+ AB = BA 일 때만 익숙한 A^2 + 2AB + B^2, A^2 − B^2 이 돼요. // Only when AB = BA do these become the familiar A^2 + 2AB + B^2 and A^2 − B^2.
= 안전하게 계산하기 // Working safely
- 전개할 때 앞의 것은 앞에, 뒤의 것은 뒤에 그대로 써요. // When expanding, keep first factors first and last factors last.
- 묶을 때도 같은 쪽에서만 묶어요. AB + AC = A(B + C) // Factor only from the same side: AB + AC = A(B + C)
- E는 누구와도 순서를 바꿀 수 있어요. AE = EA // E can swap with anything: AE = EA
? A = ⟦0,1;0,0⟧, B = ⟦1,0;0,0⟧ 일 때 AB와 BA는? // For A = ⟦0,1;0,0⟧ and B = ⟦1,0;0,0⟧, find AB and BA.
> AB = ⟦0,0;0,0⟧
> BA = ⟦0,1;0,0⟧ :: 서로 다르다! // They differ!
? 위에서 AB = O 인데 A, B는 영행렬일까요? // There AB = O. Is A or B the zero matrix?
> A에도 B에도 1이 있다 || both A and B contain a 1
> 아니다 || No :: 0이 아닌 것끼리 곱해 O가 될 수 있다 // Non-zero matrices can multiply to O
? AB = BA 일 때 (A + B)(A − B)는? // If AB = BA, find (A + B)(A − B).
> A^2 - AB + BA - B^2
> A^2 - B^2 :: 가운데가 지워진다 // The middle cancels
? A + B = E, AB = O 일 때 A^2 과 B^2 을 간단히 하세요. // If A + B = E and AB = O, simplify A^2 and B^2.
> A(A + B) = AE → A^2 + AB = A → A^2 = A :: 왼쪽에 A를 곱한다 // Multiply by A on the left
> (A + B)B = EB → AB + B^2 = B → B^2 = B :: 오른쪽에 B를 곱한다 // Multiply by B on the right
> A^2 = A,  B^2 = B
! (A + B)^2 = A^2 + 2AB + B^2 :: AB = BA 일 때만 // (A + B)^2 = A^2 + 2AB + B^2 :: Only if AB = BA
! AB + CA = A(B + C) :: A가 다른 쪽에 있어 묶을 수 없다 // AB + CA = A(B + C) :: A is on different sides
! AB = O 이면 A = O 또는 B = O :: 수와 다르다 // AB = O means A = O or B = O :: Not as with numbers
& (AB)^2은? :: ABAB // (AB)^2? :: ABAB
& (A + E)^2은? :: A^2 + 2A + E // (A + E)^2? :: A^2 + 2A + E
& (A + E)(A − E)는? :: A^2 − E // (A + E)(A − E)? :: A^2 − E
* 순서를 지켜라. AB와 BA는 다를 수 있다. // Keep the order: AB and BA may differ.
# 단위행렬과 영행렬
~ 어떤 수에 1을 곱해도 그대로, 0을 곱하면 0. 행렬 나라에도 1과 0이 살아요. 이름은 E와 O! // Times 1 changes nothing, times 0 gives 0. The land of matrices has its own 1 and 0: E and O!
= 두 주인공 // Two leading roles
$ E = ⟦1,0;0,1⟧,  O = ⟦0,0;0,0⟧
$ AE = EA = A,  AO = OA = O
@ gr; -1,4,-1,4; G0,0,1,0; G0,0,0,1; p1,0,(1,0); p0,1,(0,1); p2,3 :: E는 모든 점을 제자리에 두는 "아무 일도 안 하기" 기계 // E is the do-nothing machine: every point stays put
= 거듭제곱의 규칙 찾기 // Patterns in powers
- A^2, A^3 을 직접 구해요. // Work out A^2 and A^3.
- 자리마다 어떻게 변하는지 규칙을 찾아요. // Look for the pattern in each place.
- 큰 지수를 넣어요. E나 −E가 나오면 되풀이돼요. // Jump to the large power. If E or −E appears, it repeats.
% 처음 나온 것 ; 이용 / A^2 = E ; 짝수 제곱은 E, 홀수 제곱은 A / A^3 = E ; 지수를 3으로 나눈 나머지 / A^2 = −E ; A^4 = E, 네 박자 / A^2 = kA ; A^n = k^(n − 1) A // first found ; use / A^2 = E ; even powers E, odd powers A / A^3 = E ; remainder of the exponent by 3 / A^2 = −E ; A^4 = E, a cycle of four / A^2 = kA ; A^n = k^(n − 1) A
? A = ⟦1,1;0,1⟧ 일 때 A^2, A^3 은? // For A = ⟦1,1;0,1⟧, find A^2 and A^3.
> A^2 = ⟦1,2;0,1⟧
> A^3 = A^2 A = ⟦1,3;0,1⟧
? 위의 A로 A^100 은? // For that A, find A^100.
> 오른쪽 위의 수 = 지수 || the top right number = the exponent
> ⟦1,100;0,1⟧
? A^2 = E 일 때 A^7 은? // If A^2 = E, find A^7.
> A^7 = (A^2)^3 A = E^3 A
> A
? A = ⟦0,−1;1,0⟧ 일 때 A^2026 은? // For A = ⟦0,−1;1,0⟧, find A^2026.
> A^2 = ⟦−1,0;0,−1⟧ = -E
> A^4 = E → 2026 = 4 × 506 + 2
> A^2026 = A^2 = -E :: 허수 i와 똑같은 네 박자! // The same four beats as i!
! E = ⟦1,1;1,1⟧ :: 대각선만 1이다 // E = ⟦1,1;1,1⟧ :: Only the diagonal is 1
! A^2 = E 이면 A = E 또는 A = −E :: ⟦0,1;1,0⟧ 도 제곱하면 E // A^2 = E means A = E or −E :: ⟦0,1;1,0⟧ squares to E too
! A^2 = A 이면 A = O 또는 A = E :: ⟦1,0;0,0⟧ 도 된다 // A^2 = A means A = O or E :: ⟦1,0;0,0⟧ works too
& E^10은? :: E // E^10? :: E
& ⟦2,0;0,3⟧의 세제곱은? :: ⟦8,0;0,27⟧ // Cube of ⟦2,0;0,3⟧? :: ⟦8,0;0,27⟧
& A^3 = E이면 A^20은? :: A^2 // A^3 = E. A^20? :: A^2
* E는 1, O는 0. 거듭제곱은 작은 것부터 규칙을 찾는다. // E is 1, O is 0. For powers, start small and find the pattern.`;
})(typeof window !== 'undefined' ? window : globalThis);
