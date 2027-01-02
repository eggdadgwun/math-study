/* 중2 유도·기원 음성 설명 대본. 형식은 talk.js 맨 위에. > 한 줄이 story-*.js 의 유도 단계 한 줄과 차례대로 짝 */
(function (G) {
  const W = G.MS.whyTalkText = G.MS.whyTalkText || {};
  W.g2u1 = `
# 순환소수를 분수로
: 0.272727, 끝없이 이어지는 수를 어떻게 분수로 바꿀까요? 끝없는 꼬리를 싹둑 자르는 가위가 있어요. 바로 뺄셈입니다. // How do we turn an endless decimal like zero point two seven two seven into a fraction? We need scissors to cut off the endless tail. The scissors are subtraction.
> 먼저 이 수에 x라는 이름을 붙여요. 이름이 있어야 계산할 수 있거든요. // First give it a name, x. We cannot work with something nameless.
> 되풀이되는 27은 두 자리예요. 그러니 소수점을 두 칸 옮기면 한 묶음이 앞으로 나와요. // The repeating part, two seven, has two digits. So moving the point two places brings out one whole block.
> 100을 곱하면 27.2727. 소수점 아래를 보세요. 아까와 똑같죠? // Multiply by one hundred: twenty-seven point two seven two seven. Look after the point. It is the same tail.
> 꼬리가 같은 두 수를 나란히 놓고 빼요. // Now subtract the two numbers with the same tail.
> 끝없는 꼬리가 모든 자리에서 지워지고 27만 남았어요! // The endless tail cancels in every place, leaving just twenty-seven!
? 왼쪽은 x가 100개에서 한 개를 뺐어요. 몇 개 남았을까요? // On the left, one hundred copies of x lose one. How many are left?
> 99개. // Ninety-nine.
> 그래서 99x는 27이에요. // So ninety-nine x is twenty-seven.
> x는 99분의 27. 분모에 9가 나오는 까닭은 100에서 1을 뺐기 때문이에요. // x is twenty-seven over ninety-nine. The nines come from one hundred minus one.
> 9로 약분하면 11분의 3. // Simplify by nine: three elevenths.
> 3을 11로 나눠 보면 정말 0.2727이 나와요. 꼬리를 똑같이 만들어 빼기, 이것만 기억하세요. // Divide three by eleven and the decimal returns. Just remember: match the tails, then subtract.
# 분모의 소인수가 2와 5뿐이면 유한소수
: 20분의 1은 깔끔하게 끝나는데 3분의 1은 왜 끝나지 않을까요? 비밀은 분모 속 소수에 있어요. // One twentieth ends neatly, but one third never does. The secret is in the primes of the denominator.
> 끝나는 소수는 분모가 10, 100, 1000인 분수로 쓸 수 있어요. 0.35는 100분의 35. // A decimal that ends can be written over ten, one hundred or a thousand. Zero point three five is thirty-five hundredths.
> 10을 쪼개면 2 곱하기 5. // Ten breaks into two times five.
> 100이면 2가 두 개, 5가 두 개예요. // One hundred has two twos and two fives.
> 10을 여러 번 곱해도 2와 5가 똑같은 개수만큼만 들어 있어요. // Any power of ten holds only twos and fives, in equal numbers.
> 20은 2가 두 개, 5가 한 개. 5가 하나 모자라네요. // Twenty has two twos but only one five. It is one five short.
> 위아래에 5를 곱해 짝을 맞추면 100분의 5, 0.05. 끝났어요! // Multiply top and bottom by five to match them. Five hundredths, and it ends!
> 그럼 3분의 1은 어떨까요? // What about one third?
? 3에 무엇을 곱해서 10의 거듭제곱을 만들 수 있을까요? // Can we multiply three by something to reach a power of ten?
> 그러려면 10의 거듭제곱 속에 3이 숨어 있어야 해요. // Then there would have to be a three hiding inside the power of ten.
> 그런데 거기에는 2와 5뿐이죠. 그래서 절대로 안 돼요. // But it holds only twos and fives. So it is impossible.
> 결론. 분모에 2와 5만 있으면 끝나는 소수예요. 3이 분자와 지워질 수도 있으니, 꼭 약분부터 하세요. // So a decimal ends only when the denominator has just twos and fives. Simplify first, since a three might cancel.
# 순환마디 앞에 다른 숫자가 있을 때
: 이번엔 0.2777이에요. 2는 한 번만 나오고 7이 되풀이돼요. 앞에 낯선 손님이 하나 끼어 있네요. // Now zero point two seven seven seven. The two appears once, and then sevens repeat. There is an odd guest at the front.
> 이름부터 붙여요. x. // Name it first: x.
> 10을 곱해서 2를 소수점 앞으로 내보내요. 이제 뒤에는 7만 남았죠. // Multiply by ten to push the two in front of the point. Only sevens are left behind it.
> 100을 곱해도 꼬리는 여전히 7, 7, 7이에요. // Multiply by one hundred, and the tail is still all sevens.
? 그럼 100x에서 무엇을 빼야 꼬리가 사라질까요? // So what should we subtract from one hundred x to lose the tail?
> x가 아니라 10x예요. 꼬리가 똑같은 것끼리 빼야 하거든요. // Not x but ten x, because the tails must match.
> 27 빼기 2는 25. 교과서의 전체 빼기 앞부분이 바로 이거예요. // Twenty-seven minus two is twenty-five. That is the textbook rule: the whole minus the front part.
> 왼쪽은 100에서 10을 빼서 90x. 분모 90도 여기서 나왔네요. // The left is one hundred minus ten, ninety x. That is where ninety comes from.
> 90x는 25니까. // Ninety x is twenty-five.
> x는 90분의 25, 약분하면 18분의 5예요. // So x is twenty-five ninetieths, or five eighteenths.
> 되풀이되는 숫자가 많으면 9가 늘고, 앞부분이 길면 0이 늘어요. 이제 그 까닭까지 아는 거예요. // More repeating digits give more nines, and a longer front gives more zeros. Now you know why.
`;
  W.g2u2 = `
# a^m × a^n = a^(m + n)
: 아르키메데스는 우주를 모래로 채우면 몇 알일지 계산했대요. 그 큰 수를 다룬 비결이 지수법칙입니다. // Archimedes worked out how many grains of sand would fill the universe. He could handle such numbers thanks to the laws of exponents.
> a 제곱은 a를 두 번, a 세제곱은 세 번 곱한 것. 뜻 그대로 풀어 써요. // a squared is two copies of a multiplied, a cubed is three. Write out what they mean.
> 둘을 곱하면 그냥 이어 붙이면 돼요. // To multiply them, just join them up.
> 곱셈뿐이니 괄호는 떼어도 되고요. // It is all multiplication, so the brackets can go.
> 세어 보면 다섯 개. 2 더하기 3이죠. // Count them: five. Two plus three.
> 그래서 곱하면 지수끼리 더하는 거예요. 곱셈인데 덧셈이라 헷갈리죠? 개수를 세기 때문이에요. // So when we multiply, we add the exponents. It is adding because we are counting copies.
> 이번에는 a 제곱이 세 번 있어요. // This time we have a squared three times over.
? 지수는 어떻게 될까요? // What happens to the exponent?
> 2를 세 번 더해요. // We add two, three times.
> 같은 수를 여러 번 더하면 곱셈. 그래서 2 곱하기 3, 6제곱이에요. // Repeated adding is multiplying, so two times three: a to the sixth.
> 마지막으로 ab를 세 번 곱하면. // Last, multiply a b three times.
> 끼리끼리 모아서 a 세제곱, b 세제곱. 지수가 두 사람 모두에게 갑니다. // Gather like with like: a cubed times b cubed. The exponent reaches them both.
# a^m ÷ a^n = a^(m − n)
: 곱하면 지수를 더했죠. 나누면 어떻게 될까요? 위아래에서 하나씩 지워 보면 금방 보여요. // Multiplying adds the exponents. What about dividing? Cross out pairs and you will see.
> 나눗셈을 분수로 바꿔 써요. a는 0이 아니어야 하고요. // Write the division as a fraction. Here a must not be zero.
> 위에는 a가 다섯 개, 아래에는 두 개. // Five copies of a on top, two below.
> 위 하나와 아래 하나가 짝지으면 1이에요. // One from the top and one from the bottom pair up to make one.
> 두 쌍이 사라지고 위에 세 개가 남았어요. 5 빼기 2죠. // Two pairs vanish, and three are left on top. Five minus two.
> 그래서 위가 많으면 지수를 빼면 됩니다. // So when the top has more, subtract the exponents.
> 개수가 같으면 모두 짝을 지어 1. 0이 아니라 1이에요! // If the counts match, everything pairs up and leaves one. One, not zero!
? 아래가 더 많으면 어떻게 될까요? // And if there are more at the bottom?
> a 제곱 나누기 a의 5제곱. 이번엔 아래가 세 개 더 많아요. // a squared over a to the fifth. The bottom has three more.
> 위는 모두 지워져 1이 되고, 아래에 세 개가 남아요. // The top pairs off completely and leaves one. Three remain below.
> 많은 쪽에 남는다. 이것만 기억하면 세 가지 경우를 외울 필요가 없어요. // What is left stays on the side with more. Remember that and you need no list of cases.
`;
  W.g2u3 = `
# 양쪽에 같은 수를 더해도 그대로
: 이미 기울어진 저울의 양쪽에 똑같은 추를 올리면 어떻게 될까요? 기운 방향은 그대로죠. 이걸 식으로 보여 드릴게요. // A scale is already tilted. Put equal weights on both sides, and it tilts the same way. Let us show that with algebra.
> b가 더 크다는 말은, b에서 a를 빼면 양수라는 뜻이에요. // Saying b is bigger means that b minus a is positive.
> 양쪽에 c를 더한 뒤에 차이를 다시 구해 봐요. // Add c to both sides and find the difference again.
> 괄호를 풀면 뒤쪽 부호가 모두 바뀌어요. // Remove the brackets, and the signs in the second one flip.
> 플러스 c와 마이너스 c가 지워지고 처음의 차이가 그대로 남았네요. // Plus c and minus c cancel. The old difference is still there.
> 차이가 여전히 양수니 순서도 그대로예요. // It is still positive, so the order is unchanged.
> 빼는 것은 음수를 더하는 것과 같으니 빼기도 똑같고요. // Subtracting is adding a negative, so that is safe too.
? 그럼 양쪽에 c를 곱하면 어떨까요? // What about multiplying both sides by c?
> 차이를 구해 c로 묶으면 c 곱하기 b 빼기 a. // Find the difference and take out c: c times the quantity b minus a.
> c가 양수면 양수끼리 곱하니 또 양수. // If c is positive, that is positive times positive.
> 그래서 양수를 곱해도 순서는 그대로예요. 만약 c가 음수라면? 그건 다음 카드에서! // So the order stays. And if c is negative? See the next card!
# 음수를 곱하면 부등호가 뒤집힌다
: 음수를 곱하면 부등호가 뒤집힌다. 많이 들었지만 까닭은 잘 모르죠? 빼기만 써서 보여 드릴게요. // Multiply by a negative and the inequality flips. You have heard it often, but why? We can show it with nothing but subtraction.
> 2는 5보다 작아요. 그런데 마이너스를 붙이면 마이너스 2가 더 커요. 빚 5만원보다 빚 2만원이 낫잖아요. // Two is less than five. But negative two is greater than negative five. Owing two dollars beats owing five.
> 이제 어떤 수든 되게 해 봐요. a가 b보다 작아요. // Now for any numbers: a is less than b.
> 양쪽에서 a를 빼요. 빼기는 순서를 바꾸지 않으니 안전하죠. // Subtract a from both sides. That is always safe.
> 왼쪽이 0이 됐어요. // The left becomes zero.
> 이번엔 양쪽에서 b를 빼요. // Now subtract b from both sides.
? 무엇이 남았나요? // What is left?
> 마이너스 b가 마이너스 a보다 작다! 뒤집은 적이 없는데 순서가 거꾸로 나왔어요. // Negative b is less than negative a! We never flipped anything, yet the order came out reversed.
> 오른쪽부터 읽으면 마이너스 a가 더 크다는 말이죠. // Read it from the right: negative a is greater.
> 여기에 양수 c를 곱하는 건 안전하고요. // Multiplying by a positive c is safe.
> 그래서 어떤 음수를 곱해도 부등호는 뒤집혀요. 음수로 나눌 때도 마찬가지니 꼭 조심하세요. // So any negative multiplier flips the sign. Dividing by a negative does too, so watch out.
`;
  W.g2u4 = `
# 두 식을 더해도 되는 까닭
: 2000년 전 중국 사람들은 대나무 막대를 늘어놓고 문자를 하나씩 지웠어요. 그런데 식끼리 더해도 정말 괜찮을까요? // Two thousand years ago, people in China removed unknowns one by one using bamboo rods. But is it really fair to add two equations?
> 첫째 저울이 비기고 있어요. // The first scale is level.
> 둘째 저울도 비기고 있고요. // So is the second.
> 첫째 저울의 양쪽에 똑같은 것을 올리면 여전히 비기죠. // Put the same thing on both sides of the first scale, and it stays level.
? 똑같은 것으로 무엇을 올리면 좋을까요? // What same thing should we add?
> 왼쪽에 x 빼기 y, 오른쪽에 3. 생김새는 달라도 둘째 식 덕분에 무게가 같아요! // x minus y on the left, three on the right. They look different, but the second equation says they weigh the same!
> 그래서 식끼리 더해도 되는 거예요. // That is why we may add the equations.
> 모아 보면 y와 마이너스 y가 만나서. // Gather the terms, and y meets negative y.
> y가 지워졌어요. 문자가 하나뿐이면 풀 수 있죠. // y is gone. With one letter left, we can solve it.
> x는 5. // x is five.
> 첫 식에 넣으면 y는 2고요. // Put it back into the first equation, and y is two.
> 둘째 식에도 넣어 봐요. 5 빼기 2는 3, 맞아요. 두 식 모두에 맞는지 늘 확인하세요. // Check the second as well: five minus two is three. Always test both equations.
# 해가 없거나 끝없이 많은 경우
: 연립방정식에 답이 없거나, 답이 끝없이 많을 때가 있어요. 탐정이 되어 단서 두 개를 견주어 봅시다. // Some systems have no answer, and some have endlessly many. Let us be detectives and compare two clues.
> 첫 번째 사건이에요. 단서가 두 개 있어요. // The first case has two clues.
> 첫 식을 두 배 해 볼까요? // Let us double the first equation.
> 둘째 식과 글자 하나까지 똑같아요! // It matches the second one exactly!
> 단서가 두 개인 줄 알았는데 사실은 하나뿐이었네요. // We thought we had two clues, but there was only one.
> 그래서 x를 마음대로 골라도 y가 따라와요. 답이 끝없이 많아요. // So pick any x, and a y comes along. There are endlessly many answers.
> 두 번째 사건은 오른쪽이 4가 아니라 5예요. // In the second case the right side is five, not four.
> 첫 식을 두 배 하면 왼쪽은 똑같은데. // Double the first equation, and the left sides match.
? 4와 5가 같을 수 있을까요? // But can four equal five?
> 그럴 리 없죠. 두 단서가 서로 싸우고 있어요. // Never. The clues contradict each other.
> 그래서 답이 없어요. // So there is no solution.
> 직선으로 그리면 한눈에 보여요. 기울기가 같고 높이만 다른 평행선이라 만나지 않는 거예요. // Draw them and it is clear. Same slope, different heights: parallel lines that never meet.
`;
  W.g2u5 = `
# 기울기 {y₂ − y₁|x₂ − x₁}
: 계단이 얼마나 가파른지 수로 말할 수 있을까요? 그게 기울기예요. 낮에는 재판하고 밤에는 수학을 하던 페르마도 직선을 식으로 읽었답니다. // Can a number say how steep a staircase is? That is slope. Fermat, a judge by day and a mathematician by night, read lines as equations.
> 이 식에서 a가 정말 한 칸 갈 때 올라가는 높이인지 확인해 봐요. // Let us check that a really is the rise for one step.
> x 대신 x 더하기 1을 넣어요. // Put x plus one in place of x.
> 새 높이에서 옛 높이를 빼니 a만 남죠. x가 무엇이든 늘 a만큼 올라가요. // New height minus old height leaves just a. Wherever x is, we climb by a.
> 이제 직선 위의 두 점을 골라요. 첫째 점은 식에 맞고요. // Now pick two points on the line. The first fits the equation.
> 둘째 점도 식에 맞아요. // So does the second.
> 높이끼리 빼 볼게요. // Subtract the heights.
> 괄호를 풀면. // Remove the brackets.
? b는 어떻게 됐나요? // What happened to b?
> 지워졌어요. 어느 높이에서 시작하든 가파른 정도와는 상관없다는 뜻이죠. // It cancelled. Where you start does not affect how steep it is.
> a로 묶으면, 올라간 높이는 a 곱하기 옆으로 간 거리. // Take out a: the rise is a times the distance across.
> 그래서 기울기는 높이의 변화를 옆 거리의 변화로 나눈 것. 위아래를 바꿔 쓰지 않도록 조심하세요. // So slope is rise over run. Be careful not to turn it upside down.
# 직선의 식 y = ax + b
: 1차함수의 그래프는 사실 정비례 그래프를 들어 올린 것뿐이에요. 들어 올려 볼까요? // The graph of a linear function is just a proportion graph, lifted up. Shall we lift it?
> 원점을 지나는 직선 y는 ax에서 시작해요. // Start with y equals a x, through the origin.
> 높이가 a, 2a, 3a. 고른 계단이죠. // Heights a, two a, three a: an even staircase.
> 이제 모든 점을 위로 b만큼 번쩍 들어요. // Now lift every point up by b.
> 높이마다 b가 하나씩 더해졌어요. // Each height gains one b.
> 그래서 식은 ax 더하기 b. // So the equation is a x plus b.
? x가 0이면 높이는 얼마일까요? // When x is zero, how high are we?
> b예요. y축과 만나는 높이라서 y절편이라고 불러요. // b. That is where it meets the y axis, so it is the y intercept.
> 모두 똑같이 올렸으니 계단 모양, 기울기 a는 변하지 않아요. // We lifted everything equally, so the stairs, and the slope a, are unchanged.
> y가 0인 곳을 찾으면 x절편. 앞에 마이너스가 붙는 걸 잊지 마세요. // Set y to zero for the x intercept. Do not forget the minus sign.
# 기울기가 같으면 평행
: 기울기가 같으면 왜 평행일까요? 이번엔 명탐정처럼, 만난다고 믿는 척하고 끝까지 따라가 봅시다. // Why are lines with equal slopes parallel? Like a detective, let us pretend that they meet and see where it leads.
> 기울기는 a로 같고 y절편 b와 c는 다른 두 직선이에요. // Two lines share the slope a, but their intercepts b and c differ.
> 둘이 어딘가에서 만난다고 해 봐요. // Suppose they do meet somewhere.
> 만나는 점에서는 높이가 같으니 두 식이 같아야죠. // At that point the heights agree, so the two expressions are equal.
> 양쪽에서 ax를 빼 봐요. // Subtract a x from both sides.
? 뭐가 남았나요? // What is left?
> b와 c가 같다! 다르다고 했는데 말이에요. // b equals c! But we said they were different.
> 말이 안 되니, 만난다는 생각이 틀렸어요. // That makes no sense, so the idea that they meet was wrong.
> 만나지 않는 두 직선, 그게 평행이죠. // Lines that never meet are parallel.
> 두 직선의 높이 차이는 어디서나 c 빼기 b로 똑같아요. 기찻길처럼요. // The gap between them is c minus b everywhere, like railway tracks.
`;
  W.g2u6 = `
# 이등변삼각형의 두 밑각은 같다
: 옛날 학생들이 여기서 많이 막혀서 당나귀의 다리라는 별명이 붙은 정리예요. 이등변삼각형의 두 밑각은 왜 같을까요? 함께 건너 봐요. // So many students got stuck here that it was nicknamed the bridge of donkeys. Why are the base angles of an isosceles triangle equal? Let us cross together.
> 아는 것은 두 변의 길이가 같다는 것뿐이에요. // All we know is that two sides are equal.
> 꼭지각을 반으로 나누는 선을 그어요. 삼각형이 두 조각이 됐죠. // Draw the line that halves the top angle. Now there are two triangles.
> 두 조각을 비교해요. 첫째, 주어진 두 변이 같고. // Compare them. First, the given sides are equal.
> 둘째, 반으로 나눴으니 각이 같고. // Second, we halved the angle, so those match.
> 셋째, 가운데 선은 두 조각이 함께 써요. 공짜 단서예요! // Third, they share the middle line. A free clue!
? 두 변과 끼인각이 같으면? // Two sides and the angle between them match. So?
> SAS 합동이에요. // They are congruent, by side, angle, side.
> 합동이면 짝이 되는 각도 같으니, 두 밑각이 같습니다! // Matching angles are equal, so the base angles are equal!
> 밑변도 똑같이 반으로 나뉘고요. // The base is cut in half, too.
> 가운데의 두 각도 같은데. // The two angles in the middle are also equal.
> 둘을 합치면 180도니까 하나는 90도. 선 하나로 이등분, 수직까지 다 얻었어요. // Together they make one hundred eighty, so each is ninety. One line gave us halves and a right angle as well.
# 외심: ∠BOC = 2∠A
: 깨진 접시 조각에서 원래 중심을 찾는 방법이 외심이에요. 외심의 각이 왜 A의 두 배인지 봅시다. // The circumcentre lets you find the centre of a broken plate. Let us see why its angle is double angle A.
> O는 AB의 수직이등분선 위에 있어서 A와 B까지 거리가 같아요. // O is on the perpendicular bisector of AB, so it is equally far from A and B.
> AC의 수직이등분선 위에도 있으니 C까지도 같고요. // It is on the bisector of AC as well, so C is just as far.
> 그러면 삼각형 OAB는 이등변. 두 밑각을 동그라미라고 해요. // So triangle OAB is isosceles. Call its base angles circles.
> OCA도 이등변이죠. 밑각은 세모라고 할게요. // OCA is isosceles too. Call its base angles triangles.
> 각 A는 동그라미 더하기 세모예요. // Angle A is a circle plus a triangle.
> 이제 AO를 쭉 늘여서 밑변과 만나게 해요. 외각을 만들려고요. // Now extend AO down to the base, to make outside angles.
> 외각은 안쪽 두 각의 합이니 동그라미가 두 개. // An outside angle is the sum of the two far inside angles: two circles.
> 반대쪽은 세모가 두 개. // On the other side, two triangles.
? 둘을 합치면 각 A의 몇 배일까요? // Together, how many times angle A is that?
> 동그라미 두 개와 세모 두 개. // Two circles and two triangles.
> 2로 묶으면 안에 각 A가 있어요. 딱 두 배입니다! // Take out the two, and angle A is inside. Exactly double!
# 내심: ∠BIC = 90° + {1|2}∠A
: 삼각형 땅에 가장 큰 둥근 연못을 파려면 내심을 찾아야 해요. 내심의 각이 왜 90도 더하기 A의 반인지 알아봐요. // To dig the biggest round pond in a triangular field, you need the incentre. Why is its angle ninety degrees plus half of A?
> I에서 B로 그은 선은 각 B를 반으로 나눠요. 반쪽을 동그라미라고 해요. // The line from B to I halves angle B. Call each half a circle.
> C 쪽도 반으로 나뉘어요. 반쪽은 세모. // Angle C is halved too. Each half is a triangle.
> 그러니 B는 동그라미 두 개, C는 세모 두 개. // So B is two circles and C is two triangles.
> 큰 삼각형의 세 각을 더하면 180도죠. // The big triangle's angles add to one hundred eighty.
> 모두 반으로 나누면 오른쪽은 90도가 돼요. // Halve everything, and the right side is ninety.
> A의 반을 넘기면 동그라미 더하기 세모가 나와요. // Move half of A across, and we have a circle plus a triangle.
? 이제 작은 삼각형 IBC를 볼까요? 세 각은 무엇일까요? // Now look at the small triangle IBC. What are its angles?
> 우리가 찾는 각, 동그라미, 세모. 합은 역시 180도예요. // The one we want, a circle and a triangle. They also add to one hundred eighty.
> 그러니 찾는 각은 180도에서 둘을 뺀 것. // So ours is one hundred eighty minus those two.
> 방금 구한 값을 넣어요. // Put in what we just found.
> 괄호를 풀 때 부호 조심! 마이너스가 두 번이라 플러스예요. // Careful with signs! Minus a minus is a plus.
> 180 빼기 90은 90. 거기에 A의 반을 더합니다. 그래서 이 각은 언제나 90도보다 커요. // One hundred eighty minus ninety is ninety, plus half of A. So this angle is always more than ninety.
# 넓이 = {1|2}r(a + b + c)
: 세계 최초의 자동판매기를 책에 적은 헤론도 이 식에서 출발해 유명한 공식을 증명했어요. 삼각형을 세 조각으로 나눠 봅시다. // Heron, who described the first vending machine, began his famous proof with this. Let us cut a triangle into three.
> 내심 I에서 세 꼭짓점으로 선을 그어요. // Join the incentre to the three corners.
> 큰 삼각형이 작은 삼각형 세 개로 나뉘었죠. // The big triangle becomes three small ones.
> I에서 변까지의 거리는 모두 r이에요. 반지름은 변에 수직으로 닿으니까요. // The distance from I to every side is r, because the radius meets each side at a right angle.
? 그럼 작은 삼각형들의 높이는 얼마일까요? // So how tall is each small triangle?
> 모두 r이에요. 첫째는 밑변이 a니까 2분의 1 곱하기 a 곱하기 r. // They are all r. The first has base a, so its area is half of a times r.
> 둘째는 밑변이 b. // The second has base b.
> 셋째는 밑변이 c. // The third has base c.
> 셋을 더하면 전체 넓이예요. // Add them for the whole area.
> 똑같이 든 2분의 1 r을 묶으면 괄호 안이 바로 둘레입니다. // Take out the shared half r, and the brackets hold the perimeter.
> 3, 4, 5 삼각형으로 확인하면 넓이가 6, 맞아요. 넓이를 알면 r도 구할 수 있겠죠? // Test it on the three, four, five triangle: area six, correct. And from the area you can now find r.
# 평행사변형의 대변은 같다
: 그림을 크게 따라 그리는 도구 팬터그래프를 아세요? 평행사변형의 성질로 움직여요. 그 성질이 왜 맞는지 봅시다. // Do you know the pantograph, a tool that copies drawings larger? It runs on the parallelogram. Let us see why its properties hold.
> 평행사변형의 약속은 마주 보는 변이 평행하다는 것뿐이에요. 길이 이야기는 아직 없어요. // All a parallelogram promises is parallel opposite sides. Nothing about lengths yet.
> 대각선을 하나 그어 삼각형 두 개로 만들어요. 삼각형이라면 합동을 쓸 수 있거든요. // Draw a diagonal to get two triangles, because triangles can be congruent.
> AB와 DC가 평행하니 엇각이 같고. // AB is parallel to DC, so alternate angles are equal.
> AD와 BC도 평행하니 또 엇각이 같아요. // AD is parallel to BC, so there is another equal pair.
> 대각선은 둘이 함께 쓰는 변이죠. // And they share the diagonal.
? 한 변과 그 양 끝 각이 같아요. 무슨 합동일까요? // One side and the angles at both its ends. Which rule is that?
> ASA 합동이에요. // Angle, side, angle. They are congruent.
> 그래서 마주 보는 변의 길이가 같아요! // So opposite sides are equal!
> 마주 보는 각도 같고요. // One pair of opposite angles is equal.
> 나머지 각은 두 조각을 합친 것이라 역시 같아요. // The other angles are made of matching parts, so they are equal too.
> 이제 대각선을 둘 다 그으면 가운데에서 또 합동인 삼각형이 나와요. // Draw both diagonals, and another congruent pair appears in the middle.
> 그래서 두 대각선은 서로를 똑같이 반으로 나눕니다. 보조선 하나가 다 해 줬네요. // So the diagonals cut each other in half. One extra line did most of the work.
`;
  W.g2u7 = `
# 넓이의 비 m² : n²
: 키가 걸리버의 12분의 1인 소인국에서 걸리버의 하루 식사는 몇 인분이었을까요? 12인분이 아니라 1728인분! 왜 그런지 봅시다. // In the land of people one twelfth his size, how many meals did Gulliver need? Not twelve, but one thousand seven hundred twenty-eight! Here is why.
> 가장 쉬운 도형, 한 변이 1인 정사각형을 k배로 늘려요. // Take the easiest shape, a square of side one, and enlarge it k times.
> 가로도 k배, 세로도 k배예요. // Its width becomes k, and so does its height.
> 두 방향으로 커졌으니 넓이는 k를 두 번 곱한 k 제곱 배. // It grew in two directions, so the area is multiplied by k twice: k squared.
> 다른 도형은 작은 정사각형으로 잘게 채워요. 조각마다 k 제곱 배가 되죠. // Fill any other shape with tiny squares. Each one grows by k squared.
> 그러니 전체도 k 제곱 배예요. // So the whole does too.
> 길이의 비가 m 대 n이면 넓이의 비는 제곱의 비가 돼요. // If lengths are in the ratio m to n, areas are in the ratio of the squares.
? 그럼 입체의 부피는 어떨까요? // What about the volume of a solid?
> 이번에는 세 방향으로 커져요. 그래서 k를 세 번. // Now it grows in three directions, so multiply by k three times.
> 부피의 비는 세제곱의 비. 12를 세 번 곱하면 1728, 걸리버의 식사량이에요! // Volumes go with the cubes. Twelve cubed is one thousand seven hundred twenty-eight, just what Gulliver ate!
# DE ∥ BC 이면 AD : AB = DE : BC
: 어두운 방의 작은 구멍으로 들어온 빛은 바깥 풍경을 벽에 거꾸로 그려요. 닮은 삼각형이 하는 일이죠. 평행한 선 하나로 시작해요. // Light through a tiny hole paints the outside world upside down on a wall. Similar triangles do that. We begin with one parallel line.
> 삼각형 안에 밑변과 평행한 선 DE가 있어요. // Inside a triangle, the line DE is parallel to the base.
> 평행하니 동위각이 같고. // Parallel lines give equal corresponding angles.
> 꼭대기의 각 A는 두 삼각형이 함께 써요. // Both triangles share the top angle, A.
> 두 각이 같으면 닮음이에요. // Two equal angles make them similar.
> 닮았으니 짝이 되는 변의 비가 모두 같아요. // So all matching sides are in the same ratio.
> 이번에는 잘린 조각끼리 비교하려고, 변을 두 조각의 합으로 써요. // Now to compare the pieces, write each side as the sum of its two parts.
> 비를 분수로 나타내고. // Write the ratios as fractions.
? 분수를 둘로 나누면 양쪽에 똑같은 게 보이지 않나요? // Split the fractions. Do you see something the same on both sides?
> 둘 다 1이 들어 있어요. // Both sides contain a one.
> 1을 빼면 조각끼리의 비도 같다는 게 나옵니다. // Take it away, and the pieces are in the same ratio too.
> D가 변의 한가운데면 비가 1 대 2라서 DE는 밑변의 절반. 중점을 이은 선분의 정리도 공짜로 얻었어요. // If D is the midpoint, the ratio is one to two, and DE is half the base. The midpoint theorem comes free.
# 무게중심은 2 : 1
: 두꺼운 종이로 삼각형을 오려 손가락 하나에 올려 보세요. 균형이 잡히는 점이 무게중심이에요. 왜 꼭 2 대 1로 나뉠까요? // Cut a triangle from card and balance it on one finger. The balance point is the centroid. Why does it always split the line two to one?
> 중선 두 개를 그어 만나는 점을 G라고 해요. // Draw two medians, and call their meeting point G.
> 두 중점을 이으면 밑변과 평행하고 길이는 절반이죠. 바로 앞에서 배웠어요. // The line joining the two midpoints is parallel to the base and half as long. We have just seen that.
> 평행하니 엇각이 같아요. // Parallel, so the alternate angles are equal.
> 그래서 나비 날개처럼 마주 보는 두 삼각형이 닮았어요. // So the two triangles facing each other, like butterfly wings, are similar.
? 닮음비는 얼마일까요? // What is their ratio?
> 밑변이 절반이었으니 1 대 2. // One base is half the other, so one to two.
> 꼭짓점 쪽이 2, 변 쪽이 1이에요. // The part toward the corner is two, the part toward the side is one.
> 다른 중선을 골라도 똑같이 2 대 1로 나눠요. // Choose another median and it also cuts this one two to one.
> 그런데 그렇게 나누는 점은 하나뿐이죠. // But only one point does that.
> 그러니 세 중선은 모두 한 점에서 만날 수밖에 없어요. 꼭짓점 쪽이 더 길다는 것, 기억하세요. // So all three medians must meet at one point. And remember, the longer part is on the corner side.
# 직각삼각형 속의 닮음 AH² = BH × CH
: 어린 아인슈타인이 삼촌의 수수께끼를 풀려고 끙끙댔다는 방법이에요. 직각에서 선 하나만 내리면 됩니다. // They say young Einstein struggled with this puzzle from his uncle. All it needs is one line dropped from the right angle.
> 직각 A에서 빗변으로 수직인 선을 내려요. // From the right angle A, drop a perpendicular to the longest side.
> 큰 삼각형에서 B와 C를 더하면 90도. // In the big triangle, B and C add to ninety degrees.
> 왼쪽 작은 삼각형에서는 B와 각 BAH를 더해 90도예요. // In the small left one, B and angle BAH add to ninety.
> 그러니 각 BAH는 각 C와 같죠. // So angle BAH equals angle C.
> 둘 다 직각도 있으니. // Both small triangles also have a right angle.
> 왼쪽과 오른쪽 작은 삼각형이 닮았어요. // So the left and right triangles are similar.
> 짝이 되는 변끼리 비를 쓰고. // Write the ratio of matching sides.
> 안쪽끼리, 바깥쪽끼리 곱해요. // Multiply the inner pair and the outer pair.
> AH를 제곱한 것은 빗변의 두 조각을 곱한 것과 같아요. // AH squared equals the product of the two pieces of the long side.
? 큰 삼각형과 비교하면 또 무엇이 나올까요? // What if we compare with the big triangle?
> 각 B를 함께 쓰니 역시 닮았어요. // They share angle B, so they are similar as well.
> 그래서 AB 제곱은 BH 곱하기 BC. // That gives AB squared equals BH times BC.
> AC 쪽도 똑같이요. // The AC side works the same way.
> 둘을 더하면 놀라운 일이 벌어져요. BH와 CH를 합치면 BC니까, 피타고라스 정리가 나왔습니다! // Now add them. BH and CH together are BC, and out comes the Pythagorean theorem!
`;
  W.g2u8 = `
# 피타고라스 정리 a² + b² = c²
: 피타고라스 정리의 증명은 300가지가 넘어요. 오늘은 그중 그림 한 장으로 끝나는 것. 같은 정사각형을 두 번 재 봅시다. // There are over three hundred proofs of the Pythagorean theorem. Ours takes one picture. We measure the same square twice.
> 한 변이 a 더하기 b인 큰 정사각형을 그려요. // Draw a big square with side a plus b.
> 변마다 찍은 점을 이으면 귀퉁이에 직각삼각형 네 개가 생겨요. 모두 합동이고 빗변은 c. // Join the marked points. Four matching right triangles appear at the corners, each with long side c.
> 가운데 사각형은 네 변이 모두 c예요. // The shape in the middle has four sides of length c.
? 그런데 정말 정사각형일까요? 찌그러졌을 수도 있잖아요. // But is it truly a square? It might be squashed.
> 직각삼각형의 두 예각을 더하면 90도예요. // The two small angles of a right triangle add to ninety.
> 그래서 가운데 각은 180도에서 90도를 뺀 90도. 정말 정사각형이네요. // So the middle angle is one hundred eighty minus ninety. It is ninety, a real square.
> 첫 번째로 재요. 한 변의 제곱이죠. // First measurement: the side squared.
> 분배법칙으로 풀면. // Expand it with the distributive law.
> a 제곱, 2ab, b 제곱이에요. // a squared, two a b, and b squared.
> 두 번째는 조각으로 재요. 가운데 c 제곱과 삼각형 네 개. // Second measurement, by pieces: c squared in the middle and four triangles.
> 삼각형 네 개를 모으면 2ab예요. // The four triangles make two a b.
> 같은 정사각형이니 두 답은 같아야 하죠. // It is the same square, so the two answers are equal.
> 양쪽에서 2ab를 빼면, a 제곱 더하기 b 제곱은 c 제곱. 완성입니다! // Take away two a b from both sides. a squared plus b squared equals c squared!
# 직각·예각·둔각 판별
: 목수들은 3미터, 4미터를 재고 대각선이 5미터인지 봐요. 5미터보다 짧거나 길면 어떤 각일까요? // Carpenters mark three metres and four metres, then check that the diagonal is five. What if it is shorter, or longer?
> 길이가 a와 b인 막대 두 개를 직각으로 세워요. 끝과 끝 사이를 d라고 하고요. // Stand two sticks, a and b, at a right angle. Call the distance between their ends d.
> 그러면 피타고라스 정리로 d 제곱은 a 제곱 더하기 b 제곱. 이게 기준이에요. // By Pythagoras, d squared is a squared plus b squared. That is our standard.
> 가위를 오므리듯 각을 줄이면 끝과 끝이 가까워져요. // Close the angle a little, like scissors, and the ends come closer.
> 그러니 c 제곱이 더 작으면 예각. // So if c squared is smaller, the angle is acute.
> 벌리면 끝과 끝이 멀어지죠. // Open it, and the ends move apart.
> c 제곱이 더 크면 둔각이에요. // So if c squared is bigger, it is obtuse.
? 거꾸로, 딱 같으면 정말 직각일까요? // And if they are exactly equal, must it be a right angle?
> 예각이라면 작아야 하고 둔각이라면 커야 해요. // An acute angle would make it smaller, and an obtuse one bigger.
> 둘 다 아니니 남은 건 직각뿐이죠. // Neither happened, so only a right angle is left.
> 가장 큰 각은 가장 긴 변과 마주 봐요. 그래서 가장 긴 변을 c로 놓고 비교하면 됩니다. // The biggest angle faces the longest side. So always let c be the longest side.
# 빗변에 내린 수선 ab = ch
: 나일강이 밭의 경계를 지우면 관리들이 땅을 다시 쟀대요. 같은 땅을 두 번 재면 식 하나가 생깁니다. // When the Nile washed away the borders, officials measured the fields again. Measure the same land in two ways, and you get an equation.
> 종이로 만든 직각삼각형을 두 가지로 놓아 봐요. 돌려도 넓이는 그대로예요. // Lay a paper right triangle down in two ways. Turning it does not change its area.
> 먼저 a를 바닥에 두면 b가 똑바로 서요. // First put side a on the floor. Then b stands straight up.
> 넓이는 2분의 1 곱하기 a 곱하기 b. // The area is half of a times b.
> 이번엔 빗변 c를 바닥에 놓아요. 높이는 수선 h가 되죠. // Now lay the long side c down. The height is the perpendicular h.
> 넓이는 2분의 1 곱하기 c 곱하기 h. // The area is half of c times h.
? 두 넓이는 어떤 사이일까요? // How do the two areas compare?
> 같은 삼각형이니 당연히 같아요. // It is the same triangle, so they are equal.
> 양쪽에 2를 곱하면 ab는 ch. // Multiply by two: a b equals c h.
> c로 나누면 높이 h를 구할 수 있고요. // Divide by c to get the height, h.
> 3, 4, 5 삼각형이라면 12 나누기 5, 2.4예요. 외우지 말고 넓이를 두 번 재면 됩니다. // For three, four, five it is twelve over five, two point four. No memorizing. Just measure the area twice.
`;
  W.g2u9 = `
# 곱의 법칙 m × n
: 점 여섯 개로 글자를 만드는 점자는 모두 64가지예요. 어떻게 하나하나 적지 않고 셀 수 있을까요? // Braille uses six dots and makes sixty-four patterns. How can we count them without listing every one?
> 작은 것부터 해 봐요. 윗옷이 두 벌, 바지가 세 벌 있어요. // Start small: two shirts and three pairs of pants.
> 윗옷 A를 입으면 바지를 세 가지로 고를 수 있죠. // With shirt A, there are three choices of pants.
> 윗옷 B를 입어도 세 가지. // With shirt B, three again.
> 3이 두 번이니 2 곱하기 3, 여섯 가지예요. // Three, twice: two times three is six.
> 이제 m가지가 있고, 그 하나하나마다 n가지가 따라온다고 해요. // Now suppose there are m choices, and each one comes with n more.
> n을 m번 더하게 되죠. // We add n, m times.
> 같은 수를 여러 번 더하면 곱셈. 그래서 m 곱하기 n. // Repeated adding is multiplying, so m times n.
? 신발까지 고르면 어떻게 될까요? // What if we choose shoes as well?
> 나온 결과마다 또 가지가 뻗으니 한 번 더 곱해요. 점자는 점마다 두 가지라 2를 여섯 번 곱해 64입니다. // Every result branches again, so multiply once more. In braille each dot has two choices. Six twos multiplied make sixty-four.
# 대표 2명 뽑기 {n(n − 1)|2}
: 1500년쯤 전 인도의 학자는 열여섯 가지 재료에서 네 가지를 골라 만드는 향수가 1820가지라고 적었어요. 비결은 두 번 센 것을 나누는 거예요. // About fifteen hundred years ago, an Indian scholar wrote that choosing four of sixteen ingredients gives one thousand eight hundred twenty perfumes. The trick is dividing out repeats.
> 네 명 중에서 회장과 부회장을 뽑아요. // Choose a president and a vice president from four people.
> 회장은 네 가지, 남은 세 명 중 부회장은 세 가지. 모두 12가지예요. // Four choices for president, then three left for vice. Twelve in all.
> 다 적어 보면 정말 12가지죠. // List them, and there are twelve.
> 그런데 대표 두 명을 뽑는 거라면 AB와 BA는 같은 팀이에요. // But if we just want two representatives, AB and BA are the same team.
? 그럼 몇 번씩 센 걸까요? // So how many times did we count each team?
> 모든 팀을 두 번씩 셌어요. 반으로 나눠서 여섯. // Twice each. Halve it: six.
> 이 여섯 팀입니다. // Here are the six teams.
> n명이라면 먼저 n 곱하기 n 빼기 1. // With n people, start with n times n minus one.
> 그리고 2로 나눠요. // Then divide by two.
> 세 명을 뽑으면 한 팀을 여섯 번 세게 되니 6으로 나누고요. 먼저 물어보세요. 순서가 중요한가? // For three people, each team is counted six times, so divide by six. Always ask first: does the order matter?
# 일어나지 않을 확률 1 − p
: 주사위를 네 번 던져 6이 적어도 한 번 나올 확률은? 바로 구하면 어려운데, 거꾸로 생각하면 쉬워요. // Roll a die four times. What is the chance of at least one six? It is hard head-on, but easy backwards.
> 모두 n가지이고 그중 A가 일어나는 게 a가지예요. // There are n outcomes, and A happens in a of them.
> 확률은 n분의 a. // Its probability is a over n.
> 일어나거나, 안 일어나거나. 둘 중 하나니까 나머지는 n 빼기 a가지죠. // Either it happens or it does not. The rest is n minus a outcomes.
> 그래서 안 일어날 확률은 이렇게 쓰고요. // So the chance that it does not happen is this.
> 분수를 둘로 나누면. // Split the fraction in two.
? n분의 n은 얼마일까요? // What is n over n?
> 1이에요. // It is one.
> 그러니 일어나지 않을 확률은 1에서 p를 뺀 것. // So the chance of not happening is one minus p.
> 6이 아닐 확률은 6분의 5. 적어도라는 말이 보이면 1에서 빼기를 떠올리세요. // Not rolling a six has chance five sixths. When you see the words at least, think of one minus.
# 합의 법칙 m + n
: 버스를 탈까, 지하철을 탈까? 또는이라는 말이 나오면 더하고, 그리고라는 말이 나오면 곱해요. 더하기 쪽을 봅시다. // Bus or subway? The word or means add, and the word and means multiply. Let us look at adding.
> 버스 세 대와 지하철 네 대 중에서 딱 하나를 타요. // Take just one of three buses or four subways.
> 한 줄로 모두 적어 보면. // Write them all in one row.
> 겹치는 게 없으니 이어서 세면 일곱 가지예요. // Nothing repeats, so keep counting: seven.
> 동시에 일어나지 않는 일이라면 m 더하기 n. // For things that cannot happen together, it is m plus n.
> 그럼 겹칠 때는요? 주사위에서 짝수 또는 3의 배수를 세어 봐요. // And if they overlap? On a die, count the even numbers or multiples of three.
? 2, 4, 6과 3, 6. 두 번 적힌 수가 보이나요? // Two, four, six, and three, six. Which number appears twice?
> 6이 두 번 적혔어요. // The six does.
> 그래서 한 번 빼 줘요. 3 더하기 2 빼기 1, 네 가지. 더하기 전에 겹치는 게 있는지 꼭 확인하세요. // So take one away: three plus two minus one is four. Always check for overlap before you add.
`;
})(typeof window !== 'undefined' ? window : globalThis);
