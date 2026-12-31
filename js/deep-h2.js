/* 고2 심화 카드. 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.deepText;

  W.h2u1 = `
# 피아노 건반에 숨은 2의 12제곱근 // The twelfth root of 2 inside a piano
@ tb; 음//note,도//C,미//E,파//F,솔//G,도′//C′/반음 수//half steps,0,4,5,7,12/진동수 비//ratio,1,1.260,1.335,1.498,2 :: 반음 하나마다 진동수에 같은 수를 곱한다 // Each half step multiplies the frequency by the same number
k 1,3
~ 피아노에서 한 옥타브 위의 도는 진동수가 딱 2배예요. 그 사이를 12개의 반음으로 똑같이 나누려면 반음 하나는 몇 배여야 할까요? // One octave up doubles the frequency exactly. If the octave is split into 12 equal half steps, by what number does each half step multiply?
? 반음 하나마다 곱하는 수 r를 구하고, 7반음 위의 "솔"이 아름다운 비 3 : 2에 얼마나 가까운지 알아보세요. (log 2 = 0.3010, log 1.498 = 0.1756) // Find the multiplier r for one half step, and see how close the G seven half steps up is to the pure ratio 3 : 2. (log 2 = 0.3010, log 1.498 = 0.1756)
- 똑같이 "더하는" 것이 아니라 똑같이 "곱한다" // Equal steps here mean multiplying, not adding
- 12번 곱해서 2가 되는 수이다 // Twelve multiplications must give 2
- 지수를 다룰 때는 로그를 쓴다 // Use logs to handle the exponent
> r^12 = 2 → r = 2^(1/12) :: 약 1.0595 // About 1.0595
> 솔: r^7 = 2^(7/12) || G: r^7 = 2^(7/12)
> log r^7 = {7|12} × 0.3010 ≈ 0.1756
> r^7 = 1.498 :: 1.5와 0.2%도 차이 나지 않는다 // Less than 0.2% away from 1.5
^ {1.5 − 1.498|1.5} 은 약 0.0013, 곧 0.13%예요. 귀로는 거의 구별할 수 없어요. // {1.5 − 1.498|1.5} is about 0.0013, or 0.13%. The ear can hardly tell.
? 가온 "라"는 440 Hz예요. 3반음 위의 "도"는 몇 Hz일까요? (2^(1/4) = 1.1892) // The A above middle C is 440 Hz. What is the C three half steps higher? (2^(1/4) = 1.1892)
> 440 × 2^(3/12) = 440 × 2^(1/4)
> 440 × 1.1892 ≈ 523.2 :: 약 523 Hz // About 523 Hz
? 3 : 2로만 계속 쌓으면 옥타브와 딱 맞을 수 있을까요? // If you stack only 3 : 2 steps, can you ever land exactly on an octave?
> ({3|2})^m = 2^n → 3^m = 2^(m + n)
> 홀수 = 짝수이므로 있을 수 없다 || odd = even, which is impossible :: 그래서 2의 12제곱근으로 조금씩 타협했다 // That is why pianos compromise with the twelfth root of 2
! 반음 하나는 진동수를 2 ÷ 12만큼 더한다 :: 더하면 높은 음일수록 간격이 좁게 들린다. 귀는 비를 듣는다 // A half step adds 2 ÷ 12 to the frequency :: Then high notes would sound closer together. The ear hears ratios
* 똑같은 간격으로 들리려면 똑같은 수를 곱한다. // To sound equally spaced, multiply by the same number each time.
---
: 도에서 높은 도까지, 피아노에는 반음이 열두 개 있어요. // From C up to the next C, a piano has twelve half steps.
$ 440, 880 :: 한 옥타브 올라가면 진동수가 정확히 두 배가 돼요. // One octave higher and the frequency is exactly doubled.
? 그럼 반음마다 얼마씩 더해야 할까요? // So how much should each half step add?
: 더하면 안 돼요. 우리 귀는 차이가 아니라 비를 듣거든요. 똑같이 곱해야 해요. // It should not add at all. Our ears hear ratios, not differences. It must multiply.
$ r^12 = 2 :: 열두 번 곱해서 이가 되는 수. 이의 십이 제곱근이에요. // The number that gives two after twelve multiplications: the twelfth root of two.
$ 2^(7/12) = 1.498 :: 도에서 솔까지는 일곱 번. 거의 일 점 오예요. // From C to G is seven of them, almost one point five.
: 일 점 오, 곧 삼 대 이는 가장 아름답게 어울리는 비로 알려져 있어요. // One point five, or three to two, is known as one of the sweetest harmonies.
: 정확히 맞출 수는 없지만 귀가 모를 만큼 가까워요. 피아노는 무리수로 조율된 악기랍니다. // It cannot be perfect, but it is too close for the ear to mind. A piano is tuned with irrational numbers.
# 왜 1로 시작하는 수가 많을까? 벤포드의 법칙 // Why so many numbers start with 1
@ bar; 30:1;18:2;12:3;10:4;8:5;7:6;6:7;5:8;5:9 :: 첫 자리 숫자의 비율(%). 1이 가장 많고 9가 가장 적다 // Percent of numbers by first digit. 1 is most common and 9 least
k 3,5
~ 도시의 인구, 강의 길이, 주식 값. 첫 자리 숫자를 세어 보면 1로 시작하는 수가 30%나 돼요. 아홉 숫자가 똑같이 나와야 하지 않나요? // City populations, river lengths, share prices. Count first digits and about 30% start with 1. Should all nine digits not be equally likely?
? 해마다 10%씩 늘어나는 값이 있습니다. 첫 자리 숫자가 1인 기간과 9인 기간을 비교하고, 1의 비율이 log 2가 되는 까닭을 설명하세요. (log 2 = 0.3010, log 3 = 0.4771, log 1.1 = 0.0414) // A quantity grows 10% a year. Compare how long its first digit is 1 with how long it is 9, and explain why the share of 1 is log 2. (log 2 = 0.3010, log 3 = 0.4771, log 1.1 = 0.0414)
- 값이 100에서 1000이 될 때까지를 한 바퀴로 본다 // Treat the climb from 100 to 1000 as one lap
- 똑같은 비율로 늘면 로그 값은 똑같은 빠르기로 늘어난다 // Growth by a fixed ratio means the log grows at a steady speed
> 100 → 200: log 2 = 0.3010
> 900 → 1000: log {10|9} = 1 − 2 × 0.4771 = 0.0458
> 한 바퀴 전체는 log 10 = 1 || One whole lap is log 10 = 1
> 0.3010 ÷ 0.0414 ≈ 7.3, 0.0458 ÷ 0.0414 ≈ 1.1 :: 1로 시작하는 기간은 7년 남짓, 9로 시작하는 기간은 1년 남짓 // About 7 years starting with 1, about 1 year starting with 9
> 첫 자리가 1일 비율 = log 2 = 30.1% || Share of first digit 1 = log 2 = 30.1%
^ 아홉 비율을 모두 더하면 log {2|1} + log {3|2} + … + log {10|9} = log 10 = 1로 딱 맞아요. // All nine shares add up: log {2|1} + log {3|2} + … + log {10|9} = log 10 = 1.
? 첫 자리 숫자가 2 또는 3일 비율은? // What share of numbers start with 2 or 3?
> log 3 − log 2 + log 4 − log 3 = log 4 − log 2
> log 2 = 0.3010 :: 1로 시작하는 비율과 같다 // The same as the share starting with 1
? 2^1, 2^2, …, 2^1000 가운데 1로 시작하는 수는 약 몇 개일까요? // About how many of 2^1, 2^2, …, 2^1000 start with 1?
> 자릿수가 늘어날 때마다 1로 시작하는 수가 꼭 한 번 || Each time a digit is added, exactly one power starts with 1
> 1000 × 0.3010 = 301 → 2^1000은 302자리 → 301개 || 1000 × 0.3010 = 301 → 2^1000 has 302 digits → 301 numbers
! 숫자는 아홉 개이니 비율은 모두 {1|9} 이다 :: 여러 자릿수에 걸쳐 곱하기로 자라는 값에서는 1에 오래 머문다 // There are nine digits, so each has share {1|9} :: Values that grow by multiplying across many sizes stay at 1 for a long time
* 곱하기로 자라는 세상에서는 로그 눈금이 공평한 자다. // In a world that grows by multiplying, the log scale is the fair ruler.
---
: 신문에 나온 수를 아무거나 모아 첫 자리만 세어 보세요. 일이 유난히 많아요. // Collect any numbers from a newspaper and count only the first digits. There are far too many ones.
? 왜 하필 일일까요? // Why one, of all digits?
: 해마다 십 퍼센트씩 커지는 도시를 상상해요. 인구가 백만 명이에요. // Imagine a city that grows ten percent a year. It has a million people.
$ 100 → 200 :: 백만에서 이백만이 되려면 백 퍼센트가 늘어야 해요. 칠 년 넘게 걸리죠. // To go from one million to two it must grow by a hundred percent. That takes over seven years.
$ 900 → 1000 :: 구백만에서 천만은 십일 퍼센트만 늘면 돼요. 일 년 남짓이에요. // From nine million to ten it needs only eleven percent. A little over a year.
: 그래서 첫 자리가 일인 채로 오래 머물고, 구는 스쳐 지나가요. // So it lingers with a first digit of one, and rushes past nine.
$ log 2 = 0.3010 :: 로그 눈금으로 재면 일이 차지하는 길이가 딱 삼십 퍼센트예요. // Measured on a log scale, the ones take up exactly thirty percent.
: 숫자를 지어낸 가짜 장부는 이 비율이 맞지 않아요. 그래서 회계 감사에 쓰인답니다. // People who invent numbers rarely match this pattern, so auditors use it to spot fake accounts.
`;

  W.h2u2 = `
# 세 변만으로 넓이를, 헤론의 공식 // Area from three sides: Heron's formula
@ gr; -1,15,-1.7,13; =; !; s0,0,14,0,5,12,0,0; d5,0,5,12; n1.7,6.8,13; n10.4,6.9,15; n7,-0.9,14; n5.9,5,h :: 세 변이 13, 14, 15인 땅 // A plot with sides 13, 14 and 15
k 3,6
~ 세모난 땅의 둘레에 줄자를 대어 세 변을 쟀어요. 13 m, 14 m, 15 m. 높이도 각도 모르는데 넓이를 알 수 있을까요? // You tape around a triangular plot: 13 m, 14 m and 15 m. With no height and no angle, can you know its area?
? 세 변의 길이가 13, 14, 15인 삼각형의 넓이를 코사인법칙으로 구하고, 세 변만으로 넓이를 구하는 공식을 만드세요. // Use the cosine rule to find the area of a triangle with sides 13, 14, 15, then build a formula that uses only the three sides.
- 코사인법칙으로 cos C를 구하고 sin C로 바꾼다 // Get cos C from the cosine rule and turn it into sin C
- 같은 일을 문자로 하고 인수분해한다 // Do the same with letters and factor
> cos C = {13^2 + 14^2 − 15^2|2 × 13 × 14} = {5|13} :: C는 13과 14의 끼인각 // C is the angle between 13 and 14
> sin C = {12|13}, S = {1|2} × 13 × 14 × {12|13} = 84
> 16S^2 = 4a^2b^2 − (a^2 + b^2 − c^2)^2 :: S = {1|2}ab sin C를 제곱하고 sin^2 C = 1 − cos^2 C // Square S = {1|2}ab sin C and use sin^2 C = 1 − cos^2 C
> 16S^2 = (a + b + c)(a + b − c)(c + a − b)(c − a + b)
> S = √(s(s − a)(s − b)(s − c)), s = {a + b + c|2}
^ s = 21이면 21 × 8 × 7 × 6 = 7056 = 84^2이에요. // With s = 21: 21 × 8 × 7 × 6 = 7056 = 84^2.
? 세 변이 5, 6, 7인 삼각형의 넓이는? // What is the area of the triangle with sides 5, 6, 7?
> s = 9 → S = √(9 × 4 × 3 × 2) = √(216)
> 6√(6)
? 둘레가 12로 정해진 삼각형 가운데 넓이가 가장 큰 것은? (s = 6) // Of all triangles with perimeter 12, which has the greatest area? (s = 6)
> (6 − a) + (6 − b) + (6 − c) = 6 :: 합이 정해진 세 양수의 곱은 모두 같을 때 가장 크다 // The product of three positives with fixed sum is greatest when they are equal
> a = b = c = 4 → S = √(6 × 2 × 2 × 2) = 4√(3)
! 세 변이 3, 4, 8이면 s = 7.5를 넣어 구한다 :: s − c = −0.5라 근호 안이 음수이다. 3 + 4 < 8이라 삼각형이 아니다 // For sides 3, 4, 8 put in s = 7.5 :: s − c = −0.5 makes the root negative. Since 3 + 4 < 8 there is no such triangle
* 세 변이 정해지면 삼각형이 정해지고, 넓이도 정해진다. // Three sides fix the triangle, so they fix its area too.
---
: 삼각형 모양의 땅이 있어요. 한가운데 연못이 있어서 높이를 잴 수가 없네요. // Here is a triangular plot. A pond in the middle keeps you from measuring the height.
$ 13, 14, 15 :: 하지만 둘레의 세 변은 줄자로 잴 수 있어요. // But the three sides can be taped.
? 세 변만으로 넓이를 알 수 있을까요? // Is that enough to know the area?
: 세 변이 정해지면 삼각형은 하나뿐이에요. 그러니 넓이도 하나뿐이죠. 답은 반드시 있어요. // Three sides allow only one triangle, so only one area. The answer must exist.
$ cos C = {5|13} :: 코사인법칙이 세 변에서 각을 꺼내 줘요. // The cosine rule pulls an angle out of the sides.
$ sin C = {12|13} :: 코사인을 알면 사인도 알아요. // Know the cosine and you know the sine.
: 넓이는 여든넷이에요. 같은 일을 문자로 하면 각이 사라지고 변만 남아요. // The area is eighty-four. Do it with letters and the angle disappears, leaving only sides.
$ S = √(s(s − a)(s − b)(s − c)) :: 거의 이천 년 전 알렉산드리아의 헤론이 남긴 공식이에요. // Heron of Alexandria left us this formula nearly two thousand years ago.
# 다섯 방향으로 똑같이 당기면 // Pulled equally in five directions
@ gr; -1.6,1.9,-1.5,1.5; =; !; O0,0,1,1; s0,0,1,0; s0,0,0.309,0.951; s0,0,-0.809,0.588; s0,0,-0.809,-0.588; s0,0,0.309,-0.951; p1,0; p0.309,0.951; p-0.809,0.588; p-0.809,-0.588; p0.309,-0.951; n1.32,0.05,0°; n0.62,1.2,72°; n-1.15,0.75,144°; n-1.15,-0.8,216°; n0.68,-1.2,288° :: 원을 5등분한 점. 모두 더하면 한가운데 // Five equal divisions of the circle. Together they balance at the centre
k 1,3
~ 고리 하나에 줄 다섯 개를 똑같은 간격으로 묶고 똑같은 힘으로 당겨요. 고리는 어느 쪽으로 움직일까요? // Five ropes are tied to a ring at equal angles and pulled with equal force. Which way does the ring move?
? cos 0° + cos 72° + cos 144° + cos 216° + cos 288°의 값을 구하고, 이를 이용해 cos 72°의 값을 구하세요. // Find cos 0° + cos 72° + cos 144° + cos 216° + cos 288°, and use it to find cos 72°.
- 원을 5등분한 점의 x좌표의 합이다 // It is the sum of the x-coordinates of five equally spaced points
- 72° 돌려도 점들은 제자리이다. 평균인 점도 움직이지 않는다 // Turning by 72° leaves the set unchanged, so its average point cannot move
> 합 = 0 || Sum = 0 :: 72° 돌려도 그대로인 점은 원점뿐 // Only the origin stays put under a 72° turn
> cos 288° = cos 72°, cos 216° = cos 144° :: x축에 대칭 // Symmetric in the x-axis
> 1 + 2 cos 72° + 2 cos 144° = 0
> cos 144° = 2 cos^2 72° − 1 :: 꼭지각이 144°인 이등변삼각형에 코사인법칙을 쓰면 나온다 // Follows from the cosine rule in an isosceles triangle with top angle 144°
> 4c^2 + 2c − 1 = 0 → c = cos 72° = {√(5) − 1|4}
^ {√(5) − 1|4} 은 약 0.309이고, 삼각비 표의 cos 72°도 0.3090이에요. // {√(5) − 1|4} is about 0.309, and a table gives cos 72° as 0.3090.
? sin 0° + sin 40° + sin 80° + … + sin 320°의 값은? // What is sin 0° + sin 40° + sin 80° + … + sin 320°?
> 원을 9등분한 점의 y좌표의 합 = 0 || Sum of the y-coordinates of 9 equal divisions = 0
? cos 1° + cos 2° + cos 3° + … + cos 180°의 값은? // What is cos 1° + cos 2° + cos 3° + … + cos 180°?
> cos (180° − θ) = −cos θ → cos 1° + cos 179° = 0
> cos 90° = 0, cos 180° = −1 :: 짝이 없는 것 // The ones without a partner
> −1
! 줄이 홀수 개라 마주 보는 짝이 없으니 0이 아니다 :: 짝이 없어도 돌려서 제자리인 대칭이 있으면 합은 0이다 // An odd number of ropes has no opposite pairs, so the sum is not 0 :: Pairs are not needed. Rotational symmetry is enough to make it 0
* 돌려도 똑같은 모양이면, 더한 결과는 한가운데 있다. // If turning changes nothing, the total must sit at the centre.
---
: 고리에 줄 네 개를 묶어 동서남북으로 똑같이 당기면 고리는 움직이지 않아요. 마주 보는 힘이 지워지니까요. // Pull a ring equally north, south, east and west and it stays still. Opposite pulls cancel.
? 줄이 다섯 개면요? 마주 보는 짝이 없는데요. // And with five ropes? None of them has an opposite.
: 고리가 어딘가로 움직인다고 해 봐요. 그쪽을 화살표로 가리켜 두고요. // Suppose the ring does move. Point an arrow the way it goes.
$ 72° :: 이제 전체를 칠십이 도 돌려요. 줄의 모양은 처음과 똑같아요. // Now turn everything by seventy-two degrees. The ropes look exactly as before.
: 모양이 같으니 움직이는 방향도 같아야 하는데, 화살표는 돌아가 버렸어요. 말이 안 되죠. // The same ropes must pull the same way, yet the arrow has turned. That is impossible.
$ 1 + 2 cos 72° + 2 cos 144° = 0 :: 그러니 움직임은 영이에요. 식으로 쓰면 이래요. // So there is no movement at all. In symbols it looks like this.
$ cos 72° = {√(5) − 1|4} :: 여기서 칠십이 도의 정확한 값까지 나와요. // And out of it comes the exact value for seventy-two degrees.
: 계산을 줄이는 가장 멋진 방법은 대칭을 보는 거예요. // The most elegant way to avoid calculation is to notice symmetry.
`;

  W.h2u3 = `
# 세상이 끝나는 날, 하노이의 탑 // The Tower of Hanoi and the end of the world
@ tb; 원판 수//discs,1,2,3,4,5,6/옮기는 횟수//moves,1,3,7,15,31,63 :: 하나 늘 때마다 2배 하고 1을 더한다 // Each extra disc doubles the count and adds 1
k 3,6
~ 전설에 따르면 어느 사원에서 스님들이 금 원판 64개를 옮기고 있대요. 다 옮기면 세상이 끝난다고 해요. 1초에 한 번씩 옮기면 언제일까요? // Legend says monks are moving 64 golden discs, and when they finish the world will end. At one move a second, when is that?
? 막대 세 개와 크기가 다른 원판 n개가 있습니다. 한 번에 하나씩 옮기고 작은 원판 위에 큰 원판을 놓을 수 없을 때, 모두 옮기는 최소 횟수 aₙ을 구하세요. // There are three pegs and n discs of different sizes. Move one disc at a time, never a larger one onto a smaller one. Find aₙ, the least number of moves to shift the whole tower.
- 가장 큰 원판을 옮기려면 위의 n − 1개가 모두 다른 막대에 가 있어야 한다 // To move the largest disc, the other n − 1 must all be on the spare peg
- 점화식을 세우고 일반항을 구한다 // Write a recurrence, then solve it
> aₙ = aₙ₋₁ + 1 + aₙ₋₁ = 2aₙ₋₁ + 1 :: 위의 것을 옮기고, 큰 것을 옮기고, 다시 위의 것을 옮긴다 // Move the top ones away, move the big one, bring the top ones back
> aₙ + 1 = 2(aₙ₋₁ + 1), a₁ + 1 = 2
> aₙ = 2^n − 1
> a₆₄ = 2^64 − 1 = 18446744073709551615
^ 1년은 약 3.15 × 10^7초이니 1.84 × 10^19 ÷ (3.15 × 10^7)은 약 5.8 × 10^11년. 5800억 년이에요. 안심하세요. // A year is about 3.15 × 10^7 seconds, so 1.84 × 10^19 ÷ (3.15 × 10^7) is about 5.8 × 10^11 years: 580 billion. No need to worry.
? 원판 8개를 옮기는 데는 몇 번이 필요할까요? 가장 작은 원판은 몇 번 움직일까요? // How many moves do 8 discs need? How many of those move the smallest disc?
> 2^8 − 1 = 255
> 128 :: 가장 작은 원판은 한 번 걸러 움직인다. 1, 3, 5, …, 255번째 // The smallest moves every other time: moves 1, 3, 5, …, 255
? bₙ₊₁ = 3bₙ − 4, b₁ = 5인 수열의 일반항은? // Find bₙ if b₁ = 5 and bₙ₊₁ = 3bₙ − 4.
> bₙ₊₁ − 2 = 3(bₙ − 2) :: x = 3x − 4의 해 2를 양변에서 뺀다 // Subtract 2, the solution of x = 3x − 4
> bₙ = 3 × 3^(n − 1) + 2 = 3^n + 2
! 원판이 2배가 되면 횟수도 2배 :: 원판이 하나만 늘어도 약 2배가 된다. 4개는 15번, 8개는 255번 // Twice the discs means twice the moves :: Just one more disc nearly doubles it. 4 discs take 15 moves and 8 take 255
* 큰 문제를 하나 작은 문제로 나타내면 점화식이 된다. // Express a problem through the one just smaller, and you have a recurrence.
---
: 막대 세 개, 원판 여러 개. 큰 것을 작은 것 위에 올릴 수 없어요. 간단해 보이죠? // Three pegs and a pile of discs, and a big one may never sit on a small one. Looks simple?
? 원판 예순네 개를 옮기려면 어디서부터 생각해야 할까요? // With sixty-four discs, where do you even start?
: 맨 아래 가장 큰 원판만 생각해요. 이 녀석이 움직이려면 나머지가 모두 비켜야 해요. // Think only about the biggest disc at the bottom. Before it can move, all the others must get out of the way.
$ aₙ = 2aₙ₋₁ + 1 :: 비키고, 큰 것이 한 번 움직이고, 다시 돌아와요. // They clear off, the big one moves once, and they come back.
$ 1, 3, 7, 15, 31 :: 이의 거듭제곱보다 하나씩 작네요. // Each is one less than a power of two.
$ 2^64 − 1 :: 예순네 개면 약 천팔백사십사경 번이에요. // For sixty-four discs that is over eighteen quintillion moves.
: 일 초에 한 번씩 쉬지 않고 옮겨도 오천팔백억 년. 우주의 나이의 사십 배가 넘어요. // One move a second without rest takes five hundred eighty billion years, more than forty times the age of the universe.
: 두 배씩 늘어난다는 말이 얼마나 무서운지 보여 주는 이야기예요. // It is a story about how frightening doubling can be.
# 모든 말은 같은 색이다? 귀납법의 함정 // All horses are the same colour? A trap in induction
@ tb; 말의 수//horses,첫 묶음//first,둘째 묶음//second,겹치는 말//shared/4,1 2 3,2 3 4,2 3/3,1 2,2 3,2/2,1,2,없음//none :: 2마리일 때만 두 묶음이 겹치지 않는다 // Only with 2 horses do the groups fail to overlap
k 6
~ "모든 말은 색이 같다"를 수학적 귀납법으로 증명했어요. 분명히 거짓인데 증명은 그럴듯해요. 어디가 틀렸을까요? // Here is a proof by induction that all horses are the same colour. It is plainly false, yet the proof sounds fine. Where is the mistake?
? 증명: "1마리면 색이 같다. k마리의 색이 늘 같다고 가정하자. k + 1마리에서 마지막 말을 빼면 k마리가 같은 색이고, 첫 말을 빼도 k마리가 같은 색이다. 두 묶음이 겹치므로 모두 같은 색이다." 잘못된 곳을 찾으세요. // Proof: "One horse has one colour. Assume any k horses share a colour. Among k + 1, leave out the last: k share a colour. Leave out the first: k share a colour. The groups overlap, so all match." Find the error.
- 첫 단계(n = 1)가 맞는지 본다 // Check the first step, n = 1
- 다음으로 넘어가는 단계가 모든 k에서 통하는지 k = 1, 2, 3을 넣어 본다 // Check the passing step for k = 1, 2, 3
> n = 1 → 참 || n = 1 → true
> k = 2 → 3: 1, 2와 2, 3이 2에서 겹친다 || k = 2 → 3: 1, 2 and 2, 3 share horse 2
> k = 1 → 2: 1과 2는 겹치지 않는다 || k = 1 → 2: 1 and 2 share nobody :: 여기에서 고리가 끊어진다 // The chain breaks here
> P(1) → P(2)가 거짓이므로 나머지도 증명되지 않는다 || P(1) → P(2) fails, so nothing after it is proved
^ 만약 "어떤 두 마리도 색이 같다"가 참이라면 정말 모든 말이 같은 색일 거예요. 증명의 나머지는 옳아요. // If any two horses did share a colour, then all really would. The rest of the proof is fine.
? "n^2 + n은 홀수이다"는 k에서 참이면 k + 1에서도 참임을 보일 수 있어요. 그런데 왜 거짓일까요? // For "n^2 + n is odd" you can show that true for k implies true for k + 1. Why is it still false?
> (k + 1)^2 + (k + 1) = (k^2 + k) + 2(k + 1) :: 홀수 + 짝수 = 홀수. 넘어가는 단계는 맞다 // Odd + even = odd, so the step works
> n = 1 → 2 :: 첫 단계가 거짓이다. 넘어질 첫 도미노가 없다 // The first case is false. No first domino falls
? 2^n > n^2이 n ≥ 5에서 참임을 보일 때 첫 단계는 무엇일까요? // To prove 2^n > n^2 for n ≥ 5, what is the first step?
> n = 5 → 32 > 25 :: n = 2, 3, 4에서는 거짓이므로 5부터 시작한다 // It is false for n = 2, 3, 4, so start at 5
> 2^(k + 1) > 2k^2 ≥ (k + 1)^2 :: k ≥ 5이면 k^2 − 2k − 1 > 0 // For k ≥ 5, k^2 − 2k − 1 > 0
! 몇 개만 확인하면 다음 단계는 저절로 된다 :: k에서 k + 1로 가는 설명이 모든 k에서 통해야 한다 // Check a few cases and the step follows :: The passage from k to k + 1 must work for every k
* 첫 도미노가 넘어지고, 모든 도미노가 다음 것을 넘어뜨려야 한다. // The first domino must fall, and every domino must knock over the next.
---
: 오늘은 말도 안 되는 것을 증명해 볼게요. 모든 말은 색이 같다. // Today I will prove something absurd: every horse is the same colour.
: 말이 한 마리면 당연히 색이 하나예요. 첫 단계는 통과. // With one horse there is one colour. First step done.
: 이제 몇 마리든 같은 색이라고 믿고, 한 마리를 더해요. // Now trust it for some number of horses, and add one more.
$ 1, 2, 3  /  2, 3, 4 :: 네 마리라면 앞의 셋이 같은 색, 뒤의 셋도 같은 색. 가운데 둘이 겹치니 모두 같은 색이에요. // With four, the first three match and the last three match. Two are shared, so all match.
? 완벽해 보이는데, 어디가 틀렸을까요? // It looks perfect. So where is the hole?
$ 1  /  2 :: 두 마리일 때를 보세요. 첫 묶음은 한 마리, 둘째 묶음도 한 마리. 겹치는 말이 없어요. // Look at two horses. One in the first group, one in the second, and nobody shared.
: 바로 여기서 도미노가 멈춰요. 하나에서 둘로 넘어가지 못하니 그다음도 모두 무너지지 않죠. // The dominoes stop right there. One cannot knock over two, so none of the rest fall.
: 귀납법은 강력하지만, 단 한 칸만 비어도 아무것도 증명하지 못해요. // Induction is powerful, but a single gap and it proves nothing.
`;

  W.h2u4 = `
# 지금 지구 반대편은 우리와 같은 온도 // Two opposite places with the same temperature
@ gr; -10,390,-13,13; j0,360|S8.461,0.0174533,0,1.2392; x90; x180; x270; p0,8; p180,-8; o109,0; o289,0; n60,11.3,g(x) :: g(x) = f(x) − f(x + 180°). 0°와 180°에서 부호가 반대이다 // g(x) = f(x) − f(x + 180°) has opposite signs at 0° and 180°
k 6
~ 지금 이 순간, 적도 위에는 정확히 반대편과 기온이 똑같은 곳이 반드시 있어요. 온도계 하나 없이 증명할 수 있어요! // At this very moment there is a place on the equator with exactly the same temperature as the place on the opposite side. You can prove it without a thermometer!
? 적도를 따라 각 x°인 곳의 기온을 f(x)라 하고 f가 연속일 때, f(x) = f(x + 180°)인 x가 있음을 증명하세요. // Let f(x) be the temperature at longitude x° on the equator, with f continuous. Prove that some x has f(x) = f(x + 180°).
- 같다는 것을 "차가 0"으로 바꾼다 // Turn "equal" into "the difference is 0"
- g(x) = f(x) − f(x + 180°)의 부호를 두 곳에서 본다 // Look at the sign of g(x) = f(x) − f(x + 180°) in two places
> g(0°) = f(0°) − f(180°)
> g(180°) = f(180°) − f(360°) = f(180°) − f(0°) = −g(0°) :: 한 바퀴 돌면 제자리 // Once round is the same place
> g(0°) = 0이면 바로 끝 || If g(0°) = 0 we are done
> 아니면 g(0°)와 g(180°)의 부호가 반대 → 사이에 g(c) = 0인 c가 있다 || Otherwise the signs are opposite → some c between has g(c) = 0
^ g가 연속인 까닭은 연속함수의 차이기 때문이에요. 기온이 갑자기 뛰지 않는다는 것이 꼭 필요해요. // g is continuous as a difference of continuous functions. We do need the temperature not to jump.
? 네 다리의 길이가 같은 정사각형 탁자를 울퉁불퉁하지만 매끄러운 바닥에 놓았어요. 돌리기만 해도 흔들리지 않게 할 수 있는 까닭은? // A square table with equal legs stands on a smooth but uneven floor. Why can turning it always stop the wobble?
> h(θ) = (한 대각선 쪽 두 다리의 틈) − (다른 대각선 쪽 두 다리의 틈) || h(θ) = (gap under one diagonal pair) − (gap under the other)
> h(90°) = −h(0°) :: 90° 돌리면 두 대각선이 서로 바뀐다. 사이에 0이 되는 각이 있다 // A 90° turn swaps the pairs, so some angle between gives 0
? 원 모양 피자를 곧은 선 하나로, 정해진 방향 어느 쪽으로든 넓이를 똑같이 나눌 수 있을까요? 찌그러진 모양이라면? // Can a straight cut in any chosen direction halve a round pizza? What about a misshapen one?
> 선을 한쪽 끝에서 다른 쪽 끝으로 밀면 왼쪽 넓이는 0에서 전체로 연속해서 변한다 || Slide the line across: the area on its left goes continuously from 0 to all
> 절반이 되는 자리가 반드시 있다 || Somewhere it is exactly half
! 사잇값 정리는 그곳이 어디인지 알려 준다 :: 있다는 것만 알려 준다. 어디인지는 따로 찾아야 한다 // The theorem tells you where the place is :: It only says that one exists. Finding it is another job
* 같은 곳을 찾을 때는 차를 만들고 부호가 바뀌는 곳을 찾는다. // To find where two things are equal, take their difference and look for a sign change.
---
: 여러분이 적도에 서 있다고 해 봐요. 친구는 정확히 지구 반대편에 서 있고요. // Picture yourself on the equator, with a friend exactly on the other side of the world.
: 두 사람이 온도계를 들고 서로의 온도를 비교해요. 여러분 쪽이 팔 도 더 높다고 해 볼게요. // Compare thermometers. Say you are eight degrees warmer.
? 이제 둘이 같은 빠르기로 적도를 따라 반 바퀴 걸으면 어떻게 될까요? // Now both walk half way round at the same speed. What happens?
: 자리가 서로 바뀌어요. 그러면 이번에는 친구 쪽이 팔 도 더 높겠죠. // You swap places. Now your friend is the one who is eight degrees warmer.
$ 8 → −8 :: 차가 양수 팔에서 음수 팔로 바뀌었어요. // The difference went from plus eight to minus eight.
: 기온은 갑자기 뛰지 않으니 차도 이어져서 변해요. 그러니 중간 어딘가에서 꼭 영을 지나요. // Temperature does not jump, so the difference changes smoothly. Somewhere on the way it must pass zero.
$ g(c) = 0 :: 바로 그 순간 두 곳의 온도가 똑같아요. // At that moment the two temperatures are equal.
: 어디인지는 몰라요. 하지만 반드시 있다는 것은 의심할 수 없어요. 사잇값 정리의 힘이에요. // We do not know where. But there is no doubt that it exists. That is the power of the intermediate value theorem.
# 아무리 달려도 따라잡을 수 없는 평균 속력 // An average speed no car can reach
@ gr; -25,330,-15,135; j0,300|H-7200,-60,120; d0,120,315,120; x60; x120; x300; y60; y80; y120 :: 가로는 돌아올 때의 속력, 세로는 왕복 평균 속력. 120에 닿지 못한다 // Across: return speed. Up: average for the round trip. It never reaches 120
k 1,4
~ 갈 때는 시속 60 km였어요. 왕복 평균을 시속 120 km로 만들려면 돌아올 때 얼마나 빨리 달려야 할까요? 180? 300? 로켓? // You drive there at 60 km/h. How fast must you return to average 120 km/h for the round trip? 180? 300? By rocket?
? 거리가 d km인 길을 시속 60 km로 가서 시속 v km로 돌아올 때, 왕복 평균 속력 m(v)를 구하고 v → ∞일 때의 극한을 구하세요. // You travel d km at 60 km/h and return at v km/h. Find the average speed m(v) for the round trip, and its limit as v → ∞.
- 평균 속력은 (전체 거리) ÷ (전체 시간)이다. 두 속력의 평균이 아니다 // Average speed is total distance ÷ total time, not the mean of the two speeds
- 분모와 분자를 v로 나누어 극한을 구한다 // Divide top and bottom by v for the limit
> 전체 시간 = {d|60} + {d|v} || Total time = {d|60} + {d|v}
> m(v) = 2d ÷ ({d|60} + {d|v}) = {120v|v + 60}
> {120|1 + 60/v} → 120 :: v → ∞
> m(v) < 120 :: 120v < 120(v + 60). 가까워지지만 닿지 않는다 // 120v < 120(v + 60), so it gets close but never arrives
^ 시속 60 km로 가는 동안 이미 시속 120 km로 왕복할 시간을 다 써 버렸어요. 순간이동을 해야 딱 120이에요. // The trip out at 60 already uses all the time a 120 km/h round trip allows. You would have to teleport back.
? 왕복 평균을 시속 100 km로 하려면 돌아올 때의 속력은? // How fast must you return to average 100 km/h?
> 120v = 100(v + 60) → 20v = 6000
> v = 300
? 소금 20 g이 든 소금물 100 g에 물을 x g 넣을 때의 농도(%)와 x → ∞일 때의 극한은? // 100 g of salt water contains 20 g of salt. After adding x g of water, what is the concentration (%), and its limit as x → ∞?
> {20|100 + x} × 100 = {2000|100 + x}
> 0 :: 아무리 부어도 0이 되지는 않는다. 0으로 다가갈 뿐 // It never becomes 0. It only heads there
! 60과 v의 평균이 120이니 v = 180 :: v = 180이면 m = {120 × 180|240} = 90이다. 느리게 간 시간이 더 길다 // The mean of 60 and v is 120, so v = 180 :: With v = 180, m = {120 × 180|240} = 90. You spend longer at the slow speed
* 극한값은 닿는 값이 아니라 다가가는 값이다. // A limit is a value you approach, not one you must reach.
---
: 할머니 댁까지 시속 육십으로 갔어요. 늦어서 돌아올 때 빨리 달려 평균을 백이십으로 맞추고 싶어요. // You drove to Grandma's at sixty. Running late, you want to hurry back and make the average a hundred and twenty.
? 백팔십으로 달리면 될까요? // Would a hundred and eighty do it?
$ {120 × 180|240} = 90 :: 계산해 보면 겨우 구십이에요. // Work it out and you get only ninety.
: 느리게 간 시간이 훨씬 길어서 평균이 그쪽으로 끌려가요. // You spent far longer going slowly, and that drags the average down.
$ m(v) = {120v|v + 60} :: 돌아오는 속력을 브이라고 하면 평균은 이 식이에요. // With return speed v, the average is this.
$ v → ∞ :: 브이를 끝없이 키우면 백이십에 다가가요. 하지만 닿지는 않아요. // Let v grow without end and it creeps towards a hundred and twenty. But it never arrives.
: 갈 때 이미 시간을 다 써 버렸으니까요. 되돌릴 수 없는 거죠. // The time was already spent on the way there, and nothing brings it back.
: 다가가지만 닿지 않는 값. 그것을 정확하게 말하려고 극한이 태어났어요. // A value you approach and never touch. Limits were invented to say exactly that.
`;

  W.h2u5 = `
# 접선을 타고 답으로, 뉴턴의 방법 // Riding tangents to the answer: Newton's method
@ gr; -0.6,3.6,-3.4,8; P1,0,-2; s1.65,-1.1,3.15,7.9; s1.3,-0.595,2.7,4.539; p3,7; p1.8333,1.361; o1.8333,0; n2.35,7,(3, 7); x3; n1.95,-0.9,x₂; n1.05,0.75,√(2) :: y = x^2 − 2에 접선을 그어 x축까지 미끄러진다 // Draw a tangent to y = x^2 − 2 and slide to the x-axis
k 4
~ 계산기는 √(2)를 어떻게 알까요? 표를 외우는 것이 아니에요. 접선을 긋고, x축까지 미끄러지고, 또 접선을 긋고. 몇 번이면 끝나요. // How does a calculator know √(2)? It has no table. It draws a tangent, slides to the x-axis, draws another, and is done in a few steps.
? f(x) = x^2 − 2의 x = 3에서의 접선이 x축과 만나는 점을 구하고, 같은 일을 되풀이해 √(2)의 어림값을 구하세요. // Find where the tangent to f(x) = x^2 − 2 at x = 3 meets the x-axis. Repeat to approximate √(2).
- 곡선 대신 접선의 근을 구한다 // Find the root of the tangent instead of the curve
- x = a에서의 접선이 x축과 만나는 점을 식으로 만든다 // Write a formula for where the tangent at x = a crosses
> y = 2a(x − a) + a^2 − 2
> 0 = 2a(x − a) + a^2 − 2 → x = {1|2}(a + {2|a})
> 3 → {1|2}(3 + {2|3}) = {11|6} :: 약 1.8333 // About 1.8333
> {11|6} → 1.4621 → 1.4150 → 1.4142
^ √(2) = 1.41421…이에요. 네 번 만에 소수점 아래 네 자리까지 맞았어요. // √(2) = 1.41421…. Four steps gave four correct decimals.
? x^3 = 5의 근을 구하는 식을 만들고, x = 2에서 한 번 해 보세요. // Build the formula for x^3 = 5 and take one step from x = 2.
> f(x) = x^3 − 5, f′(x) = 3x^2
> 2 − {8 − 5|12} = 1.75 :: 참값은 1.7099… // The true value is 1.7099…
? f(x) = x^3 − 3x + 3에서 x = 1로 시작하면 어떻게 될까요? // What happens for f(x) = x^3 − 3x + 3 if you start at x = 1?
> f′(1) = 0 :: 접선이 x축과 나란해서 만나지 않는다. 다른 곳에서 시작해야 한다 // The tangent is parallel to the x-axis and never meets it. Start elsewhere
! 접선이 x축과 만나는 점이 바로 근이다 :: 접선의 근일 뿐이다. 되풀이하면 곡선의 근에 가까워진다 // Where the tangent meets the axis is the root :: That is only the tangent's root. Repeating brings you to the curve's root
* 어려운 곡선은 가까이에서 접선으로 바꾸어 푼다. // Swap a hard curve for its tangent, and solve that.
---
: 계산기에 루트 이를 누르면 바로 답이 나와요. 그 작은 상자 안에서 무슨 일이 벌어질까요? // Press root two on a calculator and the answer is there at once. What goes on inside that little box?
$ x^2 − 2 = 0 :: 루트 이는 이 포물선이 엑스축과 만나는 곳이에요. // Root two is where this parabola crosses the x-axis.
: 곡선의 근은 어렵지만 직선의 근은 쉬워요. 그래서 곡선을 접선으로 바꿔요. // The root of a curve is hard, but the root of a line is easy. So trade the curve for its tangent.
$ (3, 7) :: 삼에서 접선을 그어 미끄럼틀처럼 내려와요. 일 점 팔삼에 도착했어요. // Draw the tangent at three and slide down it. You land at one point eight three.
? 아직 루트 이가 아닌데 어떻게 하죠? // Not root two yet. Now what?
: 도착한 곳에서 다시 곡선으로 올라가 접선을 또 그어요. // Go back up to the curve from there and draw another tangent.
$ 1.8333 → 1.4621 → 1.4150 → 1.4142 :: 내려올 때마다 맞는 자릿수가 거의 두 배로 늘어요. // Each slide nearly doubles the number of correct digits.
: 삼백 년도 더 전에 뉴턴이 생각한 방법이 지금도 컴퓨터 속에서 일하고 있어요. // Newton thought of it more than three hundred years ago, and it is still at work inside computers.
# 포물선 거울의 비밀, 절반 규칙 // The halving secret of the parabola
@ gr; -1.2,3.6,-4.8,7.4; P1,0,0; s0.85,-0.6,2.75,7; d0,-4,1,0; p2,4,P; p1,0,M; p0,-4,Q; d2,0,2,4; x2 :: P(2, 4)에서의 접선은 x축의 딱 절반인 곳을 지난다 // The tangent at P(2, 4) crosses the x-axis exactly half way
k 2,4
~ 포물선 위의 점에서 접선을 그을 때 미분을 몰라도 되는 비법이 있어요. 옛 그리스 사람들이 알았던 "절반 규칙"이에요. // There is a trick for drawing a tangent to a parabola without derivatives. The ancient Greeks knew it as a rule of halves.
? 곡선 y = x^2 위의 점 P(a, a^2)에서의 접선이 x축과 만나는 점의 x좌표가 {a|2} 임을 보이고, y = x^n에서는 어떻게 되는지 구하세요. (a > 0) // Show that the tangent to y = x^2 at P(a, a^2) meets the x-axis at {a|2}. What happens for y = x^n? (a > 0)
- 접선의 방정식을 세우고 y = 0을 넣는다 // Write the tangent and put y = 0
- 같은 계산을 y = x^n에서 되풀이한다 // Repeat the same work for y = x^n
> y = 2a(x − a) + a^2 = 2ax − a^2
> 0 = 2ax − a^2 → x = {a|2}
> y = na^(n − 1)(x − a) + a^n :: y = x^n의 접선 // The tangent to y = x^n
> 0을 넣으면 x = a − {a|n} || Put y = 0: x = a − {a|n} :: n = 3이면 {2|3}a, n = 4이면 {3|4}a // {2|3}a for n = 3 and {3|4}a for n = 4
^ a = 2, n = 2이면 y = 4x − 4이고 x절편은 1. 그림과 같아요. // For a = 2, n = 2: y = 4x − 4 with x-intercept 1, as in the picture.
? 이 접선이 y축과 만나는 점 Q와 초점 F(0, {1|4})에 대하여 FP = FQ임을 a = 2일 때 확인하세요. // Let the tangent meet the y-axis at Q and let F be the focus (0, {1|4}). Check that FP = FQ for a = 2.
> FQ = {1|4} + 4 = {17|4}
> FP^2 = 4 + ({15|4})^2 = {289|16} → FP = {17|4} :: 이등변삼각형이라 각이 같다. 그래서 빛이 초점에서 만난다 // An isosceles triangle has equal angles, which is why light meets at the focus
? 점 (3, 5)에서 y = x^2에 그은 두 접선의 접점의 x좌표는? // From (3, 5) two tangents are drawn to y = x^2. Where do they touch?
> 5 = 2a × 3 − a^2 → a^2 − 6a + 5 = 0
> a = 1, 5 :: 두 접점의 한가운데가 3이다 // Their midpoint is 3
! 접선은 원점과 P를 이은 직선이다 :: 그 직선은 곡선과 두 점에서 만난다. 기울기가 a로 접선의 기울기 2a의 절반이다 // The tangent is the line from the origin to P :: That line meets the curve twice. Its slope a is only half the tangent's slope 2a
* 포물선의 접선은 밑변의 절반을 지난다. // The tangent to a parabola passes through the halfway point below.
---
: 자와 연필만 있어요. 이 포물선 위의 점에서 접선을 정확하게 그어 볼까요? // You have only a ruler and a pencil. Can you draw an exact tangent at this point?
? 눈으로 대충 맞추면 될까요? // Just line it up by eye?
: 더 좋은 방법이 있어요. 점에서 엑스축으로 똑바로 내려온 다음, 원점까지의 절반을 찾아요. // There is a better way. Drop straight down to the x-axis and find the halfway point back to the origin.
$ (1, 0), (2, 4) :: 그 점과 처음 점을 이으면 그게 바로 접선이에요. // Join that to your point, and you have the tangent.
: 이제 자를 대고 그으면 끝이에요. 눈대중이 아니라 정확한 접선이죠. // Lay the ruler along them and draw. No guessing, and it is exact.
: 왜 그런지는 미분이 알려 줘요. // Differentiation tells us why.
$ y = 2ax − a^2 :: 접선의 식에 와이는 영을 넣으면 엑스는 에이의 절반. 어떤 점에서도 똑같아요. // Put y equal to zero in the tangent and x is half of a, wherever you start.
$ a − {a|3} = {2|3}a :: 삼차 곡선이면 삼분의 이인 곳을 지나요. 지수가 곧 나누는 수예요. // For a cubic curve it is two thirds of the way. The exponent tells you how to divide.
: 이 절반 규칙 때문에 손전등의 반사경이 빛을 나란히 보낼 수 있어요. // This rule of halves is what lets a flashlight mirror send out a straight beam.
`;

  W.h2u6 = `
# 아르키메데스가 적분 없이 구한 넓이 // The area Archimedes found without integrals
@ gr; -2.6,3.6,-0.9,9.9; P1,0,0; s-2,4,3,9,0.5,0.25,-2,4; p-2,4,A; p3,9,B; p0.5,0.25,C; d0.5,-0.9,0.5,6.5 :: AB의 가운데 바로 아래에 C를 잡는다 // C lies directly below the midpoint of AB
k 5
~ 미적분이 태어나기 1900년 전, 아르키메데스는 포물선과 직선 사이의 넓이를 정확하게 알아냈어요. 비밀은 삼각형 하나였어요. // 1900 years before calculus, Archimedes found the exact area between a parabola and a line. The key was a single triangle.
? 포물선 y = x^2과 직선 y = x + 6으로 둘러싸인 넓이가 삼각형 ABC의 넓이의 {4|3} 배임을 확인하세요. (C는 AB의 중점과 x좌표가 같은 포물선 위의 점) // Check that the area enclosed by y = x^2 and y = x + 6 is {4|3} of triangle ABC, where C is on the parabola with the same x as the midpoint of AB.
- 교점 A, B를 구하고 정적분한다 // Find A and B, then integrate
- 삼각형은 C를 지나는 세로선으로 나누어 구한다 // Split the triangle with the vertical line through C
> x^2 = x + 6 → x = −2, 3
> ∫[−2, 3] (x + 6 − x^2) dx = {(3 + 2)^3|6} = {125|6}
> 세로 길이: 6.5 − 0.25 = 6.25 = {25|4} || Vertical length: 6.5 − 0.25 = 6.25 = {25|4} :: x = 0.5에서 직선과 포물선의 차 // The gap between line and parabola at x = 0.5
> △ABC = {1|2} × {25|4} × 5 = {125|8}
> {125|6} ÷ {125|8} = {8|6} = {4|3}
^ 다른 포물선도 마찬가지예요. y = x^2과 y = 4이면 넓이 {32|3}, 삼각형 8, 비는 {4|3}. // Any other case agrees. For y = x^2 and y = 4: area {32|3}, triangle 8, ratio {4|3}.
? 남은 두 조각에 같은 방법으로 삼각형을 넣으면 두 삼각형의 넓이의 합은 처음의 {1|4} 이에요. 이를 이용해 {4|3} 를 설명하세요. // Fitting triangles into the two leftover pieces adds {1|4} of the first triangle. Use this to explain {4|3}.
> 1 + {1|4} + {1|16} + {1|64} + …
> S = 1 + {1|4}S → S = {4|3} :: 전체는 첫 삼각형과, 전체를 {1|4} 로 줄인 것의 합 // The whole is the first triangle plus a quarter-size copy of the whole
? 폭이 6 m, 높이가 4 m인 포물선 모양 터널 입구의 넓이는? // What is the area of a parabolic tunnel mouth 6 m wide and 4 m high?
> {4|3} × ({1|2} × 6 × 4) = 16 :: 적분 없이 16 m² // 16 m², with no integration
! 넓이의 비는 자르는 직선에 따라 달라진다 :: 어떤 직선으로 잘라도 언제나 {4|3} 이다 // The ratio depends on the line you cut with :: It is {4|3} for every line
* 포물선 조각 = 그 안에 넣은 삼각형 × {4|3}. // A parabola segment is {4|3} of its inscribed triangle.
---
: 포물선 모양의 땅이 있어요. 한쪽은 곧고 한쪽은 휘었어요. 넓이를 어떻게 구할까요? // Here is a plot with one straight side and one curved like a parabola. How do you find its area?
: 우리는 적분을 하면 돼요. 하지만 이천이백 년 전에는 적분이 없었어요. // We can integrate. But twenty-two hundred years ago there were no integrals.
? 아르키메데스는 무엇을 했을까요? // So what did Archimedes do?
: 먼저 안에 들어가는 큰 삼각형을 하나 넣었어요. // First he fitted one large triangle inside.
: 그래도 양쪽에 조각이 남죠. 거기에 또 삼각형을 넣어요. 넓이를 합치면 처음의 사분의 일이에요. // Two slivers remain, so he put triangles there too. Together they are a quarter of the first.
$ 1 + {1|4} + {1|16} + … :: 이렇게 끝없이 더하면 빈틈이 점점 사라져요. // Keep going forever and the gaps fade away.
$ {4|3} :: 모두 더하면 딱 삼분의 사. 적분으로 구한 값과 똑같아요. // Added up, exactly four thirds. The very same answer as the integral.
: 끝없이 작은 조각을 더한다는 생각, 그게 적분의 씨앗이었어요. // Adding endlessly smaller pieces: that idea was the seed of integration.
# 술통의 부피를 재는 케플러의 세 번 재기 // Kepler's three measurements of a barrel
@ gr; -4.8,4.8,-3.6,3.6; =; !; J-4,4|P-0.08,0,2.6; J-4,4|P0.08,0,-2.6; s-4,-1.32,-4,1.32; s4,-1.32,4,1.32; d0,-2.6,0,2.6; n-4.35,1.9,A; n0.45,0,M; n4.35,1.9,B :: 양 끝과 가운데, 세 군데의 단면만 잰다 // Measure the cross-section at both ends and the middle
k 2,5
~ 1613년, 케플러는 결혼식에 쓸 포도주를 사다가 술통의 부피를 재는 상인의 방법이 엉터리인 것을 보고 화가 났어요. 그래서 새 방법을 만들었지요. // In 1613 Kepler, buying wine for his wedding, was annoyed by the merchant's careless way of measuring barrels. So he worked out a better one.
? 높이 x에서의 단면의 넓이 S(x)가 x의 삼차 이하의 다항식이면, 부피가 {h|6}(아래 + 4 × 가운데 + 위)로 정확히 나옴을 S(x) = x^2, 0 ≤ x ≤ h에서 확인하세요. // If the cross-section S(x) at height x is a polynomial of degree 3 or less, the volume is exactly {h|6}(bottom + 4 × middle + top). Check this for S(x) = x^2 on 0 ≤ x ≤ h.
- 부피는 단면의 넓이를 쌓은 것, 곧 정적분이다 // Volume is the cross-sections stacked up: an integral
- 두 가지 방법으로 구해 비교한다 // Find it both ways and compare
> ∫[0, h] x^2 dx = {h^3|3}
> {h|6}(0 + 4 × {h^2|4} + h^2) = {h|6} × 2h^2
> {h^3|3} :: 정확히 같다 // Exactly the same
^ S(x) = 1이면 {h|6}(1 + 4 + 1) = h. S(x) = x이면 {h|6}(0 + 2h + h) = {h^2|2}. 모두 맞아요. // For S(x) = 1: {h|6}(1 + 4 + 1) = h. For S(x) = x: {h|6}(0 + 2h + h) = {h^2|2}. All correct.
? 높이 90 cm인 술통의 양 끝의 넓이가 1500 cm², 가운데가 2400 cm²이면 부피는 약 몇 L일까요? // A barrel is 90 cm high. Its ends have area 1500 cm² and its middle 2400 cm². About how many litres does it hold?
> {90|6}(1500 + 9600 + 1500) = 15 × 12600
> 189000 cm³ = 189 L
? 반지름이 r인 구의 부피를 세 번 재기로 구하세요. // Use the three measurements to find the volume of a sphere of radius r.
> 아래 0, 가운데 πr^2, 위 0, 높이 2r || Bottom 0, middle πr^2, top 0, height 2r
> {2r|6} × 4πr^2 = {4|3}πr^3 :: 단면이 이차식이라 정확한 값이다 // The cross-section is quadratic, so this is exact
! 가운데와 양 끝의 평균을 똑같이 내면 된다 :: S(x) = x^2이면 {h|3}(0 + {h^2|4} + h^2) = {5h^3|12} 가 되어 틀린다. 가운데의 무게가 4이다 // Just average the three areas equally :: For x^2 that gives {h|3}(0 + {h^2|4} + h^2) = {5h^3|12}, which is wrong. The middle has weight 4
* 양 끝은 한 번, 가운데는 네 번, 모두 여섯으로 나눈다. // Ends once, middle four times, divide by six.
---
: 천육백십삼년, 천문학자 케플러는 결혼식을 앞두고 포도주를 샀어요. // In sixteen thirteen the astronomer Kepler was buying wine for his wedding.
: 상인은 술통에 막대를 비스듬히 넣어 길이만 재고 값을 매겼어요. 케플러는 믿을 수가 없었죠. // The merchant pushed a rod in at a slant, read one length and named a price. Kepler could not believe it.
? 배가 볼록한 술통의 부피를 간단히 잴 수 없을까요? // Is there a simple way to measure a bulging barrel?
$ {h|6}(A + 4M + B) :: 양 끝과 한가운데, 단면의 넓이를 세 번만 재면 돼요. // Measure just three cross-sections: the two ends and the middle.
: 가운데는 네 번 세요. 볼록한 부분이 부피를 많이 차지하니까요. // The middle counts four times, because the bulge holds most of the wine.
$ {2r|6} × 4πr^2 = {4|3}πr^3 :: 공에 써 보면 우리가 외운 구의 부피가 그대로 나와요. // Try it on a ball and out comes the sphere formula you memorized.
: 단면의 넓이가 삼차식까지만 되면 어림이 아니라 정확한 값이에요. // As long as the cross-section is a polynomial up to degree three, it is not an estimate but exact.
: 지금은 심프슨의 공식이라고 불러요. 컴퓨터가 적분할 때도 쓰는 방법이랍니다. // Today it is called Simpson's rule, and computers still use it to integrate.
`;
})(typeof window !== 'undefined' ? window : globalThis);
