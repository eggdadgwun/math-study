/* 중1 심화 카드. 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.deepText;

  W.g1u1 = `
# 1부터 100까지 곱하면 끝에 0이 몇 개? // How many zeros end 1 × 2 × … × 100?
@ ce; 5,10,15,20,25,30 :: 5의 배수마다 5가 하나씩, 25에는 5가 두 개 // Each multiple of 5 gives one 5, and 25 gives two
k 3,2
~ 1부터 100까지 모두 곱한 수는 158자리나 돼요. 계산기로도 끝까지 볼 수 없는데, 끝에 붙는 0의 개수는 알 수 있어요. // The product of 1 to 100 has 158 digits. No calculator shows them all, yet we can count the zeros at the end.
? 1 × 2 × 3 × … × 100을 계산하면 끝에 0이 연달아 몇 개 붙을까요? // How many zeros are at the end of 1 × 2 × 3 × … × 100?
- 끝의 0 하나는 10, 곧 2 × 5 한 쌍에서 나온다 // Each final zero comes from a 10, which is one pair 2 × 5
- 2는 넉넉하므로 5의 개수만 센다 // There are plenty of 2s, so count only the 5s
- 25의 배수에는 5가 하나 더 있다 // Multiples of 25 hold an extra 5
> 100 ÷ 5 = 20 :: 5의 배수는 20개 // There are 20 multiples of 5
> 100 ÷ 25 = 4 :: 25, 50, 75, 100은 5를 하나씩 더 가진다 // 25, 50, 75 and 100 each have one more 5
> 20 + 4 = 24 :: 5가 모두 24개. 0은 24개 // 24 fives in all, so 24 zeros
^ 2는 짝수만 세어도 50개가 넘으므로 5와 짝을 짓고도 남아요. // The even numbers alone give over 50 twos, more than enough to pair with the fives.
? 1부터 250까지 곱하면 끝에 0이 몇 개 붙을까요? // How many zeros end the product of 1 to 250?
> 250 ÷ 5 = 50, 250 ÷ 25 = 10, 250 ÷ 125 = 2 :: 125에는 5가 세 개 // 125 holds three 5s
> 50 + 10 + 2 = 62 :: 0은 62개 // 62 zeros
? 1부터 n까지 곱한 수의 끝에 0이 꼭 5개 붙는 자연수 n이 있을까요? // Is there an n for which the product of 1 to n ends in exactly 5 zeros?
> n = 24 → 4 :: 5, 10, 15, 20에서 5가 4개 // 5, 10, 15 and 20 give four 5s
> n = 25 → 6 :: 25가 5를 두 개 한꺼번에 준다. 5개는 건너뛴다 // 25 brings two 5s at once, so 5 is skipped. No such n
! 10의 배수가 10개이므로 0은 10개 :: 5와 2가 따로 있어도 10이 된다. 5를 세어야 한다 // There are 10 multiples of 10, so 10 zeros :: A 5 and a 2 from different numbers also make 10. Count the 5s
* 끝의 0은 5의 개수. 25, 125에 숨은 5도 잊지 않는다. // Zeros at the end count the 5s, including those hidden in 25 and 125.
---
: 백 개의 수를 모두 곱한 어마어마한 수가 있어요. 그 수를 구하지 않고 끝에 붙은 영의 개수만 알아낼 거예요. // Picture a gigantic number, one hundred numbers multiplied together. We will find only how many zeros it ends with.
? 끝에 영이 하나 붙으려면 무엇을 곱해야 할까요? // What do you have to multiply by to get one more zero?
$ 10 = 2 × 5 :: 십이죠. 그런데 십은 이와 오로 쪼개져요. 이와 오가 한 쌍 있을 때마다 영이 하나 생겨요. // Ten. And ten splits into two and five. Every pair of a two and a five makes one zero.
: 이는 짝수마다 나오니 아주 흔해요. 귀한 쪽은 오예요. 그러니 오만 세면 돼요. // Twos are everywhere, one in every even number. Fives are the rare ones, so count only the fives.
$ 100 ÷ 5 = 20 :: 오의 배수가 스무 개. 여기서 멈추면 아깝게 틀려요. // Twenty multiples of five. Stop here and you just miss the answer.
$ 25 = 5 × 5 :: 이십오에는 오가 두 개 들어 있어요. 오십, 칠십오, 백도 마찬가지고요. // Twenty-five hides two fives. So do fifty, seventy-five and one hundred.
$ 20 + 4 = 24 :: 숨은 오 네 개를 더하면 스물넷. 영은 스물네 개예요. // Add the four hidden fives: twenty-four. The number ends in twenty-four zeros.
: 큰 수가 무서워 보여도 소인수로 쪼개면 속이 훤히 보여요. 이것이 소인수분해의 힘이에요. // A huge number looks scary, but its prime factors let you see inside. That is the power of prime factorization.
# 최대공약수와 최소공배수로 두 수 되찾기 // Recover two numbers from their GCF and LCM
@ vn; 5; 6; 6; ; 30; 36 :: 가운데가 최대공약수, 세 칸을 모두 곱하면 최소공배수 // The middle is the GCF; all three parts multiplied give the LCM
k 5,3
~ 누군가 두 수를 지워 버리고 쪽지만 남겼어요. "최대공약수 6, 최소공배수 180, 두 수의 합은 66." // Someone erased two numbers and left a note: "GCF 6, LCM 180, and the numbers add to 66."
? 지워진 두 수는 무엇일까요? // What were the two numbers?
- 두 수를 6a, 6b로 놓는다. a와 b는 서로소이다 // Write them as 6a and 6b, where a and b share no factor
- 최소공배수는 6ab이다 // The LCM is 6ab
- 합과 곱이 맞는 a, b를 찾는다 // Find a and b with the right sum and product
> 6 × a × b = 180 → ab = 30 :: 최소공배수 // From the LCM
> 6a + 6b = 66 → a + b = 11 :: 합 // From the sum
> a = 5, b = 6 :: 곱 30, 합 11이고 서로소 // Product 30, sum 11, and no common factor
> 30, 36
^ 30 × 36 = 1080 = 6 × 180. 두 수의 곱은 최대공약수와 최소공배수의 곱과 같아요. // 30 × 36 = 1080 = 6 × 180. The product of two numbers equals GCF times LCM.
? 최대공약수가 8, 최소공배수가 96인 두 자연수의 쌍을 모두 구하세요. // Find all pairs of numbers with GCF 8 and LCM 96.
> ab = 96 ÷ 8 = 12 :: 서로소인 곱 12 // Product 12 with no common factor
> (1, 12), (3, 4) → (8, 96), (24, 32) :: (2, 6)은 서로소가 아니라 안 된다 // (2, 6) shares a factor, so it is out
? 두 수의 곱이 540이고 최소공배수가 90입니다. 두 수의 최대공약수는? // Two numbers have product 540 and LCM 90. What is their GCF?
> 540 ÷ 90 = 6 :: 곱 = 최대공약수 × 최소공배수 // Product = GCF × LCM
! ab = 30에서 a = 3, b = 10도 된다 :: 서로소이지만 합이 13이다. 합 11도 확인한다 // From ab = 30, a = 3 and b = 10 also work :: They share no factor, but their sum is 13. The sum must be 11
* 최대공약수를 앞으로 꺼내 두 수를 Ga, Gb로 놓는다. // Pull out the GCF: write the numbers as Ga and Gb.
---
: 탐정이 되어 볼까요? 두 수는 지워졌고 단서 세 개만 남았어요. // Let us play detective. Two numbers are gone and only three clues remain.
$ 6a, 6b :: 최대공약수가 육이니까 두 수 모두 육을 품고 있어요. 육을 앞으로 꺼내 볼게요. // The greatest common factor is six, so both numbers contain a six. Pull it out in front.
? 남은 에이와 비에 또 공약수가 있을 수 있을까요? // Could a and b still share a factor?
: 없어요. 있다면 최대공약수가 육보다 커졌을 테니까요. 그래서 에이와 비는 서로소예요. // No. If they did, the greatest common factor would be more than six. So a and b share nothing.
$ 6 × a × b = 180 :: 최소공배수는 함께 가진 육에 각자 가진 에이와 비를 곱한 거예요. 그러면 에이 곱하기 비는 삼십. // The least common multiple is the shared six times each one's own part. So a times b is thirty.
$ a + b = 11 :: 합이 육십육이니 육으로 나누면 십일. // The sum is sixty-six, and dividing by six gives eleven.
$ 5 × 6 = 30, 5 + 6 = 11 :: 곱해서 삼십, 더해서 십일. 오와 육이에요! // Multiply to thirty, add to eleven. Five and six!
: 육을 다시 곱하면 삼십과 삼십육. 단서 세 개가 모두 맞아떨어졌어요. // Put the six back: thirty and thirty-six. All three clues fit.
`;

  W.g1u2 = `
# 길게 이어진 분수가 와르르 지워진다 // A long chain of fractions collapses
@ bar; 1:1/2; 1:1/6; 1:1/12; 1:… :: 항마다 두 분수의 차로 바꾸면 이웃끼리 지워진다 // Turn each term into a difference and neighbours cancel
k 3,5
~ 분모가 1 × 2, 2 × 3, 3 × 4, …, 99 × 100인 분수 99개를 모두 더하라고 해요. 통분은 꿈도 못 꾸겠죠? // You must add 99 fractions with denominators 1 × 2, 2 × 3, 3 × 4, …, 99 × 100. A common denominator is out of the question.
? {1|1 × 2} + {1|2 × 3} + {1|3 × 4} + … + {1|99 × 100} 의 값은? // Find {1|1 × 2} + {1|2 × 3} + {1|3 × 4} + … + {1|99 × 100}.
- 몇 개만 더해 보고 규칙을 짐작한다 // Add a few and guess the pattern
- 항 하나를 두 분수의 차로 바꾼다 // Turn one term into a difference
- 이웃한 수끼리 지운다 // Cancel neighbours
> {1|2 × 3} = {1|2} − {1|3} :: 통분하면 {3 − 2|6} = {1|6} // Check: {3 − 2|6} = {1|6}
> (1 − {1|2}) + ({1|2} − {1|3}) + … + ({1|99} − {1|100}) :: 모든 항을 차로 // Every term as a difference
> 1 − {1|100} = {99|100} :: 가운데가 모두 지워진다 // Everything in the middle cancels
^ 앞의 두 개만 더해도 {1|2} + {1|6} = {2|3} = 1 − {1|3}. 규칙과 맞아요. // The first two alone give {1|2} + {1|6} = {2|3} = 1 − {1|3}. The pattern holds.
? {1|2 × 4} + {1|4 × 6} + {1|6 × 8} 의 값은? // Find {1|2 × 4} + {1|4 × 6} + {1|6 × 8}.
> {1|2 × 4} = {1|2} × ({1|2} − {1|4}) :: 차이가 2이므로 {1|2}을 곱해 준다 // The gap is 2, so multiply by {1|2}
> {1|2} × ({1|2} − {1|8}) = {3|16} :: 가운데가 지워진다 // The middle cancels
? (1 − {1|2}) × (1 − {1|3}) × (1 − {1|4}) × … × (1 − {1|50}) 의 값은? // Find (1 − {1|2}) × (1 − {1|3}) × (1 − {1|4}) × … × (1 − {1|50}).
> {1|2} × {2|3} × {3|4} × … × {49|50} :: 괄호 안을 먼저 계산 // Work out each bracket first
> {1|50} :: 곱셈에서도 이웃끼리 약분된다 // Neighbours cancel in a product too
! {1|2} − {1|4} = {1|2 × 4} :: 실제로는 {1|4}이다. 차이가 1이 아니면 맞춰 주는 수를 곱한다 // {1|2} − {1|4} = {1|2 × 4} :: It is really {1|4}. When the gap is not 1, multiply to correct it
* 더하기 어려우면 빼기로 바꿔서 지운다. // Too hard to add? Turn it into subtraction and cancel.
---
: 분수가 아흔아홉 개예요. 차례로 통분하면 오늘 안에 못 끝나요. 다른 길을 찾아볼게요. // Ninety-nine fractions. With common denominators you would be here all day. Let us find another way.
$ {1|2} + {1|6} = {2|3} :: 두 개만 더해 보니 삼분의 이. // Add just the first two: two thirds.
$ {2|3} + {1|12} = {3|4} :: 하나 더 더하면 사분의 삼. 뭔가 보이지 않나요? // Add one more: three quarters. See something?
? 왜 이렇게 깔끔하게 나올까요? // Why does it come out so neatly?
$ {1|2} − {1|3} = {1|6} :: 비밀은 뺄셈이에요. 육분의 일은 이분의 일에서 삼분의 일을 뺀 것과 같아요. // The secret is subtraction. One sixth is one half minus one third.
: 항마다 이렇게 바꾸면, 앞에서 뺀 삼분의 일을 바로 뒤에서 다시 더해 줘요. 빼고 더하니 사라지죠. // Change every term this way. The one third you just subtracted is added right back by the next term, so it vanishes.
$ 1 − {1|100} = {99|100} :: 도미노처럼 다 지워지고 맨 앞의 일과 맨 끝의 백분의 일만 남아요. // It all falls like dominoes, leaving only the first one and the last one hundredth.
: 접었다 펴는 망원경 같아서 망원경 합이라고도 불러요. 고등학교 수열에서 다시 만날 거예요. // It folds up like a telescope, so it is called a telescoping sum. You will meet it again in high school.
# 두 점에서 잰 거리의 합 // Adding the distances to two points
@ nl; -5; 7; 1; c-3; c5; s-3,5; t-3:−3; t5:5 :: 두 점 사이에 있으면 거리의 합은 늘 8 // Anywhere between the two points the distances add to 8
k 2,3
~ 곧게 뻗은 길 위, −3 위치에 준이네, 5 위치에 서아네 집이 있어요. 두 집까지의 거리의 합이 가장 작은 곳에서 만나려고 해요. // On a straight road, Jun lives at −3 and Seoa at 5. They want to meet where the two distances add to the least.
? x까지의 거리의 합 ∣x + 3∣ + ∣x − 5∣ 의 가장 작은 값과, 그렇게 되는 정수 x의 개수를 구하세요. // Find the least value of ∣x + 3∣ + ∣x − 5∣, and how many integers x give it.
- ∣x − 5∣는 x와 5 사이의 거리, ∣x + 3∣은 x와 −3 사이의 거리이다 // ∣x − 5∣ is the distance from x to 5, and ∣x + 3∣ is the distance from x to −3
- x가 두 점 사이에 있을 때와 밖에 있을 때로 나눈다 // Split into x between the points and x outside
> 5 − (−3) = 8 :: 사이에 있으면 두 거리를 이으면 꼭 두 점 사이의 거리 // Between them, the two distances join up to the whole gap
> 8보다 크다 || more than 8 :: 밖에 있으면 한 구간을 두 번 재게 된다 // Outside, part of the road is measured twice
> 최솟값 8, 정수는 −3부터 5까지 9개 || Least value 8, for 9 integers from −3 to 5
^ x = 0이면 3 + 5 = 8, x = 6이면 9 + 1 = 10이에요. // At x = 0: 3 + 5 = 8. At x = 6: 9 + 1 = 10.
? ∣x + 3∣ + ∣x − 5∣ = 12 인 x를 모두 구하세요. // Solve ∣x + 3∣ + ∣x − 5∣ = 12.
> (12 − 8) ÷ 2 = 2 :: 밖으로 1 나갈 때마다 합이 2 는다 // Each step of 1 outside adds 2 to the sum
> x = 5 + 2 = 7, x = −3 − 2 = −5
? 집이 1, 4, 9 위치에 하나씩 있어요. 거리의 합이 가장 작은 곳은 어디이고 그 합은? // Houses stand at 1, 4 and 9. Where is the sum of the distances least, and what is it?
> x = 4 :: 1과 9 사이면 두 거리의 합은 늘 8이므로 4까지의 거리를 0으로 만든다 // Between 1 and 9 those two always add to 8, so make the distance to 4 zero
> 8 + 0 = 8
! ∣x + 3∣은 3까지의 거리 :: x + 3 = x − (−3)이므로 −3까지의 거리이다 // ∣x + 3∣ is the distance to 3 :: x + 3 = x − (−3), so it is the distance to −3
* 절댓값은 거리다. 식 대신 수직선을 그린다. // Absolute value is distance. Draw the number line instead of juggling the formula.
---
: 준이는 마이너스 삼에, 서아는 오에 살아요. 두 사람이 걷는 거리를 더해서 가장 적게 걷는 약속 장소를 찾아볼까요? // Jun lives at minus three and Seoa at five. Where should they meet so that their walks add up to the least?
$ ∣x − 5∣ :: 절댓값 기호는 무섭게 생겼지만 뜻은 거리예요. 엑스에서 오까지의 거리. // Absolute value bars look scary, but they just mean distance: from x to five.
$ ∣x + 3∣ = ∣x − (−3)∣ :: 더하기 삼은 마이너스 삼을 뺀 거예요. 그러니 마이너스 삼까지의 거리죠. // Plus three means minus negative three, so this is the distance to negative three.
? 가운데인 일에서만 합이 가장 작을까요? // Is the middle point, one, the only best place?
$ 4 + 4 = 8,   1 + 7 = 8 :: 가운데서는 사 더하기 사. 마이너스 이에서는 일 더하기 칠. 어, 똑같이 팔이에요. // In the middle it is four plus four. At minus two it is one plus seven. Eight again!
: 두 집 사이라면 어디든 한쪽이 가까워진 만큼 다른 쪽이 멀어져요. 그래서 합은 그대로예요. // Anywhere between the houses, one walk gets shorter by exactly what the other gains, so the sum stays the same.
$ 9 + 1 = 10 :: 하지만 육으로 나가면 서아네 집 앞을 지나쳐 갔다가 돌아와야 하니 더 길어져요. // But go out to six and you pass a house and must come back, so it gets longer.
: 최솟값은 팔, 두 집 사이의 정수 아홉 곳 모두 정답이에요. // The least sum is eight, and all nine integers between the houses give it.
`;

  W.g1u3 = `
# 겉을 칠한 정육면체를 조각내면 // Cut up a painted cube
@ so; box; 5; 5; 5 :: 겉만 칠하고 한 변이 1인 정육면체 125개로 자른다 // Paint the outside, then cut into 125 unit cubes
k 2,4
~ 한 변이 5인 나무 정육면체의 겉을 모두 빨갛게 칠한 다음, 한 변이 1인 작은 정육면체 125개로 잘랐어요. // The outside of a 5 by 5 by 5 wooden cube is painted red. Then it is cut into 125 unit cubes.
? 빨간 면이 3개, 2개, 1개, 0개인 작은 정육면체는 각각 몇 개일까요? 한 변이 n일 때의 식도 만들어 보세요. // How many small cubes have 3, 2, 1 and 0 red faces? Write expressions for a cube of side n.
- 꼭짓점, 모서리, 면, 속으로 나누어 센다 // Count corners, edges, faces and inside separately
- 양 끝을 빼면 한 줄에 n − 2개가 남는다 // Taking off both ends leaves n − 2 in a row
> 3면: 8 || 3 faces: 8 :: 꼭짓점마다 하나. n과 상관없다 // One at each corner, whatever n is
> 2면: 12(n − 2) = 36 || 2 faces: 12(n − 2) = 36 :: 모서리 12개에 3개씩 // 3 on each of 12 edges
> 1면: 6(n − 2)^2 = 54 || 1 face: 6(n − 2)^2 = 54 :: 면 6개에 9개씩 // 9 on each of 6 faces
> 0면: (n − 2)^3 = 27 || 0 faces: (n − 2)^3 = 27 :: 속에 숨은 정육면체 // The hidden inner cube
^ 8 + 36 + 54 + 27 = 125. 하나도 빠뜨리지 않았어요. // 8 + 36 + 54 + 27 = 125. None is missing.
? 한 면만 칠해진 조각이 96개라면 처음 정육면체의 한 변은? // If 96 pieces have exactly one red face, what was the side of the cube?
> 6(n − 2)^2 = 96 → (n − 2)^2 = 16 :: 6으로 나눈다 // Divide by 6
> n − 2 = 4, n = 6
? 빨간 면이 2개인 조각과 1개인 조각의 수가 같은 것은 n이 얼마일 때일까요? // For which n are there as many pieces with 2 red faces as with 1?
> 12(n − 2) = 6(n − 2)^2 :: 두 식을 같게 놓는다 // Set the two expressions equal
> n − 2 = 2, n = 4 :: 12 × 2 = 24, 6 × 4 = 24 // 12 × 2 = 24 and 6 × 4 = 24
! 한 모서리에 5개씩이니 12 × 5 = 60 :: 모서리의 양 끝은 꼭짓점 조각이라 3면이 칠해져 있다 // There are 5 on each edge, so 12 × 5 = 60 :: The ends of each edge are corner pieces with 3 red faces
* 종류별로 나누어 세고, 모두 더해 전체와 맞춰 본다. // Count by type, then check that the parts add to the whole.
---
: 겉이 빨간 정육면체를 칼로 잘게 잘랐어요. 조각을 주머니에 넣고 하나를 꺼내면 빨간 면이 몇 개일까요? // A red cube is sliced into little cubes. Pull one out of the bag. How many red faces will it have?
: 먼저 어디에 있던 조각인지 생각해요. 꼭짓점, 모서리, 면의 한가운데, 그리고 속. 네 가지뿐이에요. // Think about where each piece came from: a corner, an edge, the middle of a face, or the inside. Only four kinds.
$ 8 :: 꼭짓점은 언제나 여덟 개. 세 면이 바깥이에요. // Corners: always eight, with three faces outside.
? 모서리에는 다섯 개씩 있는데, 다 세면 될까요? // Each edge has five pieces. Do we count them all?
$ 12 × (5 − 2) = 36 :: 양 끝은 이미 꼭짓점으로 셌으니 빼야 해요. 세 개씩 열두 모서리, 서른여섯. // The two ends are corners we already counted, so take them off. Three on each of twelve edges: thirty-six.
$ 6 × (5 − 2)^2 = 54 :: 면에서도 테두리를 벗기면 삼 곱하기 삼, 아홉 개씩이에요. // Peel the border off each face and three by three is left, nine on each.
$ (5 − 2)^3 = 27 :: 껍질을 모두 벗기면 속에 한 변이 삼인 정육면체가 숨어 있어요. // Peel off the whole skin and a cube of side three is hiding inside.
: 오를 엔으로 바꾸기만 하면 어떤 크기라도 풀려요. 문자를 쓰는 까닭이 바로 이거예요. // Swap the five for n and it works for any size. That is exactly why we use letters.
# 평균 속력의 함정 // The average speed trap
@ bar; 2:60 km/h; 3:40 km/h :: 같은 거리라도 느린 쪽에 시간이 더 든다 // For the same distance, the slow part takes longer
k 2,4
~ 할머니 댁에 갈 때는 시속 60 km, 돌아올 때는 길이 막혀 시속 40 km로 달렸어요. 동생이 말해요. "평균은 시속 50 km네!" // You drive to Grandma's at 60 km/h and come back in traffic at 40 km/h. Your brother says, "The average is 50 km/h!"
? 왕복 평균 속력은 정말 시속 50 km일까요? // Is the average speed for the round trip really 50 km/h?
- 거리를 모르므로 x km로 놓는다 // The distance is unknown, so call it x km
- 평균 속력 = 전체 거리 ÷ 전체 시간 // Average speed = total distance ÷ total time
> {x|60} + {x|40} = {5x|120} = {x|24} :: 전체 시간 // Total time
> 2x ÷ {x|24} = 2x × {24|x} = 48 :: x가 지워진다 // The x cancels
> 시속 48 km || 48 km/h
^ x = 120이면 2시간 + 3시간 = 5시간에 240 km, 240 ÷ 5 = 48. // With x = 120: 2 h + 3 h = 5 h for 240 km, and 240 ÷ 5 = 48.
? 갈 때 시속 a km, 올 때 시속 b km이면 왕복 평균 속력은? // Going at a km/h and returning at b km/h, what is the average speed?
> {x|a} + {x|b} = {(a + b)x|ab} :: 전체 시간 // Total time
> {2ab|a + b} :: 2x를 나눈다. 60과 40을 넣으면 48 // Divide 2x by it. With 60 and 40 it gives 48
? 갈 때 시속 40 km였습니다. 왕복 평균이 시속 80 km가 되려면 올 때 얼마로 달려야 할까요? // You went at 40 km/h. How fast must you return to average 80 km/h for the round trip?
> 2x ÷ 80 = {x|40} :: 왕복에 쓸 수 있는 전체 시간 // The total time allowed for the round trip
> {x|40} − {x|40} = 0 :: 가는 데 이미 다 썼다. 불가능 // Going used it all up. It is impossible
! (60 + 40) ÷ 2 = 50 :: 시간이 같을 때만 맞다. 여기서는 거리가 같다 // (60 + 40) ÷ 2 = 50 :: That works only for equal times. Here the distances are equal
* 평균 속력은 속력의 평균이 아니라 전체 거리 ÷ 전체 시간. // Average speed is not the average of the speeds. It is total distance ÷ total time.
---
: 갈 때 육십, 올 때 사십. 그러면 평균은 오십? 많은 어른도 이렇게 답해요. 정말 그런지 따져 볼게요. // Sixty there, forty back. So the average is fifty? Many adults say so. Let us check.
? 할머니 댁까지 몇 킬로미터인지 안 알려 줬어요. 풀 수 있을까요? // Nobody told us the distance. Can we still solve it?
: 모르면 엑스라고 부르면 돼요. 문자는 모르는 수에 붙이는 이름표니까요. // If we do not know it, call it x. A letter is a name tag for an unknown number.
$ {x|60} + {x|40} = {x|24} :: 갈 때 걸린 시간과 올 때 걸린 시간을 더해요. 통분하면 이십사 분의 엑스. // Add the time there and the time back. It comes to x over twenty-four.
$ 2x ÷ {x|24} = 48 :: 왕복 거리 이엑스를 시간으로 나누니 엑스가 사라지고 사십팔만 남았어요. // Divide the whole distance, two x, by the time. The x disappears and forty-eight is left.
: 거리가 얼마든 상관없이 사십팔이라는 뜻이에요. 식이 그걸 증명해 줬어요. // So it is forty-eight whatever the distance is. The expression proved it.
: 거리를 백이십 킬로미터라고 해 볼까요? 갈 때 두 시간, 올 때 세 시간이에요. // Try a distance of one hundred twenty kilometres. It takes two hours there and three hours back.
: 왜 오십보다 작을까요? 느리게 달린 시간이 더 길었기 때문이에요. 느린 쪽이 평균을 끌어내린 거죠. // Why less than fifty? Because you spent more time going slowly, and that drags the average down.
`;

  W.g1u4 = `
# 시계의 두 바늘이 만나는 순간 // When the clock hands meet
@ clock; 2; 11 :: 1분에 긴바늘은 6°, 짧은바늘은 0.5° // Each minute the long hand turns 6° and the short hand 0.5°
k 5,4
~ 2시에는 두 바늘이 떨어져 있어요. 긴바늘이 짧은바늘을 쫓아가서 따라잡는 순간이 있을 거예요. // At 2:00 the hands are apart. The long hand chases the short one and catches it at some moment.
? 2시와 3시 사이에 두 바늘이 꼭 겹치는 때는 2시 몇 분일까요? // How many minutes after 2:00 do the hands overlap exactly?
- 먼저 출발한 사람을 따라잡는 문제와 같다 // It is a chase, just like catching someone with a head start
- x분 동안 움직인 각을 식으로 쓴다 // Write the angles turned in x minutes
> 360 ÷ 60 = 6, 30 ÷ 60 = 0.5 :: 1분에 움직이는 각 // Degrees per minute
> 6x = 60 + 0.5x :: 2시에 짧은바늘은 60° 앞에 있다 // At 2:00 the short hand is 60° ahead
> 5.5x = 60
> x = {120|11} :: 약 10.9분. 2시 10분 55초쯤 // About 10.9 minutes, near 2:10:55
^ 6 × {120|11} = {720|11}, 60 + {60|11} = {720|11}. 같아요. // 6 × {120|11} = {720|11} and 60 + {60|11} = {720|11}. They match.
? 2시와 3시 사이에 두 바늘이 반대 방향으로 일직선이 되는 때는? // Between 2:00 and 3:00, when do the hands point in opposite directions?
> 6x = 60 + 0.5x + 180 :: 긴바늘이 180° 앞선다 // The long hand is 180° ahead
> 5.5x = 240, x = {480|11} :: 약 43.6분 // About 43.6 minutes
? 두 바늘은 낮 12시부터 밤 12시까지 (낮 12시는 넣고 밤 12시는 빼고) 몇 번 겹칠까요? // From noon until midnight, counting noon but not midnight, how many times do the hands overlap?
> 5.5x = 360 → x = {720|11} :: 한 번 겹친 뒤 다시 겹칠 때까지의 분 // Minutes from one overlap to the next
> 720 ÷ {720|11} = 11 :: 12번이 아니라 11번 // 11 times, not 12
! 2시 10분에 겹친다 :: 그 10분 동안 짧은바늘도 5° 움직인다 // They overlap at 2:10 :: The short hand also moves 5° in those 10 minutes
* 쫓아가는 쪽이 간 거리 = 앞선 거리 + 도망간 거리. // Chaser's distance = head start + runner's distance.
---
: 시계를 보세요. 두 시예요. 짧은바늘은 이, 긴바늘은 십이를 가리켜요. // Look at a clock. Two o'clock: the short hand on two, the long hand on twelve.
? 긴바늘이 이에 닿는 두 시 십 분에 두 바늘이 겹칠까요? // When the long hand reaches the two, at ten past, do they overlap?
: 아니에요. 그사이 짧은바늘도 조금 달아났거든요. 거북이를 쫓는 토끼 같죠. // No. The short hand has crept away in the meantime, like a tortoise ahead of a hare.
$ 6x :: 긴바늘은 한 시간에 한 바퀴, 일 분에 육 도예요. // The long hand makes one turn an hour, six degrees a minute.
$ 0.5x :: 짧은바늘은 한 시간에 겨우 삼십 도, 일 분에 반 도. // The short hand does only thirty degrees an hour, half a degree a minute.
$ 6x = 60 + 0.5x :: 쫓아간 각은 처음에 앞서 있던 육십 도에 달아난 각을 더한 것과 같아요. // The angle chased equals the sixty degree head start plus what the short hand added.
$ x = {120|11} :: 풀면 십일 분의 백이십, 약 십 분 오십오 초. // Solve it: one hundred twenty elevenths, about ten minutes fifty-five seconds.
: 자동차든 사람이든 시곗바늘이든, 따라잡는 문제의 식은 하나로 똑같아요. // Cars, people or clock hands, every chase has the same equation.
# 문자가 하나 더 있는 방정식 // An equation with an extra letter
@ sc; ax; 3x + 6 :: a의 값에 따라 해가 달라진다 // The solution depends on a
k 1,4
~ 방정식 ax = 3x + 6에는 x 말고 a도 있어요. a가 정해지면 x가 정해지는데, 어떤 a에서는 이상한 일이 생겨요. // The equation ax = 3x + 6 has an a as well as x. Choosing a fixes x, but one value of a does something strange.
? 해 x가 자연수가 되게 하는 정수 a를 모두 구하세요. 해가 없는 a는 무엇일까요? // Find every integer a that makes x a natural number. Which a gives no solution?
- a를 수처럼 다루어 x를 모은다 // Treat a as a number and collect the x terms
- x의 계수가 0인지 먼저 살핀다 // First check whether the coefficient of x can be 0
> (a − 3)x = 6 :: 이항하여 x로 묶는다 // Move the terms and take out x
> a = 3 → 0 × x = 6 :: 어떤 x도 안 된다. 해가 없다 // No x works, so there is no solution
> a − 3 = 1, 2, 3, 6 :: x = 6 ÷ (a − 3)이 자연수가 되는 6의 약수 // x = 6 ÷ (a − 3) is natural when a − 3 is a factor of 6
> a = 4, 5, 6, 9 :: x는 차례로 6, 3, 2, 1 // x is 6, 3, 2 and 1 in turn
^ a = 5이면 5x = 3x + 6, 2x = 6, x = 3이에요. // With a = 5: 5x = 3x + 6, 2x = 6, x = 3.
? 방정식 a(x − 2) = 5x + b 가 모든 x에 대하여 참일 때 a와 b는? // For which a and b is a(x − 2) = 5x + b true for every x?
> ax − 2a = 5x + b :: 괄호를 푼다 // Expand
> a = 5, b = −10 :: 항등식은 양쪽이 똑같다 // In an identity both sides are the same
? 방정식 2(x + a) = bx + 8 의 해가 없을 때, a와 b의 조건은? // When does 2(x + a) = bx + 8 have no solution?
> (2 − b)x = 8 − 2a :: 정리한다 // Rearrange
> b = 2, a ≠ 4 :: 왼쪽은 0인데 오른쪽은 0이 아니다 // The left is 0 but the right is not
! x = {6|a − 3} 이라고만 쓴다 :: a = 3이면 0으로 나누게 된다. 따로 살펴야 한다 // Just write x = {6|a − 3} :: If a = 3 this divides by 0. Treat that case separately
* 문자로 나누기 전에 그 문자가 0인지 먼저 본다. // Before dividing by a letter expression, ask whether it could be 0.
---
: 이번 방정식에는 문자가 두 개예요. 엑스는 구할 수, 에이는 아직 정하지 않은 다이얼이라고 생각하세요. // This equation has two letters. x is what we want. Think of a as a dial that is not set yet.
$ ax − 3x = 6 :: 엑스가 있는 항을 왼쪽으로 모아요. // Collect the x terms on the left.
$ (a − 3)x = 6 :: 에이에서 삼을 뺀 수가 엑스 앞에 붙었어요. // In front of x we now have a minus three.
? 이제 바로 나누면 될까요? // Can we divide right away?
: 잠깐, 다이얼이 삼에 맞춰져 있으면 앞의 수가 영이 돼요. 영으로는 나눌 수 없죠. // Wait. If the dial is at three, that number is zero, and we cannot divide by zero.
$ 0 × x = 6 :: 영에 무엇을 곱해도 육이 안 되니 이때는 해가 없어요. // Nothing times zero is six, so in that case there is no solution.
$ x = 6 ÷ (a − 3) :: 삼이 아니라면 나눠도 돼요. 육을 나누어 자연수가 나오려면 육의 약수여야 하죠. 일, 이, 삼, 육. // For any other a we may divide. To get a natural number we need a factor of six: one, two, three or six.
$ a = 4, 5, 6, 9 :: 삼을 더하면 에이는 사, 오, 육, 구. 네 개예요. // Add three back: a is four, five, six or nine.
: 문자로 나눌 때는 언제나 영인지 먼저 묻기. 이 습관 하나가 고등학교까지 따라가요. // Always ask if it could be zero before dividing by a letter. That habit will serve you all through high school.
`;

  W.g1u5 = `
# 움직이는 점이 그리는 그래프 // The graph drawn by a moving point
@ gr; 0,17,-1,14; s0,0,4,12,10,12,14,0; d0,9,14,9; x4; x10; x14; y12; y9 :: 시간(가로)에 따른 삼각형 ABP의 넓이(세로) // Area of triangle ABP (up) against time (across)
k 5,3
~ 가로 AB가 6 cm, 세로 BC가 4 cm인 직사각형 ABCD가 있어요. 점 P가 B를 떠나 C, D를 지나 A까지 1초에 1 cm씩 변을 따라 움직여요. // Rectangle ABCD has AB = 6 cm and BC = 4 cm. Point P leaves B and moves along the sides through C and D to A at 1 cm per second.
? 삼각형 ABP의 넓이가 9 cm²인 것은 출발하고 몇 초 뒤일까요? // How many seconds after the start is the area of triangle ABP equal to 9 cm²?
- 밑변 AB는 늘 6이므로 높이만 살핀다 // The base AB is always 6, so watch only the height
- P가 어느 변에 있는지에 따라 나눈다 // Split by which side P is on
- 그래프를 그려 높이가 9인 곳을 찾는다 // Draw the graph and see where it reaches 9
> 0~4초: y = {1|2} × 6 × x = 3x || 0–4 s: y = {1|2} × 6 × x = 3x :: BC 위. 정비례 // On BC: directly proportional
> 4~10초: y = 12 || 4–10 s: y = 12 :: CD 위. 높이가 4로 일정 // On CD: the height stays 4
> 10~14초: y = 3(14 − x) || 10–14 s: y = 3(14 − x) :: DA 위. A까지 남은 거리가 높이 // On DA: the distance left to A is the height
> 3x = 9 → x = 3,  3(14 − x) = 9 → x = 11 :: 3초와 11초, 두 번 // Twice: at 3 s and 11 s
^ 11초이면 P는 A에서 3 cm 위에 있고 {1|2} × 6 × 3 = 9. // At 11 s P is 3 cm above A, and {1|2} × 6 × 3 = 9.
? 넓이가 9 cm² 이상인 시간은 모두 몇 초일까요? // For how many seconds is the area at least 9 cm²?
> 11 − 3 = 8 :: 그래프가 9보다 위에 있는 구간 // The stretch where the graph is at or above 9
? 점 P가 1초에 2 cm씩 움직이면 그래프는 어떻게 바뀔까요? 넓이가 9가 되는 때는? // If P moves at 2 cm per second, how does the graph change? When is the area 9?
> 1.5초, 5.5초 || 1.5 s and 5.5 s :: 가로가 절반으로 줄고 높이는 그대로 // Half as wide, just as tall
! 3초 하나만 답한다 :: 넓이는 커졌다가 다시 작아진다. 돌아올 때도 9를 지난다 // Answer only 3 seconds :: The area grows and then shrinks. It passes 9 again on the way down
* 움직이는 점은 어느 변에 있는지로 나누고, 그래프로 한눈에 본다. // For a moving point, split by side, then see it all on a graph.
---
: 점 하나가 직사각형의 변을 따라 산책을 해요. 점이 움직이면 삼각형도 부풀었다가 쪼그라들어요. // A point goes for a walk along the sides of a rectangle. As it moves, the triangle swells and shrinks.
? 삼각형의 밑변은 움직일까요? // Does the base of the triangle move?
: 아니요, 밑변은 가만히 있어요. 높이만 보면 돼요. // No, the base stays put. We only need to watch the height.
$ y = 3x :: 처음 사 초 동안은 위로 올라가요. 높이가 일 초에 일씩 늘고 넓이는 삼씩 늘죠. // For the first four seconds it climbs. The height grows by one a second and the area by three.
$ y = 12 :: 윗변을 지나는 육 초 동안은 높이가 그대로예요. 그래프도 평평해요. // For six seconds it crosses the top. The height stays the same, so the graph is flat.
$ y = 3(14 − x) :: 내려올 때는 다시 줄어들어 십사 초에 영이 돼요. // Coming down, the area shrinks and reaches zero at fourteen seconds.
: 그래프를 그리니 산 모양이에요. 높이 구에 가로줄을 그으면 산의 양쪽 비탈에서 두 번 만나요. // The graph looks like a flat-topped hill. Draw a line at height nine and it meets both slopes.
$ x = 3,   x = 11 :: 삼 초와 십일 초. 그림이 없었다면 하나를 놓쳤을 거예요. // Three seconds and eleven seconds. Without the picture we might have missed one.
# 반비례 그래프 위의 변하지 않는 넓이 // The area that never changes on y = a/x
@ gr; -1,10,-1,10; I12; b0,0,2,6; b0,0,6,2; p2,6,P; p6,2,Q :: 두 직사각형은 모양이 달라도 넓이가 12로 같다 // The two rectangles look different, yet both have area 12
k 4,1
~ y = {12|x} 의 그래프 위에 점 P(2, 6)과 Q(6, 2)가 있어요. 각 점에서 두 축까지 직사각형을 만들면 넓이가 어떻게 될까요? // P(2, 6) and Q(6, 2) lie on y = {12|x}. Draw the rectangle from each point to the axes. What about their areas?
? 원점 O와 P, Q로 만든 삼각형 OPQ의 넓이를 구하세요. // Find the area of triangle OPQ, where O is the origin.
- 그래프 위의 점은 언제나 xy = 12이다 // Every point on the graph has xy = 12
- 삼각형을 큰 직사각형에서 남는 부분을 빼서 구한다 // Subtract the extra parts from a larger square
> 6 × 6 = 36 :: 꼭짓점이 (0, 0), (6, 0), (6, 6), (0, 6)인 정사각형 // The square with corners (0, 0), (6, 0), (6, 6), (0, 6)
> {1|2} × 2 × 6 = 6,  {1|2} × 6 × 2 = 6 :: 두 축에 붙은 삼각형. 둘 다 12의 절반 // The triangles on the axes, each half of 12
> {1|2} × 4 × 4 = 8 :: 오른쪽 위 모서리의 삼각형 // The triangle in the upper right corner
> 36 − 6 − 6 − 8 = 16
^ PQ의 가운데 점 (4, 4)로 삼각형을 나누면 두 조각이 똑같이 8씩이에요. // Cut the triangle at (4, 4), the middle of PQ, and the two halves are 8 each.
? y = {a|x} 위의 점 P에서 x축에 내린 수선의 발을 H라 할 때 삼각형 OPH의 넓이가 7입니다. 양수 a는? // P is on y = {a|x} and H is the foot of the perpendicular to the x-axis. Triangle OPH has area 7. Find the positive number a.
> {1|2} × x × y = {a|2} = 7 :: xy = a이므로 // Because xy = a
> a = 14
? y = {12|x} 위에 x좌표가 2인 점 P가 있습니다. 직선 OP가 그래프와 다시 만나는 점을 R이라 하고, P에서 y축에 내린 수선의 발을 K라 할 때, 삼각형 PKR의 넓이는? // P is the point on y = {12|x} with x = 2. Line OP meets the graph again at R. K is the foot of the perpendicular from P to the y-axis. Find the area of triangle PKR.
> R(−2, −6), K(0, 6) :: 원점 대칭 // Symmetry about the origin
> {1|2} × 2 × 12 = 12 :: 밑변 PK = 2, 높이 6 − (−6) = 12 // Base PK = 2, height 6 − (−6) = 12
! 점이 멀어지면 직사각형도 커진다 :: 가로가 늘어난 만큼 세로가 줄어 넓이는 그대로이다 // A point further out makes a larger rectangle :: As the width grows the height shrinks, and the area stays the same
* 반비례 그래프 위의 점은 어디든 가로 × 세로 = a. // Anywhere on an inverse graph, width × height = a.
---
: 반비례 그래프 위를 점이 미끄러져 내려가요. 그 점에서 두 축까지 직사각형을 그려 볼게요. // A point slides down an inverse graph. From it we draw a rectangle to the axes.
$ 2 × 6 = 12 :: 점이 이 콤마 육에 있으면 넓이는 십이. // At two comma six the area is twelve.
$ 6 × 2 = 12 :: 육 콤마 이로 가도 십이. 납작해졌지만 넓이는 같아요. // At six comma two it is twelve again. Flatter, but the same area.
? 왜 늘 같을까요? // Why is it always the same?
$ xy = 12 :: 와이가 엑스 분의 십이니까, 둘을 곱하면 언제나 십이가 되는 거예요. 이게 반비례의 정체예요. // y is twelve over x, so multiplying them always gives twelve. That is what inverse proportion means.
: 이제 원점과 두 점을 이은 삼각형을 구해요. 비스듬해서 밑변과 높이가 잘 안 보이죠. // Now for the triangle joining the origin to both points. It is slanted, so the base and height are hard to see.
$ 36 − 6 − 6 − 8 = 16 :: 이럴 때는 반듯한 정사각형으로 감싼 다음 필요 없는 세 삼각형을 떼어 내요. 십육이 남아요. // So wrap it in a neat square and cut off the three triangles we do not need. Sixteen is left.
: 비스듬한 도형은 감싸서 빼기. 좌표가 나오는 문제에서 두고두고 쓰는 방법이에요. // Slanted shape? Wrap it and subtract. You will use this trick again and again with coordinates.
`;

  W.g1u6 = `
# 직선을 그으면 종이는 몇 조각? // How many pieces do straight cuts make?
@ tb; 직선//lines,1,2,3,4,5/교점//points,0,1,3,6,10/조각//pieces,2,4,7,11,16 :: 직선이 하나 늘 때마다 느는 수를 본다 // Watch how much each new line adds
k 1,3
~ 피자를 칼로 곧게 다섯 번 잘라요. 조각의 크기는 상관없어요. 가장 많은 조각을 만들고 싶어요. // You make five straight cuts across a pizza. The pieces may be any size. You want as many as possible.
? 평면에 직선 5개를 그어 만들 수 있는 가장 많은 교점의 수와 조각의 수는? // What is the greatest number of crossing points and regions 5 lines can make in a plane?
- 어느 두 직선도 평행하지 않고, 세 직선이 한 점에서 만나지 않게 한다 // No two lines parallel, and no three through one point
- 직선을 하나씩 더하며 늘어난 수를 센다 // Add one line at a time and count the increase
> 0 + 1 + 2 + 3 + 4 = 10 :: 새 직선은 앞의 직선을 모두 한 번씩 만난다 // Each new line meets every earlier line once
> 5 × 4 ÷ 2 = 10 :: 두 직선마다 교점 하나 // One point for each pair of lines
> 1 + 1 + 2 + 3 + 4 + 5 = 16 :: n번째 직선은 n개의 조각을 지나며 둘로 나눈다 // The nth line passes through n regions and splits each
^ 직선 3개를 직접 그어 보면 교점 3개, 조각 7개예요. // Draw 3 lines yourself: 3 points and 7 regions.
? 직선 10개로 만들 수 있는 가장 많은 조각의 수는? // What is the most regions 10 lines can make?
> 1 + (1 + 2 + … + 10) = 1 + 55 = 56
? 직선 6개 가운데 2개가 평행하고 나머지는 어느 것도 평행하지 않습니다. 교점은 많아야 몇 개일까요? // Of 6 lines, 2 are parallel and no others are. What is the greatest number of crossing points?
> 6 × 5 ÷ 2 = 15 :: 모두 만날 때 // If every pair met
> 15 − 1 = 14 :: 평행한 한 쌍은 만나지 않는다 // The parallel pair never meets
! 직선 3개로 8조각 :: 세 번째 직선은 조각을 3개만 지난다. 4 + 3 = 7 // Three lines make 8 pieces :: The third line crosses only 3 regions, so 4 + 3 = 7
* 하나를 더할 때 무엇이 얼마나 느는지 본다. // Look at what changes when you add just one more.
---
: 피자 한 판과 칼이 있어요. 다섯 번만 곧게 잘라서 가장 많은 조각을 만들어 보세요. // One pizza, one knife, five straight cuts. Make as many pieces as you can.
$ 2, 4 :: 한 번 자르면 두 조각, 두 번 엇갈려 자르면 네 조각. // One cut: two pieces. Two crossing cuts: four.
? 세 번이면 여덟 조각일까요? // So do three cuts make eight?
$ 4 + 3 = 7 :: 그려 보면 일곱이에요. 세 번째 칼은 네 조각을 다 지나지 못하고 세 조각만 지나요. // Draw it: seven. The third cut cannot reach all four pieces, only three.
$ 0 + 1 + 2 + 3 + 4 = 10 :: 교점도 세어 봐요. 새 직선은 먼저 그은 직선을 한 번씩 만나니 모두 열 개. // Count the crossing points too. Each new line meets every earlier one once, ten in all.
: 새 직선이 앞의 직선 두 개를 만나면 세 도막으로 나뉘고, 도막 하나가 조각 하나를 둘로 갈라요. // The new line meets two old ones, which breaks it into three parts. Each part splits one piece in two.
$ 7 + 4 = 11,   11 + 5 = 16 :: 네 번째는 네 조각, 다섯 번째는 다섯 조각을 늘려요. 그래서 열여섯 조각! // The fourth adds four and the fifth adds five. Sixteen pieces!
: 답을 통째로 구하려 하지 말고, 하나 늘 때 무엇이 달라지는지 보세요. 그게 규칙을 찾는 비결이에요. // Do not hunt for the whole answer at once. Ask what changes when you add one more. That is how patterns are found.
# 두 번 꺾인 길의 각 // A path that bends twice
@ gr; 0,9,-0.8,7.6; =; !; G0,7,9,7; G0,0,9,0; s1,7,6,4.67,3.8,2.47,7.33,0; n3.9,6.4,25°; n4.7,4.4,70°; n5.4,2.6,80°; c5.3,0.5,? :: 꺾인 점마다 평행선을 하나씩 긋는다 // Draw one parallel line through each bend
k 5
~ 평행한 두 도로 사이를 잇는 오솔길이 두 번 꺾여 있어요. 표지판에는 세 각만 적혀 있어요. // A trail between two parallel roads bends twice. The sign gives only three of the angles.
? 위 도로와 오솔길이 이루는 각이 25°, 꺾인 두 곳의 각이 70°, 80°일 때, 아래 도로와 이루는 각은 몇 도일까요? // The trail makes 25° with the upper road, and the two bends are 70° and 80°. What angle does it make with the lower road?
- 꺾인 점을 지나고 도로와 평행한 직선을 긋는다 // Through each bend draw a line parallel to the roads
- 엇각을 옮겨 가며 각을 둘로 나눈다 // Carry alternate angles along, splitting each bend
> 70 − 25 = 45 :: 첫째 꺾인 곳의 위쪽 25°는 엇각 // At the first bend the upper part is 25° by alternate angles
> 80 − 45 = 35 :: 둘째 꺾인 곳의 위쪽 45°도 엇각 // At the second bend the upper part is 45°, again alternate
> 35° :: 아래 도로와의 엇각 // The alternate angle at the lower road
^ 왼쪽을 보는 각의 합 70 + 35 = 105, 오른쪽을 보는 각의 합 25 + 80 = 105로 같아요. // Angles opening left: 70 + 35 = 105. Angles opening right: 25 + 80 = 105. Equal.
? 평행선 사이의 길이 한 번 꺾였습니다. 위 도로와 40°, 꺾인 각이 95°이면 아래 도로와 이루는 각은? // A path between parallel lines bends once. It makes 40° with the upper line and the bend is 95°. What angle does it make with the lower line?
> 95 − 40 = 55 :: 평행선 하나로 나눈다. 55° // Split it with one parallel line: 55°
? 위의 그림처럼 두 번 꺾인 길이 있습니다. 꺾인 각이 위에서부터 2x°, x°이고 위아래 도로와 이루는 각이 각각 30°, 10°일 때 x는? // A path bends twice, as in the picture. From the top the bends are 2x° and x°, and it makes 30° with the upper road and 10° with the lower. Find x.
> 2x + 10 = 30 + x :: 왼쪽을 보는 각의 합 = 오른쪽을 보는 각의 합 // Angles opening left = angles opening right
> x = 20 :: 확인: 40 − 30 = 10, 20 − 10 = 10 // Check: 40 − 30 = 10 and 20 − 10 = 10
! 네 각을 더하면 360° :: 사각형이 아니다. 엇각으로 하나씩 옮겨야 한다 // The four angles add to 360° :: This is not a quadrilateral. Carry the angles one at a time
* 꺾인 곳마다 평행선 하나. 엇각이 길을 이어 준다. // One parallel line at every bend. Alternate angles do the rest.
---
: 평행한 두 도로를 잇는 길이 지그재그로 꺾여 있어요. 모르는 각 하나를 찾아볼게요. // A zigzag trail joins two parallel roads. Let us find one missing angle.
? 이대로는 아는 각과 모르는 각이 멀리 떨어져 있어요. 어떻게 이어 줄까요? // The known and unknown angles are far apart. How can we connect them?
: 꺾인 점마다 도로와 평행한 선을 하나씩 그어요. 이런 선을 보조선이라고 해요. // Through every bend draw a line parallel to the roads. We call these helper lines.
$ 25° → 25° :: 평행선에서 엇각은 같으니까 위쪽 이십오 도가 첫 번째 꺾인 곳으로 내려와요. // Alternate angles are equal, so the twenty-five degrees at the top comes down to the first bend.
$ 70° − 25° = 45° :: 꺾인 각 칠십 도에서 이십오 도를 떼면 사십오 도가 남아요. // Take twenty-five from the seventy at the bend and forty-five is left.
$ 80° − 45° = 35° :: 이 사십오 도가 다음 꺾인 곳으로 또 내려가요. 팔십에서 빼면 삼십오. // That forty-five moves down to the next bend. Eighty minus it leaves thirty-five.
: 마지막 삼십오 도가 엇각으로 아래 도로까지 내려와 답이 돼요. // That last thirty-five passes down to the lower road, and it is our answer.
: 몇 번을 꺾여도 겁낼 것 없어요. 계단을 내려오듯 한 층씩 옮기면 되니까요. // However many bends there are, do not worry. Just step down one level at a time.
`;

  W.g1u7 = `
# 돌려 붙이면 보이는 길이 // Turn a triangle and see the length
@ gr; -4,7,-0.8,7; =; !; s0,0,6,0,6,6,0,6,0,0; s0,6,2,0; s0,6,6,3; s2,0,6,3; d0,6,-3,6,-3,6; n-0.5,6.4,A; n-0.5,-0.4,B; n6.4,-0.4,C; n6.5,6.4,D; n2,-0.5,E; n6.5,3,F; n1.8,4.6,45° :: 삼각형 ADF를 A를 중심으로 90° 돌려 AB에 붙인다 // Turn triangle ADF by 90° about A so that AD lands on AB
k 5,4
~ 정사각형 종이 ABCD의 변 BC, CD 위에 점 E, F를 잡았더니 ∠EAF = 45°였어요. BE = 2 cm, DF = 3 cm예요. // On square sheet ABCD, points E on BC and F on CD give ∠EAF = 45°. Also BE = 2 cm and DF = 3 cm.
? EF의 길이를 구하세요. // Find the length EF.
- 떨어져 있는 BE와 DF를 한 직선 위에 모은다 // Bring the separate lengths BE and DF onto one line
- 삼각형 ADF를 A를 중심으로 돌려 AD를 AB에 붙인다 // Turn triangle ADF about A so that AD lies on AB
- 합동인 삼각형을 찾는다 // Look for congruent triangles
> △ABG ≡ △ADF :: 돌린 삼각형. G는 CB의 연장선 위 // The turned triangle. G lies on CB extended
> ∠GAE = 90° − 45° = 45° :: ∠GAB = ∠DAF이고 ∠BAE + ∠DAF = 45° // ∠GAB = ∠DAF, and ∠BAE + ∠DAF = 45°
> △AGE ≡ △AFE :: AG = AF, AE는 공통, 끼인각 45° // AG = AF, AE is shared, and the angle between is 45°
> EF = GE = 3 + 2 = 5 (cm) :: GB = DF = 3 // GB = DF = 3
^ 정사각형의 한 변은 6 cm예요. EC = 4, FC = 3이고, 종이에 그려 재어 보면 EF = 5가 나와요. // The square has side 6 cm, so EC = 4 and FC = 3. Draw it to scale and EF measures 5.
? 같은 그림에서 정사각형의 한 변이 a일 때 삼각형 CEF의 둘레는? // In the same picture with side a, what is the perimeter of triangle CEF?
> CE + CF + EF = CE + CF + BE + DF :: EF = BE + DF // EF = BE + DF
> 2a :: 변 BC와 CD를 합한 길이 // Exactly BC plus CD
? 정삼각형 ABC의 변 BC 위에 점 D를 잡고 AD를 한 변으로 하는 정삼각형 ADE를 C 쪽으로 그립니다. BD = 4 cm일 때 CE는? // D is on side BC of equilateral triangle ABC. Equilateral triangle ADE is drawn on the side towards C. If BD = 4 cm, find CE.
> AB = AC, AD = AE, ∠BAD = 60° − ∠DAC = ∠CAE :: 두 변과 끼인각 // Two sides and the angle between
> △ABD ≡ △ACE, CE = 4 (cm) :: A를 중심으로 60° 돌린 것 // It is a 60° turn about A
! 그림에서 EF가 5쯤 보이니 5라고 쓴다 :: 재는 것은 짐작이다. 합동으로 까닭을 밝혀야 한다 // EF looks like about 5, so write 5 :: Measuring only suggests it. Congruence proves it
* 떨어진 길이는 도형을 돌려서 한 줄로 모은다. // Lengths far apart? Turn a piece to bring them together.
---
: 정사각형 안에 사십오 도짜리 부채가 하나 끼어 있어요. 양옆에 남은 두 삼각형이 오늘의 주인공이에요. // A forty-five degree fan sits inside a square. The two triangles left at its sides are the heroes today.
? 이 센티미터와 삼 센티미터가 서로 다른 변에 있어요. 어떻게 하면 더할 수 있을까요? // The two centimetres and the three centimetres are on different sides. How can we add them?
: 삼각형 하나를 오려서 꼭짓점 에이를 압정으로 누르고 구십 도 돌려 보세요. // Cut out one triangle, pin its corner at A and turn it ninety degrees.
$ △ABG ≡ △ADF :: 돌리기만 했으니 모양과 크기가 그대로, 합동이에요. 변 에이디가 에이비에 딱 붙어요. // It was only turned, so it is congruent. Side A D fits exactly on A B.
$ GE = 3 + 2 = 5 :: 삼 센티미터와 이 센티미터가 이제 한 줄로 이어졌어요. // Now the three and the two lie in one line.
$ 90° − 45° = 45° :: 부채가 사십오 도를 차지했으니, 양옆 두 각을 합친 것도 사십오 도예요. // The fan uses forty-five degrees, so the two side angles together also make forty-five.
$ △AGE ≡ △AFE :: 두 변이 같고 끼인각이 같으니 또 합동. 그래서 이에프도 오예요. // Two equal sides and equal angles between them: congruent again. So E F is five too.
: 자와 각도기 대신 가위와 압정. 합동은 도형을 옮겨도 된다는 허락이에요. // Scissors and a pin instead of a ruler. Congruence is permission to move a shape.
# 자연수 변으로 만드는 삼각형 모두 세기 // Count every triangle with whole-number sides
@ tb; 짧은 변//short,1,2,3,4,5,6,7/개수//count,1,2,3,4,3,2,1 :: 가장 긴 변이 7일 때, 가장 짧은 변에 따른 개수 // With longest side 7: how many for each shortest side
k 2,3
~ 세 변이 모두 자연수(cm)이고 가장 긴 변이 7 cm인 삼각형을 빠짐없이 찾으려고 해요. // We want every triangle whose sides are whole centimetres and whose longest side is 7 cm.
? 그런 삼각형은 모두 몇 개일까요? // How many such triangles are there?
- 세 변을 a ≤ b ≤ 7로 놓아 같은 삼각형을 두 번 세지 않는다 // Write the sides as a ≤ b ≤ 7 so nothing is counted twice
- 삼각형이 되려면 a + b > 7이다 // For a triangle we need a + b > 7
- a를 하나씩 정해 b를 센다 // Fix a, then count b
> a = 1: b = 7 → 1개 || a = 1: b = 7 → 1
> a = 2, 3, 4 → 2, 3, 4개 || a = 2, 3, 4 → 2, 3, 4 :: b는 8 − a부터 7까지 // b runs from 8 − a to 7
> a = 5, 6, 7 → 3, 2, 1개 || a = 5, 6, 7 → 3, 2, 1 :: 이제는 b ≥ a가 더 센 조건 // Now b ≥ a is the stronger condition
> 1 + 2 + 3 + 4 + 3 + 2 + 1 = 16
^ 가운데가 4이고 양쪽이 대칭이라 합은 4 × 4 = 16이에요. // Symmetric with 4 in the middle, so the total is 4 × 4 = 16.
? 가장 긴 변이 6 cm이면 몇 개일까요? // How many if the longest side is 6 cm?
> 1 + 2 + 3 + 3 + 2 + 1 = 12 :: a = 1, 2, 3, 4, 5, 6 // For a = 1, 2, 3, 4, 5, 6
? 둘레가 12 cm이고 세 변이 자연수인 삼각형은 몇 개일까요? // How many triangles with whole-number sides have perimeter 12 cm?
> 가장 긴 변 < 6 || longest side < 6 :: 나머지 두 변의 합보다 짧아야 한다 // It must be less than the sum of the other two
> (2, 5, 5), (3, 4, 5), (4, 4, 4) :: 3개 // 3 triangles
! a + b ≥ 7이면 된다 :: 합이 꼭 7이면 납작하게 포개져 삼각형이 안 된다 // a + b ≥ 7 is enough :: If the sum is exactly 7 the sides fold flat and there is no triangle
* 순서를 정해 놓고 세면 빠뜨리지도 겹치지도 않는다. // Fix an order before counting. Nothing is missed or counted twice.
---
: 가장 긴 변이 칠인 삼각형을 전부 모아 볼게요. 생각나는 대로 쓰면 꼭 몇 개를 빠뜨려요. // Let us collect every triangle with longest side seven. Write them as they come to mind and you will surely miss some.
$ a ≤ b ≤ 7 :: 그래서 규칙을 정해요. 짧은 변부터 쓰기. 그러면 같은 삼각형이 두 번 나오지 않아요. // So set a rule: shortest side first. Then no triangle appears twice.
$ a + b > 7 :: 짧은 두 변을 이어 붙인 길이가 칠보다 길어야 끝이 만나요. // The two shorter sides together must be longer than seven, or the ends never meet.
? 가장 짧은 변이 일이면 다른 변은 얼마여야 할까요? // If the shortest side is one, what can the other be?
: 육보다 커야 하니 칠 하나뿐이에요. 길쭉한 삼각형 하나. // More than six, so only seven. One long thin triangle.
$ 1, 2, 3, 4 :: 짧은 변을 늘려 갈 때마다 하나, 둘, 셋, 넷으로 늘어요. // As the shortest side grows, the counts go one, two, three, four.
$ 3, 2, 1 :: 그런데 오부터는 줄어요. 둘째 변이 짧은 변보다 작을 수는 없으니까요. // But from five on they fall, because the second side cannot be less than the first.
$ 4 × 4 = 16 :: 다 더하면 열여섯. 산 모양으로 쌓인 수는 가운데 수의 제곱이 돼요. // Add them all: sixteen. Numbers stacked like a hill add to the square of the middle one.
: 순서를 정하고 하나씩 고정하기. 경우의 수를 셀 때마다 여러분을 지켜 줄 방법이에요. // Set an order and fix one thing at a time. It will protect you in every counting problem.
`;

  W.g1u8 = `
# 별의 다섯 뾰족한 각을 모으면 // Add the five tips of a star
@ gr; -1.6,1.6,-1.3,1.4; =; !; s0,1.2,0.75,-1,-1.25,0.45,1.15,0.3,-0.8,-1.05,0,1.2; n-0.3,1.2,A; n0.95,-1.1,C; n-1.42,0.5,E; n1.32,0.3,B; n-1,-1.15,D :: 반듯하지 않은 별이라도 합은 같다 // The total is the same even for a crooked star
k 2,1
~ 별을 손으로 쓱 그렸어요. 뾰족한 끝 다섯 개의 각은 별마다 다른데, 모두 더하면 언제나 같은 값이 나와요. // You sketch a star by hand. The five tip angles differ from star to star, yet their total is always the same.
? 다섯 꼭짓점 A, B, C, D, E의 각의 합을 구하고 까닭을 밝히세요. // Find the sum of the angles at tips A, B, C, D and E, and explain why.
- 흩어진 각을 삼각형 하나에 모은다 // Gather the scattered angles into one triangle
- 삼각형의 외각은 이웃하지 않는 두 내각의 합이다 // An exterior angle equals the sum of the two far interior angles
> ∠A + ∠C = p :: 한 외각으로 모인다 // They collect into one exterior angle
> ∠B + ∠E 도 다른 외각 q || ∠B + ∠E = q, another exterior angle :: 다른 삼각형에서도 // In another triangle
> p + q + ∠D = 180° :: D를 꼭짓점으로 하는 작은 삼각형의 세 각 // The three angles of the small triangle at D
> 180°
^ 반듯한 별은 한 끝이 36°이고 36 × 5 = 180이에요. // In a perfect star each tip is 36°, and 36 × 5 = 180.
? 뾰족한 끝이 7개인 별을, 정칠각형의 꼭짓점을 두 칸씩 건너 이어 그립니다. 한 끝의 각은? // A 7-pointed star joins every second vertex of a regular heptagon. Find the angle at one tip.
> 7 × 180° − 2 × 360° = 540° :: 별을 따라 한 바퀴 돌면 방향이 두 바퀴 돈다 // Walking around the star, you turn through two full circles
> {540°|7} :: 약 77.1° // About 77.1°
? 뾰족한 각 네 개가 40°, 25°, 50°, 30°인 다섯 꼭지 별이 있어요. 나머지 한 각은? // Four tips of a five-pointed star measure 40°, 25°, 50° and 30°. Find the fifth.
> 180 − (40 + 25 + 50 + 30) = 35 :: 35°
! 오각형이니 540° :: 540°는 볼록한 오각형의 내각의 합이다. 별의 끝은 다른 각이다 // It is a pentagon, so 540° :: That is the sum for the convex pentagon. The star tips are different angles
* 흩어진 각은 외각을 이용해 한 삼각형에 모은다. // Use exterior angles to gather scattered angles into one triangle.
---
: 종이에 별을 하나 그려 보세요. 삐뚤어도 괜찮아요. 오히려 삐뚤수록 신기할 거예요. // Draw a star on paper. Crooked is fine. In fact, the more crooked, the more surprising.
? 뾰족한 다섯 각을 모두 더하면 별마다 다른 값이 나올까요? // Add the five sharp angles. Will every star give a different total?
: 각도기로 재면 늘 백팔십 도쯤이에요. 우연일까요? 까닭을 찾아봐요. // Measure and you always get about one hundred eighty degrees. A coincidence? Let us find the reason.
: 삼각형의 한 외각은 멀리 있는 두 내각을 더한 것과 같아요. 이 도구 하나면 충분해요. // An exterior angle of a triangle equals the two far angles added together. That one tool is enough.
$ ∠A + ∠C = p :: 에이와 시를 품은 길쭉한 삼각형을 보세요. 두 각이 외각 하나로 모여요. // Look at the long triangle holding A and C. Their angles collect into one exterior angle.
$ ∠B + ∠E = q :: 비와 이도 같은 방법으로 모아요. // B and E collect in the same way.
$ p + q + ∠D = 180° :: 그런데 이 두 외각이 디가 있는 작은 삼각형의 두 각이었어요! 다섯 각이 삼각형 하나에 다 모였네요. // And those two are just the other angles of the small triangle at D! All five have gathered in one triangle.
: 그래서 어떤 별이든 백팔십 도. 재는 것은 짐작이고, 모으는 것은 증명이에요. // So every star gives one hundred eighty. Measuring suggests, but gathering proves.
# 굴러가는 원이 쓸고 간 넓이 // The area swept by a rolling circle
@ gr; -3,7,-2.6,5.6; =; !; s0,0,4,0,4,3,0,0; s0,-2,4,-2; s6,0,6,3; s-1.2,1.6,2.8,4.6; O4,-1,1,1; s0,-2,-0.355,-1.968,-0.699,-1.874,-1.02,-1.72,-1.309,-1.512,-1.557,-1.255,-1.755,-0.959,-1.897,-0.632,-1.979,-0.286,-1.999,0.07,-1.955,0.424,-1.848,0.764,-1.683,1.08,-1.465,1.362,-1.2,1.6; s4,-2,4.224,-1.987,4.445,-1.95,4.661,-1.888,4.868,-1.802,5.064,-1.693,5.247,-1.564,5.414,-1.414,5.564,-1.247,5.693,-1.064,5.802,-0.868,5.888,-0.661,5.95,-0.445,5.987,-0.224,6,0; s6,3,5.975,3.315,5.901,3.622,5.779,3.914,5.613,4.183,5.407,4.422,5.165,4.626,4.894,4.789,4.602,4.907,4.294,4.978,3.978,5,3.664,4.972,3.357,4.894,3.067,4.769,2.8,4.6; n1.4,-1,2 cm :: 원이 지나간 자리는 직사각형 3개와 부채꼴 3개 // The swept region is 3 rectangles and 3 sectors
k 4,5
~ 세 변이 3 cm, 4 cm, 5 cm인 삼각형의 바깥을 반지름 1 cm인 동전이 변에 붙어서 한 바퀴 굴러요. // A coin of radius 1 cm rolls once around the outside of a triangle with sides 3, 4 and 5 cm, always touching it.
? 동전이 지나간 자리의 넓이를 구하세요. // Find the area the coin passes over.
- 변을 따라 구를 때는 폭이 지름인 직사각형이 생긴다 // Along a side it sweeps a rectangle as wide as its diameter
- 꼭짓점에서는 부채꼴을 그리며 돈다 // At a corner it sweeps a sector
- 세 부채꼴의 중심각을 모은다 // Collect the three sector angles
> 2 × (3 + 4 + 5) = 24 :: 직사각형 셋. 폭은 지름 2 // Three rectangles, 2 wide
> 360° − 90° − 90° − (내각) || 360° − 90° − 90° − (interior angle) :: 부채꼴 하나의 중심각은 그 꼭짓점의 외각 // Each sector angle is the exterior angle there
> π × 2^2 = 4π :: 외각의 합 360°이므로 반지름 2인 원 하나 // Exterior angles add to 360°, so one full circle of radius 2
> (24 + 4π) cm²
^ 삼각형의 각을 하나도 몰랐지만, 외각의 합이 늘 360°라서 풀렸어요. // We never knew the angles, but exterior angles always add to 360°.
? 동전의 중심이 움직인 거리는? // How far does the centre of the coin travel?
> 12 + 2π × 1 = 12 + 2π (cm) :: 곧은 길 12와 반지름 1인 원 하나 // 12 of straight path and one circle of radius 1
? 둘레가 30 cm인 볼록한 오각형의 바깥을 반지름 2 cm인 원이 한 바퀴 구릅니다. 지나간 넓이는? // A circle of radius 2 cm rolls once around a convex pentagon of perimeter 30 cm. What area does it sweep?
> 4 × 30 + π × 4^2 = 120 + 16π (cm²) :: 외각의 합은 오각형에서도 360° // Exterior angles add to 360° in a pentagon too
! 꼭짓점도 직사각형으로 채운다 :: 원은 모서리를 중심으로 돌기 때문에 바깥이 둥글다 // Fill the corners as rectangles :: The coin turns about the corner, so the outside is rounded
* 바깥을 도는 문제의 모서리는 모두 모으면 원 하나. // Around the outside, the corners always add up to one full circle.
---
: 동전 하나를 삼각형에 바짝 붙여 굴려 보세요. 물감을 묻혔다면 어떤 자국이 남을까요? // Roll a coin tight against a triangle. If it were wet with paint, what mark would it leave?
$ 2 × 12 = 24 :: 변을 따라갈 때는 곧은 띠예요. 폭은 동전의 지름 이, 길이는 변 세 개를 합한 십이. // Along the sides it leaves straight strips, two wide, with total length twelve.
? 꼭짓점을 돌 때는 어떤 모양이 될까요? // What shape does it make at a corner?
: 동전이 꼭짓점을 딛고 빙 돌아요. 가장 먼 곳까지 이 센티미터니까 반지름 이인 부채꼴이에요. // The coin pivots on the corner. Its far edge is two centimetres away, so it sweeps a sector of radius two.
: 그런데 각을 모르잖아요. 세 부채꼴의 중심각을 따로따로 알 필요가 있을까요? // But we do not know the angles. Do we really need each one?
$ 360° :: 각각은 외각이고, 외각은 모두 합하면 삼백육십 도. 세 조각을 붙이면 원 하나가 돼요. // Each is an exterior angle, and together they make three hundred sixty degrees: one whole circle.
$ 24 + 4π :: 띠 이십사에 원 사 파이를 더하면 끝이에요. // The strips give twenty-four and the circle four pi.
: 하나하나 몰라도 합은 알 수 있다. 수학에서 아주 자주 쓰는 멋진 생각이에요. // You can know a total without knowing the parts. It is a beautiful idea that comes up again and again.
`;

  W.g1u9 = `
# 비스듬히 돌린 삼각형 // Spin a triangle around its longest side
@ gr; -0.6,5.6,-2.9,2.9; =; !; s0,0,1.8,2.4,5,0,0,0; s0,0,1.8,-2.4,5,0; d1.8,2.4,1.8,-2.4; O1.8,0,0.45,2.4; n0.6,1.7,3; n3.7,1.6,4; n3.3,0.35,5 :: 원뿔 두 개가 밑면을 맞대고 붙은 모양 // Two cones joined base to base
k 3,4,5
~ 세 변이 3 cm, 4 cm, 5 cm인 직각삼각형을 가장 긴 변을 축으로 한 바퀴 돌려요. 팽이 같은 모양이 나와요. // A right triangle with sides 3, 4 and 5 cm is spun around its longest side. It makes a shape like a spinning top.
? 이 회전체의 부피와 겉넓이를 구하세요. // Find the volume and surface area of this solid.
- 직각인 꼭짓점에서 긴 변까지의 거리가 두 원뿔의 반지름이다 // The distance from the right angle to the long side is the radius of both cones
- 삼각형의 넓이를 두 가지로 써서 반지름을 찾는다 // Write the triangle's area two ways to find it
- 두 원뿔을 따로 구하지 않고 한꺼번에 더한다 // Add the two cones together in one go
> {1|2} × 3 × 4 = {1|2} × 5 × r → r = 2.4 :: 같은 넓이 6 // The same area, 6
> {1|3}π × 2.4^2 × 5 = 9.6π (cm³) :: 두 높이의 합이 5이다 // The two heights add to 5
> π × 2.4 × 3 + π × 2.4 × 4 = 16.8π (cm²) :: 두 원뿔의 옆넓이. 맞댄 밑면은 겉이 아니다 // The two side areas. The joined bases are not on the outside
^ 높이가 h, 5 − h인 두 원뿔이라도 부피의 합은 {1|3}πr^2 × (h + 5 − h)라서 h를 몰라도 돼요. // With heights h and 5 − h, the volumes add to {1|3}πr^2 × (h + 5 − h), so h is not needed.
? 같은 삼각형을 4 cm인 변을 축으로 돌리면 부피는? // Spin the same triangle around the 4 cm side. What is the volume?
> {1|3}π × 3^2 × 4 = 12π (cm³) :: 보통의 원뿔. 더 크다 // An ordinary cone, and larger
? 가로 6 cm, 세로 4 cm인 직사각형을, 세로 변에서 2 cm 떨어진 바깥의 평행한 직선을 축으로 돌립니다. 부피는? // A 6 cm by 4 cm rectangle spins around a line parallel to its 4 cm side, 2 cm outside it. Find the volume.
> π × 8^2 × 4 − π × 2^2 × 4 = 256π − 16π :: 큰 원기둥에서 구멍을 뺀다 // Large cylinder minus the hole
> 240π (cm³)
! 겉넓이에 밑면의 원을 더한다 :: 두 원뿔이 맞붙은 면은 안쪽에 숨어 있다 // Add the circular base to the surface :: The face where the cones join is hidden inside
* 축이 바뀌면 입체도 바뀐다. 반지름은 축까지의 거리. // Change the axis and you change the solid. The radius is the distance to the axis.
---
: 직각삼각형 종이를 막대에 붙이고 빙글 돌려요. 그런데 이번에는 가장 긴 변을 막대에 붙였어요. // Tape a right triangle to a stick and spin it. This time the longest side is on the stick.
? 어떤 모양이 될지 눈을 감고 그려 볼까요? // Close your eyes. What shape do you see?
: 위아래가 뾰족한 팽이예요. 원뿔 두 개가 넓은 면을 맞대고 있죠. // A top, pointed at both ends: two cones with their wide faces together.
$ {1|2} × 3 × 4 = 6 :: 반지름이 필요한데 그림에 없어요. 그럴 땐 넓이를 두 번 써요. 직각을 낀 변으로 구하면 육. // We need a radius that is not given. So use the area twice. From the short sides it is six.
$ {1|2} × 5 × r = 6 :: 긴 변을 밑변으로 봐도 같은 육이니까 반지름은 이 점 사. // With the long side as base it is still six, so the radius is two point four.
$ {1|3}π × 2.4^2 × 5 :: 두 원뿔의 높이는 모르지만 합은 오예요. 반지름이 같으니 한 번에 계산해도 돼요. // We do not know each height, but they add to five. The radius is shared, so do it in one step.
$ 9.6π,   16.8π :: 부피는 구 점 육 파이, 겉넓이는 십육 점 팔 파이. // Volume nine point six pi, surface sixteen point eight pi.
: 넓이를 두 가지로 쓰기. 모르는 높이가 나오면 가장 먼저 떠올려 보세요. // Write the area two ways. When a height is missing, think of that first.
# 구와 원뿔과 원기둥의 신기한 비 // The wonderful ratio of cone, sphere and cylinder
@ bar; 1:1; 2:2; 3:3 :: 원뿔 : 구 : 원기둥 = 1 : 2 : 3 // Cone : sphere : cylinder = 1 : 2 : 3
k 4,5
~ 고대의 수학자 아르키메데스는 원기둥에 꼭 맞게 들어간 공을 발견하고 무척 기뻐해서, 자기 무덤에 그 그림을 새겨 달라고 했대요. // Archimedes was so proud of the ball that fits exactly in a cylinder that he asked for it to be carved on his tomb.
? 반지름이 r인 구, 그 구가 꼭 맞게 들어가는 원기둥, 그 원기둥에 꼭 맞는 원뿔의 부피의 비를 구하세요. // Find the ratio of volumes: a cone that just fits in the cylinder, a sphere of radius r, and the cylinder that just holds the sphere.
- 원기둥과 원뿔의 높이는 구의 지름 2r이다 // The cylinder and cone have height 2r, the sphere's diameter
- 세 부피를 πr^3으로 나타낸다 // Write all three volumes with πr^3
> {1|3}πr^2 × 2r = {2|3}πr^3 :: 원뿔 // Cone
> {4|3}πr^3 :: 구 // Sphere
> πr^2 × 2r = 2πr^3 = {6|3}πr^3 :: 원기둥 // Cylinder
> 2 : 4 : 6 = 1 : 2 : 3
^ r = 3이면 18π, 36π, 54π. 비는 1 : 2 : 3이에요. // With r = 3: 18π, 36π and 54π, in the ratio 1 : 2 : 3.
? 같은 구와 원기둥의 겉넓이의 비는? // What is the ratio of the surface areas of the sphere and the cylinder?
> 4πr^2 : (2πr × 2r + 2πr^2) = 4 : 6 = 2 : 3 :: 겉넓이도 2 : 3 // Surface areas are 2 : 3 as well
? 원기둥에 물을 가득 채우고 꼭 맞는 구를 넣었다가 꺼냈습니다. 남은 물의 높이는 원기둥 높이의 몇 배일까요? // The cylinder is full of water. The sphere is pushed in and taken out. What fraction of the height does the remaining water reach?
> 1 − {2|3} = {1|3} :: 구의 부피만큼 넘쳤다 // A sphere's worth overflowed
! 원뿔의 높이를 r로 둔다 :: 구가 꼭 맞으려면 높이는 지름 2r이어야 한다 // Give the cone height r :: For the sphere to fit, the height must be the diameter, 2r
* 원뿔 1, 구 2, 원기둥 3. 하나를 알면 셋을 안다. // Cone 1, sphere 2, cylinder 3. Know one and you know all three.
---
: 이천 년도 더 전에 아르키메데스가 가장 자랑스러워한 발견을 만나 볼게요. // Let us meet the discovery Archimedes was proudest of, more than two thousand years ago.
: 원기둥에 공이 꼭 맞게 들어가 있어요. 위도 아래도 옆도 딱 닿아 있죠. // A ball fits exactly inside a cylinder, touching the top, the bottom and the sides.
? 공은 원기둥을 얼마나 채우고 있을까요? 반쯤? // How much of the cylinder does the ball fill? About half?
$ πr^2 × 2r = 2πr^3 :: 원기둥의 높이는 공의 지름이니 이아르. 부피는 이 파이 아르 세제곱. // The height is the ball's diameter, two r, so the volume is two pi r cubed.
$ {4|3} ÷ 2 = {2|3} :: 공은 삼분의 사 파이 아르 세제곱. 나눠 보면 꼭 삼분의 이예요. // The ball is four thirds pi r cubed. Divide, and it is exactly two thirds.
$ {1|3} :: 원뿔은 언제나 원기둥의 삼분의 일이고요. // And a cone is always one third of its cylinder.
$ 1 : 2 : 3 :: 그래서 원뿔, 구, 원기둥은 일 대 이 대 삼. 둥근 것들 사이에 이렇게 깔끔한 비가 숨어 있었어요. // So cone, sphere and cylinder are one to two to three. Such a tidy ratio hiding in round things.
: 공식 세 개를 따로 외우지 말고 이 비로 묶어 두세요. 훨씬 오래 기억나요. // Do not memorize three separate formulas. Tie them together with this ratio and you will remember them far longer.
`;

  W.g1u10 = `
# 평균과 중앙값이 같아지는 수 // The number that makes mean and median equal
@ nl; 0; 14; 2; c4; c7; c9; o2; o6; o12 :: 채운 점이 4, 7, 9. 빈 점이 x의 답 셋 // Filled dots: 4, 7, 9. Open dots: the three values of x
k 1
~ 네 수 4, 7, 9, x가 있어요. x에 따라 평균도 바뀌고 중앙값도 바뀌어요. 그런데 둘이 딱 같아지는 때가 있어요. // There are four numbers: 4, 7, 9 and x. As x changes, so do the mean and the median. At times they are exactly equal.
? 평균과 중앙값이 같아지는 x의 값을 모두 구하세요. // Find every x that makes the mean equal the median.
- 평균은 식 하나로 쓸 수 있다 // The mean is one expression
- 중앙값은 x가 어디에 놓이느냐에 따라 달라진다 // The median depends on where x falls
- 세 경우로 나누고, 나온 답이 그 경우에 맞는지 확인한다 // Split into three cases and check each answer fits its case
> 평균 = {20 + x|4} || mean = {20 + x|4}
> x ≤ 4: {4 + 7|2} = 5.5 → x = 2 :: 20 + x = 22. 4 이하가 맞다 // 20 + x = 22, and 2 is at most 4
> 4 < x < 9: {7 + x|2} → x = 6 :: 20 + x = 14 + 2x. 사이에 있다 // 20 + x = 14 + 2x, and 6 is in between
> x ≥ 9: {7 + 9|2} = 8 → x = 12 :: 20 + x = 32. 9 이상이 맞다 // 20 + x = 32, and 12 is at least 9
> 2, 6, 12
^ x = 6이면 4, 6, 7, 9. 평균 26 ÷ 4 = 6.5, 중앙값 6.5예요. // With x = 6: 4, 6, 7, 9 has mean 26 ÷ 4 = 6.5 and median 6.5.
? 세 수 2, 8, x의 평균과 중앙값이 같아지는 x를 모두 구하세요. // Find every x for which 2, 8 and x have equal mean and median.
> x ≤ 2: 10 + x = 6 → x = −4 :: 중앙값 2 // Median 2
> 2 < x < 8: 10 + x = 3x → x = 5 :: 중앙값 x // Median x
> x ≥ 8: 10 + x = 24 → x = 14 :: 중앙값 8. 답은 −4, 5, 14 // Median 8. So −4, 5 and 14
? 다섯 수 1, 3, 5, 6, x의 중앙값이 5일 때 평균이 가장 작은 경우의 평균은? (x는 자연수) // The median of 1, 3, 5, 6 and x is 5. What is the smallest possible mean? (x is a natural number.)
> x ≥ 5 :: 5가 가운데에 오려면 x가 5 이상 // For 5 to be in the middle, x must be at least 5
> (1 + 3 + 5 + 6 + 5) ÷ 5 = 4
! x가 가장 크다고만 생각해 12라고 답한다 :: x가 맨 앞이나 가운데에 올 수도 있다 // Assume x is the largest and answer 12 :: x could also come first or in the middle
* 자리가 정해지지 않은 수는 자리마다 나누어 푼다. // If you do not know where a number goes, solve once for each place.
---
: 네 수 가운데 하나가 숨어 있어요. 엑스라고 부를게요. 이 수를 이리저리 움직여 볼 거예요. // One of four numbers is hidden. Call it x. We are going to slide it around.
$ {20 + x|4} :: 평균은 쉬워요. 다 더해서 사로 나누면 돼요. // The mean is easy: add them all and divide by four.
? 중앙값은 어떨까요? 엑스가 어디 있는지 모르는데 가운데를 찾을 수 있을까요? // What about the median? Can we find the middle without knowing where x is?
: 그래서 나눠요. 엑스가 맨 앞에 있을 때, 가운데 끼어 있을 때, 맨 뒤에 있을 때. // So we split it up: x in front, x in the middle, x at the end.
$ 5.5 → x = 2 :: 맨 앞이면 중앙값은 사와 칠의 가운데, 오 점 오. 풀면 엑스는 이. 사보다 작으니 합격. // In front, the median is halfway from four to seven: five point five. That gives x is two, less than four. It passes.
$ {7 + x|2} → x = 6 :: 가운데 끼면 중앙값에도 엑스가 들어가요. 풀면 육. 이것도 합격. // In the middle, x is part of the median. We get six, and that passes too.
$ 8 → x = 12 :: 맨 뒤면 중앙값은 팔, 엑스는 십이. // At the end, the median is eight and x is twelve.
: 답이 세 개나 나왔어요. 경우를 나누고, 나온 답이 그 경우에 맞는지 꼭 확인하세요. // Three answers! Split into cases, and always check that each answer fits its own case.
# 부분마다 이겼는데 전체는 졌다? // Winning every part but losing overall
@ tb; 성공률//success,쉬운 슛//easy,먼 슛//long,전체//all/A,90%,30%,35%/B,80%,20%,75% :: A는 두 종류 모두 앞서지만 전체는 B가 앞선다 // A leads in both kinds, yet B leads overall
k 4,1
~ 농구부의 A와 B가 슛 성공률을 겨뤄요. A는 쉬운 슛 10번 중 9번, 먼 슛 100번 중 30번을 넣었고, B는 쉬운 슛 100번 중 80번, 먼 슛 10번 중 2번을 넣었어요. // Players A and B compare shooting. A makes 9 of 10 easy shots and 30 of 100 long shots. B makes 80 of 100 easy shots and 2 of 10 long shots.
? 종류별 성공률과 전체 성공률을 비교하고, 왜 이상한 결과가 나오는지 설명하세요. // Compare the rates by type and overall, and explain the strange result.
- 종류마다 상대도수를 구한다 // Find the relative frequency for each type
- 전체는 넣은 수의 합 ÷ 던진 수의 합이다 // Overall = total made ÷ total tried
> A: {9|10} = 90%, {30|100} = 30%
> B: {80|100} = 80%, {2|10} = 20% :: 두 종류 모두 A가 높다 // A is higher in both
> A: {39|110} ≈ 35%, B: {82|110} ≈ 75% :: 전체는 B가 훨씬 높다 // Overall, B is far higher
> 던진 슛의 종류가 다르다 || They took different kinds of shots :: A는 거의 어려운 슛만 던졌다 // A took mostly hard shots
^ A의 전체 성공률은 30%에 가깝고, B는 80%에 가까워요. 많이 던진 쪽으로 끌려간 거예요. // A's overall rate is near 30% and B's near 80%. Each is pulled towards the type tried most.
? A와 B가 쉬운 슛 50번, 먼 슛 50번을 똑같이 던지고 종류별 성공률이 그대로라면 전체 성공률은? // If both took 50 easy and 50 long shots at the same rates, what would the overall rates be?
> A: 45 + 15 = 60 → 60%
> B: 40 + 10 = 50 → 50% :: 조건을 같게 하면 A가 앞선다 // Under equal conditions A leads
? 1반 20명의 평균이 80점, 2반 30명의 평균이 70점일 때 두 반 전체의 평균은? // Class 1 (20 students) averages 80 and class 2 (30 students) averages 70. Find the overall mean.
> (80 × 20 + 70 × 30) ÷ 50 = 74 :: 75가 아니다 // Not 75
! (90% + 30%) ÷ 2 = 60%가 A의 전체 성공률 :: 던진 수가 달라서 비율을 평균 내면 안 된다 // A's overall rate is (90% + 30%) ÷ 2 = 60% :: The numbers of shots differ, so do not average the rates
* 비율을 비교할 때는 무엇이 얼마나 섞였는지 본다. // When comparing rates, look at how the groups are mixed.
---
: 쉬운 슛도 먼 슛도 에이가 더 잘 넣어요. 그럼 전체 성공률도 당연히 에이가 높겠죠? // A is better at easy shots and better at long shots. So A must be better overall, right?
$ 90% > 80%,   30% > 20% :: 종류마다 보면 분명히 에이가 앞서요. // Type by type, A is clearly ahead.
$ {39|110},   {82|110} :: 그런데 합쳐 보면 에이는 백열 번 중 서른아홉 번, 비는 여든두 번. 뒤집혔어요! // But combined, A made thirty-nine of one hundred ten and B made eighty-two. It flipped!
? 계산이 틀린 걸까요? // Did we make a mistake?
: 아니에요. 에이는 어려운 먼 슛을 백 번이나 던졌어요. 비는 쉬운 슛만 백 번 던졌고요. // No. A took one hundred of the hard long shots. B took one hundred easy ones.
: 전체 비율은 많이 던진 쪽으로 끌려가요. 그래서 어려운 일에 많이 도전한 에이가 손해를 본 거예요. // The overall rate is pulled towards whatever you try most. A looks worse only for trying harder shots.
$ 60%,   50% :: 똑같이 오십 번씩 던지게 하면 다시 에이가 앞서요. // Give both fifty of each kind and A leads again.
: 이런 현상을 심슨의 역설이라고 해요. 병원이나 학교를 비교하는 뉴스에서도 실제로 일어나요. // This is called Simpson's paradox. It really happens in news stories comparing hospitals or schools.
`;
})(typeof window !== 'undefined' ? window : globalThis);
