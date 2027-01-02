/* 중1 유도·기원 음성 설명 대본. 형식은 talk.js 맨 위에. > 한 줄이 story-*.js 의 유도 단계 한 줄과 차례대로 짝 */
(function (G) {
  const W = G.MS.whyTalkText = G.MS.whyTalkText || {};
  W.g1u1 = `
# 약수의 개수 (m + 1)(n + 1)
: 약수가 몇 개인지 하나씩 세어 본 적 있죠? 세지 않고 곱셈 한 번으로 아는 방법이 있어요. 모든 수는 소수로 쪼개진다는 유클리드의 생각에서 출발합니다. // Have you ever counted factors one by one? One multiplication can do it. It starts from Euclid's idea that every number breaks into primes.
> 작은 수 12로 시작해 봐요. 쪼개면 2가 두 개, 3이 한 개예요. // Start small, with twelve. It breaks into two twos and one three.
> 12의 약수를 만들 재료는 2와 3뿐이에요. 5나 7이 끼어들면 12를 나눌 수 없거든요. // The only ingredients for a factor of twelve are twos and threes. A five or a seven would spoil it.
> 2는 안 써도 되고, 하나 써도 되고, 두 개 다 써도 돼요. 고르는 방법이 세 가지죠. // You may use no twos, one two, or both. That is three choices.
> 3은 안 쓰거나 하나 쓰거나, 두 가지예요. // For the three, use it or leave it. Two choices.
> 먼저 3을 안 쓰면 1, 2, 4. 약수 세 개가 나와요. // Leave the three out and you get one, two and four.
> 3을 쓰면 방금 것에 3씩 곱해져서 3, 6, 12. 또 세 개가 나와요. // Use the three and each of those is tripled: three, six, twelve.
> 세 개짜리 줄이 두 줄이니 3 곱하기 2, 여섯 개입니다. 그래서 덧셈이 아니라 곱셈이에요. // Two rows of three make six. That is why we multiply.
> 혹시 같은 수가 두 번 나오지는 않을까요? 걱정 없어요. 소인수분해는 딱 하나뿐이라, 고른 개수가 다르면 다른 수예요. // Could the same number show up twice? No. Prime factorization is unique, so different choices give different numbers.
? 그럼 2가 두 개일 때 왜 방법은 세 가지였을까요? // So why did two twos give three choices?
> 하나도 안 쓰는 방법이 있어서예요. 그래서 a가 m개 있으면 고르는 방법은 m 더하기 1가지입니다. // Because you can also take none. With m copies of a, there are m plus one choices.
> b가 n개 있으면 똑같이 n 더하기 1가지고요. // In the same way, n copies of b give n plus one choices.
> 둘을 곱하면 끝. 지수에 1씩 더해서 곱한다, 이 공식의 까닭을 이제 아시겠죠? // Multiply the two and we are done. Add one to each exponent, then multiply. Now you know why.
# 최대공약수 × 최소공배수 = 두 수의 곱
: 최대공약수와 최소공배수를 곱하면 신기하게도 처음 두 수의 곱이 돼요. 우연이 아니라는 걸 지금 보여 드릴게요. // Multiply the greatest common divisor by the least common multiple, and you get the product of the two numbers. Let me show you it is no accident.
> 숫자로 먼저 해 봐요. 12와 18입니다. // Numbers first: twelve and eighteen.
> 둘에서 최대공약수 6을 꺼내요. 12는 6 곱하기 2, 18은 6 곱하기 3이에요. // Pull out their greatest common divisor, six. That leaves two and three.
> 남은 2와 3은 공통으로 가진 게 없어요. 더 있었다면 6보다 큰 공약수가 있었겠죠. // Two and three share nothing. If they did, six would not have been the greatest.
> 이제 문자로 바꿔요. G는 최대공약수, a와 b는 남은 부분이고 서로소예요. // Now with letters. G is the greatest common divisor, and the leftovers a and b are coprime.
> 공배수는 우선 A의 배수여야 해요. 그러니 G 곱하기 a에 무엇인가를 곱한 모양입니다. // A common multiple must be a multiple of A, so it is G times a times something.
> 그런데 B의 배수이기도 해야 하죠. G 곱하기 b로도 나누어떨어져야 해요. // It must also be a multiple of B, so G times b must divide it.
> 양쪽에 똑같이 있는 G를 지우면, a 곱하기 무엇이 b로 나누어떨어진다는 말만 남아요. // Cancel the G on both sides. Then b must divide a times something.
? a가 b를 도와줄 수 있을까요? // Can a help with that?
> 못 도와줘요. a와 b는 공통인 수가 없으니까요. 그래서 그 무엇이 혼자서 b의 배수가 되어야 해요. // It cannot, because a and b share nothing. The something must be a multiple of b all by itself.
> 가장 작은 걸 고르면 b. 그래서 최소공배수는 G 곱하기 a 곱하기 b입니다. // The smallest choice is b. So the least common multiple is G times a times b.
> 이제 최대공약수와 최소공배수를 곱해 봐요. // Now multiply the two together.
> G를 하나씩 나누어 짝을 지어 줘요. 곱셈은 순서를 바꾸어 묶어도 되니까요. // Share out the two Gs, one for each bracket. Multiplication lets us regroup.
> 괄호 안을 보세요. 처음의 A와 B가 그대로 돌아왔어요! // Look inside the brackets. Our original A and B are back!
> 숫자로 확인하면 6 곱하기 36도 216, 12 곱하기 18도 216. 딱 맞아요. // Check it: six times thirty-six is two hundred sixteen, and so is twelve times eighteen.
# 소수는 끝없이 많다
: 소수를 끝까지 다 적을 수 있을까요? 2300년 전 유클리드는 하나하나 찾아다니는 대신 멋진 함정을 팠어요. // Could we ever list all the primes? Euclid, twenty-three hundred years ago, set a clever trap instead of searching.
> 누가 소수는 2, 3, 5가 전부라고 우긴다고 해 봐요. 일부러 믿는 척해 줍니다. // Suppose someone insists that two, three and five are all the primes. We pretend to believe it.
> 그 소수들을 모두 곱해요. 30이 되죠. // Multiply them all. We get thirty.
> 거기에 1을 더하면 31. 이 1 하나가 바로 함정이에요. // Add one to get thirty-one. That little one is the trap.
> 31을 2로 나눠 봐요. 30까지는 딱 떨어지고 1이 남아요. // Divide by two. Thirty goes in evenly, and one is left over.
> 3으로 나눠도 1이 남고요. // Divide by three, and one is left over again.
> 5로 나눠도 또 1이 남아요. 목록의 어떤 소수로도 나누어지지 않네요. // Divide by five, and still one is left. No prime on the list works.
> 하지만 모든 수는 소수로 쪼개지니까, 31에도 소인수가 꼭 있어야 해요. // But every number breaks into primes, so thirty-one must have a prime factor.
? 그 소수는 어디에 있을까요? // So where is that prime?
> 2도 3도 5도 아니에요. 방금 다 확인했죠. // It is not two, three or five. We just checked.
> 그러니 목록에 없는 소수가 있다는 뜻이에요. 이게 전부라던 말이 틀렸습니다! // So there is a prime missing from the list. The claim was wrong!
> 목록이 아무리 길어도 다 곱하고 1을 더하면 똑같이 돼요. 그래서 소수는 끝이 없습니다. // However long the list, multiply everything and add one, and the same thing happens. Primes never end.
`;
  W.g1u2 = `
# (음수) × (음수) = (양수)
: 음수 곱하기 음수가 왜 양수일까요? 16세기 수학자도 음수를 말도 안 되는 수라고 불렀을 만큼 헷갈리는 이야기예요. 차근차근 가 봅시다. // Why is a negative times a negative positive? It was so puzzling that a famous mathematician once called negatives absurd. Let us go slowly.
> 2000원씩 잃는 일이 세 번 생기면 모두 6000원을 잃어요. 그래서 마이너스 2 곱하기 3은 마이너스 6입니다. // Lose two dollars three times and you have lost six. So negative two times three is negative six.
> 곱하는 수를 3에서 2로 줄이면 마이너스 4. 아까보다 2 커졌어요. // Drop the three to a two and we get negative four. That is two more than before.
> 1로 줄이면 마이너스 2. 또 2 커졌죠. // Drop it to one: negative two. Up by two again.
> 0을 곱하면 0. 역시 2 커졌어요. // Times zero is zero. Up by two once more.
? 그럼 마이너스 1을 곱하면 얼마가 되어야 할까요? // So what should come next, when we multiply by negative one?
> 규칙이 갑자기 바뀔 까닭이 없으니 또 2가 커져서 플러스 2예요. // The pattern has no reason to change, so up by two again: positive two.
> 두 칸 더 가면 마이너스 2 곱하기 마이너스 3은 플러스 6이 됩니다. // Two more steps and negative two times negative three is positive six.
> 그런데 규칙만 보고 믿기에는 조금 찜찜하죠? 다른 길로도 확인해 봐요. // Trusting a pattern feels a little risky, so let us check by another road.
> 3 더하기 마이너스 3은 0이에요. 그러니 거기에 마이너스 2를 곱해도 0입니다. // Three plus negative three is zero, so negative two times that is zero.
> 같은 식을 분배법칙으로 풀어도 답은 당연히 0이어야 해요. // Expand the same thing with the distributive law, and it must still be zero.
> 앞쪽 곱은 마이너스 6이라는 걸 이미 알고 있고요. // We already know the first part is negative six.
> 마이너스 6에 더해서 0이 되는 수는 6 하나뿐이죠. 그래서 음수 곱하기 음수는 양수일 수밖에 없어요. // Only positive six brings negative six back to zero. So a negative times a negative has to be positive.
# 나눗셈은 역수를 곱하기
: 분수로 나눌 때 왜 뒤집어서 곱할까요? 4000년 전 바빌로니아 학생들도 나눗셈이 싫어서 곱셈으로 바꿔 계산했답니다. // Why do we flip and multiply when dividing by a fraction? Four thousand years ago, students in Babylonia also turned division into multiplication.
> 6 나누기 2는 사실 이런 질문이에요. 무엇에 2를 곱하면 6이 될까? 답은 3이죠. // Six divided by two really asks: what times two makes six? Three.
> 6 나누기 3분의 2도 똑같이 물어요. 네모에 3분의 2를 곱하면 6. 네모는 얼마일까요? // Six divided by two thirds asks the same: the box times two thirds is six. What is in the box?
> 네모만 남기고 싶으니 양쪽에 2분의 3을 곱해요. // We want the box alone, so multiply both sides by three halves.
? 왜 하필 2분의 3일까요? // Why three halves?
> 3분의 2와 2분의 3을 곱하면 6분의 6, 바로 1이 되기 때문이에요. // Because two thirds times three halves is six sixths, which is exactly one.
> 네모에 1을 곱하면 네모 그대로. 오른쪽에는 6 곱하기 2분의 3이 남았어요. // The box times one is just the box. On the right we have six times three halves.
> 계산하면 9. 나눗셈이 어느새 뒤집어 곱하기로 바뀌었죠? // That is nine. Division has quietly become flip and multiply.
> 확인해 봐요. 3분의 2짜리 조각을 아홉 개 모으면 정말 6이에요. // Check: nine pieces of two thirds do make six.
> 어떤 분수로 나눠도 걷는 길은 똑같아요. 뒤집는 건 마술이 아니라, 1을 만들려는 꾀입니다. // Any fraction works the same way. Flipping is no magic. It is simply a trick for making one.
# 분배법칙 a(b + c) = ab + ac
: 구구단을 몰랐던 옛날 이집트의 서기도 매일 쓰던 법칙이 있어요. 분배법칙입니다. 종이 한 장이면 까닭이 보여요. // Egyptian scribes never learned times tables, yet they used this law every day. One sheet of paper shows why it is true.
> 세로가 a, 가로가 b 더하기 c인 직사각형을 그려요. 곱셈을 넓이로 바꾸는 거예요. // Draw a rectangle a tall and b plus c wide. We are turning multiplication into area.
> 전체 넓이는 세로 곱하기 가로, a 곱하기 괄호 b 더하기 c죠. // The whole area is height times width: a times the sum of b and c.
> 이제 가로가 b와 c로 나뉘게 세로로 싹둑 잘라요. // Now snip it from top to bottom, so the widths are b and c.
? 잘랐더니 넓이가 달라졌나요? // Did cutting change the area?
> 그대로예요. 왼쪽 조각은 세로가 여전히 a, 가로가 b니까 a 곱하기 b. // Not at all. The left piece is still a tall and b wide, so a times b.
> 오른쪽 조각도 세로는 a예요. 그래서 a 곱하기 c. // The right piece is also a tall, so a times c.
> 자르기 전과 자른 뒤가 같으니 이 식이 나와요. a가 두 조각 모두에 곱해졌죠? // Before and after are equal, which gives this line. Notice that a multiplies both pieces.
> 7 곱하기 12를 암산할 때 7 곱하기 10, 7 곱하기 2로 나눠서 84. 여러분은 이미 분배법칙을 쓰고 있었어요. // For seven times twelve you think seventy plus fourteen, eighty-four. You have been using this law all along.
# 절댓값과 음수 빼기
: 우물에서 동쪽으로 3일 간 사람과 서쪽으로 3일 간 사람. 방향은 반대지만 우물까지의 거리는 똑같아요. 이게 절댓값의 생각이에요. // One traveller walks three days east of a well, another three days west. Opposite directions, same distance. That is absolute value.
> 3은 0에서 세 칸 떨어져 있으니 절댓값이 3이에요. // Three is three steps from zero, so its absolute value is three.
> 마이너스 3도 0에서 세 칸이죠. 방향은 묻지 않으니 절댓값은 똑같이 3입니다. // Negative three is also three steps away. We do not ask which way, so it is three again.
> 이제 음수를 빼 볼까요? 4 빼기 마이너스 6의 답을 네모라고 해요. // Now let us subtract a negative. Call the answer to four minus negative six a box.
> 뺄셈은 덧셈을 거꾸로 묻는 거예요. 네모에 마이너스 6을 더하면 4가 된다는 뜻이죠. // Subtraction is addition asked backwards: the box plus negative six makes four.
? 네모만 남기려면 어떻게 하면 좋을까요? // How can we leave the box alone?
> 양쪽에 6을 더하면 돼요. // Add six to both sides.
> 마이너스 6과 6은 서로 반대라서 만나면 깨끗이 지워져요. // Negative six and six are opposites, so they wipe each other out.
> 그래서 네모는 4 더하기 6, 10이에요. 음수를 뺐더니 더하기가 됐네요! // So the box is four plus six, ten. Subtracting a negative turned into adding!
> 어떤 수로 해도 같은 길이에요. 빚을 없애 주면 그만큼 부자가 되는 것과 같답니다. // It works for any numbers. Taking away a debt makes you richer by that much.
`;
  W.g1u3 = `
# 동류항끼리만 더하는 까닭
: 3x 더하기 2x는 5x인데, 3x 더하기 2는 왜 5x가 아닐까요? 모르는 수를 문자로 쓰면 꼭 만나는 질문이에요. // Three x plus two x is five x. So why is three x plus two not five x? Everyone who uses letters meets this question.
> 3x는 x가 세 개 있다는 뜻이에요. // Three x means three copies of x.
> 2x는 x가 두 개고요. // Two x means two copies.
> 둘을 더하는 건 그냥 나란히 이어 쓰는 거예요. // To add them, just write them side by side.
> 세어 보면 x가 모두 다섯 개. 그래서 5x입니다. // Count them: five copies of x, so five x.
> 분배법칙을 거꾸로 쓴 것과도 같아요. 공통인 x를 묶으면 앞의 수만 더하면 되죠. // It is the distributive law in reverse. Take out the shared x and just add the numbers.
> 그럼 3x 더하기 2는 어떨까요? 풀어 쓰면 x 세 개와 1 두 개예요. // And three x plus two? Written out, it is three copies of x and two ones.
? x와 1을 같은 것으로 셀 수 있을까요? // May we count an x and a one as the same thing?
> 안 돼요. x가 10이라면 진짜 값은 32인데, 5x라고 하면 50이 되어 버려요. // No. If x were ten, the true value is thirty-two, but five x would say fifty.
> 사과 세 개와 배 두 개를 사과 다섯 개라고 할 수 없는 것처럼, 여기서 멈춰야 합니다. // Three apples and two pears are not five apples. So we stop here.
# −(a − b) = −a + b
: 괄호 앞에 마이너스가 있으면 안쪽 부호가 모두 바뀌죠. 외우지 말고 왜 그런지 봐요. // A minus in front of brackets flips every sign inside. Let us see why instead of memorizing it.
> 괄호 앞의 마이너스는 마이너스 1을 곱한다는 말을 줄여 쓴 거예요. // That minus is short for multiplying by negative one.
> 안쪽의 a 빼기 b는 a 더하기 마이너스 b로 고쳐 둬요. 덧셈으로 바꾸면 덜 헷갈려요. // Rewrite a minus b as a plus negative b. Sums are harder to get wrong.
> 이제 분배법칙. 마이너스 1을 두 항 모두에게 나눠 줘요. // Now the distributive law: negative one goes to both terms.
> 첫 번째는 마이너스 a. // The first becomes negative a.
? 두 번째는 어떻게 될까요? // What happens to the second?
> 음수 곱하기 음수는 양수니까 플러스 b예요. 여기서 가장 많이 틀려요. // A negative times a negative is positive, so plus b. This is where most mistakes happen.
> 둘을 모으면 마이너스 a 더하기 b, 완성입니다. // Put them together: negative a plus b.
> 숫자로 확인하면 10 빼기 3은 7이라 왼쪽은 마이너스 7. 오른쪽도 마이너스 10 더하기 3, 마이너스 7. 꼭 맞죠? // Check with numbers: both sides give negative seven. The minus must reach every term.
# 거리 = 속력 × 시간
: 거리, 속력, 시간 공식은 세 개를 다 외울 필요가 없어요. 하나만 알면 나머지는 만들 수 있거든요. // Distance, speed and time look like three formulas. You only need one, and you can build the others.
> 시속 60킬로미터라는 말은 한 시간에 60킬로미터씩 간다는 뜻이에요. // Sixty kilometres per hour means sixty kilometres each hour.
> 두 시간이면 60을 두 번 더해 120, 세 시간이면 180이죠. // Two hours: sixty twice, one hundred twenty. Three hours: one hundred eighty.
> 같은 수를 여러 번 더하는 건 곱셈이니까 60 곱하기 시간입니다. // Adding the same number again and again is multiplying, so sixty times the hours.
> 60 대신 어떤 속력이 와도 똑같아요. 거리는 속력 곱하기 시간. // Any speed can take the place of sixty. Distance is speed times time.
? 그럼 거리와 시간을 알 때 속력은 어떻게 구할까요? // If we know distance and time, how do we find speed?
> 양쪽을 시간으로 나눠 봐요. // Divide both sides by time.
> 오른쪽에서 시간이 약분되어 사라지고 속력만 남아요. // Time cancels on the right, leaving speed.
> 시간을 구하고 싶으면 이번에는 양쪽을 속력으로 나누고요. // To find time, divide both sides by speed instead.
> 그러면 시간은 거리 나누기 속력. 갈릴레이는 시계가 없어 물을 받아 시간을 쟀지만, 우리는 식으로 구하면 돼요. // Then time is distance over speed. Galileo had to measure time with flowing water. We can just use the equation.
`;
  W.g1u4 = `
# 이항하면 부호가 바뀌는 까닭
: 이항하면 부호가 바뀐다고 하죠. 수가 등호를 넘으면서 옷을 갈아입는 걸까요? 사실은 저울 이야기예요. // We say a term changes sign when it crosses the equals sign. Does it change clothes on the way? It is really about a balance.
> 등식은 양쪽 무게가 똑같은 저울이에요. x 빼기 5와 3이 비기고 있어요. // An equation is a balanced scale. Here x minus five balances three.
> 우리는 x만 남기고 싶은데, 마이너스 5가 붙어 있네요. // We want x alone, but a negative five is stuck to it.
? 마이너스 5를 없애려면 무엇을 더하면 될까요? // What can we add to get rid of negative five?
> 5를 더하면 되죠. 대신 저울이 기울지 않게 오른쪽에도 똑같이 5를 더해요. // Five. And to keep the scale level, we add five on the right as well.
> 왼쪽에서는 마이너스 5와 5가 만나 0이 됐어요. // On the left, negative five and five make zero.
> 0은 안 써도 되니 x는 3 더하기 5. // We need not write the zero, so x is three plus five.
> 이제 처음과 끝만 보세요. 꼭 마이너스 5가 건너가서 플러스 5가 된 것처럼 보이죠? 그걸 이항이라고 불러요. // Look only at the first and last lines. It seems negative five crossed over and became plus five. That is the shortcut.
> 더해진 a도 마찬가지예요. 양쪽에서 a를 빼니 건너편에서 마이너스 a로 보여요. // An added a works the same way. We subtract a from both sides, so it appears as minus a.
> 답은 8. 8 빼기 5는 3, 맞네요. 부호가 저절로 바뀌는 게 아니라 양쪽에 같은 일을 한 거예요. // The answer is eight, and eight minus five is three. Signs do not flip by magic. We did the same thing to both sides.
# ax = b 이면 x = b ÷ a
: 3500년 전 이집트의 수학책에도 방정식 문제가 있었어요. 모르는 수를 아하라고 불렀답니다. 우리도 상자의 무게를 찾아봐요. // An Egyptian book from over thirty-five hundred years ago already had equations, and called the unknown aha. Let us find the weight of a box.
> 똑같은 상자 세 개의 무게가 12예요. // Three equal boxes weigh twelve.
> 양쪽을 똑같이 세 몫으로 나눠도 저울은 그대로 비겨요. // Split both sides into three equal shares, and the scale stays level.
> 상자 세 개를 셋으로 나누면 한 개. 그냥 x죠. // Three boxes shared into three is one box, x.
> 그래서 x는 4입니다. // So x is four.
> 이제 어떤 수든 되게 문자로 써요. 단, a는 0이 아니어야 해요. // Now with letters, for any numbers. But a must not be zero.
> 양쪽을 a로 나누면. // Divide both sides by a.
> a 나누기 a는 1이라 x만 남고, x는 a분의 b가 돼요. // a over a is one, so x is left alone and equals b over a.
? 왜 a가 0이면 안 될까요? // Why can a not be zero?
> 0에 무엇을 곱해도 0이에요. b도 0이면 아무 수나 답이고, 아니면 답이 없어요. 답을 하나로 정할 수 없으니 나누면 안 됩니다. // Zero times anything is zero. If b is zero, every number works. If not, none does. So we must not divide.
`;
  W.g1u5 = `
# 정비례 y = ax
: 탈레스는 막대기의 그림자로 피라미드의 높이를 쟀다고 해요. 비결은 정비례였어요. // They say Thales measured a pyramid using the shadow of a stick. His secret was direct proportion.
> 정비례는 x가 두 배면 y도 두 배, 세 배면 세 배가 되는 사이예요. // In direct proportion, double x and y doubles. Triple x and y triples.
> x가 1일 때의 y에 a라는 이름을 붙여요. 한 개의 값이죠. // Name the value of y when x is one. Call it a, the price of one.
> 두 개면 2a, 세 개면 3a. // Two cost two a, and three cost three a.
> 그러니 x개면 a의 x배, y는 ax가 됩니다. // So x of them cost x times a. y equals a x.
> 거꾸로 y를 x로 나누면 언제나 a예요. 어디서 재도 변하지 않죠. // Turn it round: y divided by x is always a, wherever you measure.
> x가 0이면 y도 0. 그래서 그래프가 원점을 지나요. // If x is zero, y is zero. So the graph passes through the origin.
? 그래프는 왜 휘지 않고 곧을까요? // Why is the graph straight and never curved?
> x가 한 칸 늘 때 y가 얼마나 변하는지 빼 봐요. // Let us subtract to see how much y changes when x goes up by one.
> ax끼리 지워지고 a만 남았어요. 출발한 자리 x가 사라졌죠. // The a x terms cancel and only a remains. The starting place has vanished.
> 어디서든 계단 높이가 a로 같으니 휠 수가 없어요. 그래서 곧은 직선입니다. // Every step is the same height, a, so the graph cannot bend. It is a straight line.
# 반비례 y = {a|x}
: 주사기 끝을 막고 눌러 본 적 있나요? 두 배로 누르면 공기가 절반으로 줄어요. 1662년에 보일이 책에 쓴 반비례예요. // Have you ever blocked a syringe and pushed? Press twice as hard and the air shrinks to half. Boyle wrote about it in sixteen sixty-two. It is inverse proportion.
> 반비례는 x가 두 배면 y는 절반, 세 배면 3분의 1이 되는 사이예요. // In inverse proportion, double x and y halves. Triple x and y becomes a third.
> x가 1일 때의 y를 a라고 해요. // Let y be a when x is one.
> x가 2면 a의 절반, 3이면 a를 셋으로 나눈 것. // When x is two, take half of a. When x is three, a third.
> 그러니 y는 a를 x로 나눈 값이에요. // So y is a divided by x.
> 양쪽에 x를 곱하면 x 곱하기 y는 늘 a. 곱이 변하지 않네요. // Multiply by x, and x times y is always a. The product never changes.
> 넓이가 a인 직사각형이라고 생각해 봐요. 길쭉해지면 그만큼 납작해지죠. // Picture a rectangle with area a. Make it wider and it must get flatter.
? x가 아주아주 커지면 y는 0이 될까요? // If x gets huge, does y ever become zero?
> 0에 가까워지지만 0은 아니에요. a를 아무리 잘게 나눠도 조금은 남거든요. // It gets close to zero but never reaches it. However finely you share a, something is left.
> 거꾸로 x가 0에 가까워지면 y는 끝없이 커져요. // And when x gets close to zero, y grows without end.
> x에 0은 넣을 수 없어요. 그래서 이 곡선은 두 축에 다가가기만 하고 만나지 않아요. // We can never put in zero for x. So the curve comes close to both axes but never touches them.
# 좌표평면
: 데카르트가 천장의 파리를 보다가 떠올렸다는 이야기가 있어요. 저 파리의 자리를 어떻게 말하면 정확할까? 좌표평면의 시작입니다. // One story says Descartes watched a fly on the ceiling and wondered how to say exactly where it was. That is the coordinate plane.
> 직선 위에서는 수 하나면 돼요. 3이라고 하면 점 하나가 딱 정해지죠. // On a line, one number is enough. Say three, and you mean one point.
? 평면에서도 3이라고만 하면 될까요? // Is saying three enough on a flat plane?
> 부족해요. 옆으로 3인 점이 위아래로 끝없이 많거든요. // No. Endlessly many points are three across, all the way up and down.
> 그래서 수직선을 하나 더, 세로로 세워요. 두 직선은 0에서 직각으로 만나요. // So we add a second number line, standing upright. They meet at zero, at a right angle.
> 옆으로 x만큼, 위로 y만큼. 이제 수의 짝 하나가 점 하나예요. // Go x across and y up. Now one pair of numbers means one point.
> 거꾸로, 점에서 두 축으로 곧게 내려 보면 x와 y를 읽을 수 있어요. // Backwards too: drop straight lines from the point to both axes and read off x and y.
> 그림을 수로, 수를 그림으로 바꿀 수 있게 된 거예요. 지도 앱의 파란 점도 이렇게 움직입니다. 순서는 꼭 옆이 먼저, 위가 나중이에요. // Pictures become numbers and numbers become pictures. The blue dot in your map app works this way. Just remember: across first, then up.
`;
  W.g1u6 = `
# 맞꼭지각은 같다
: 가위를 벌리면 마주 보는 두 각이 같아 보이죠. 탈레스는 눈으로 보기에 그렇다가 아니라, 왜 그럴 수밖에 없는지를 물었대요. // Open a pair of scissors and the opposite angles look equal. Thales, they say, wanted to know why they must be.
> 한 직선 위에 a와 b가 나란히 놓였어요. 둘을 합치면 평각, 180도죠. // Angles a and b sit side by side on one line. Together they make a straight angle, one hundred eighty degrees.
> 이번에는 다른 직선을 봐요. c와 b도 합치면 180도예요. b가 양쪽에 다 끼어 있네요. // Now look at the other line. Angles c and b also make one hundred eighty. Notice that b is in both.
? a와 c를 b로 나타내면 어떻게 될까요? // What if we write a and c using b?
> a는 180도에서 b를 뺀 것. // Angle a is one hundred eighty minus b.
> c도 180도에서 b를 뺀 것이에요. // Angle c is also one hundred eighty minus b.
> 둘 다 똑같은 값이니 a와 c는 같을 수밖에 없어요. 재 볼 필요도 없죠. // They are the same amount, so a and c must be equal. No measuring needed.
> b와 d도 a를 가운데 두고 똑같이 하면 됩니다. // For b and d, do the same with a in the middle.
# 평행하면 엇각이 같다
: 평행선은 2000년 동안 수학자들을 괴롭힌 주제예요. 우리는 동위각이 같다는 약속에서 출발해 엇각까지 가 봐요. // Parallel lines troubled mathematicians for two thousand years. We start from one agreement about corresponding angles and reach alternate angles.
> 두 직선 l과 m이 나란해요. // The lines l and m are parallel.
> l을 기울이지 않고 쭉 밀면 m에 딱 겹쳐요. 나란하다는 건 방향이 같다는 뜻이니까요. // Slide l without turning it, and it lands on m. Parallel means the same direction.
> 가로지르는 직선을 따라 밀면 만나는 점도 함께 미끄러져요. // If we slide along the crossing line, the crossing point slides too.
> 미는 동안 각은 변하지 않아요. 그래서 동위각 a와 b는 같습니다. 이건 기본 약속으로 받아들여요. // The angle does not change as it slides, so the corresponding angles a and b are equal. We accept this as a basic fact.
> 그런데 c는 a의 맞꼭지각이죠. 그러니 a와 c도 같아요. // Angle c is vertically opposite a, so a equals c.
? a는 b와도 같고 c와도 같아요. 그럼 b와 c는? // So a equals b, and a equals c. What about b and c?
> 둘 다 a와 같으니. // Both are equal to a.
> b와 c도 서로 같죠. 이 둘이 바로 엇각이에요! // So they equal each other. And those two are the alternate angles!
> c와 그 옆각은 평각이에요. c 대신 b를 쓰면, 같은 쪽 안에 있는 두 각의 합은 180도라는 것도 덤으로 나와요. // Angle c and its neighbour make a straight angle. Put b in place of c, and the two inside angles on the same side add to one hundred eighty.
# 각을 360°로 나눈 까닭
: 한 바퀴는 왜 100도가 아니라 360도일까요? 바빌로니아 사람들의 달력과 셈법에서 왔다고 짐작해요. 수로 보면 정말 똑똑한 선택이에요. // Why is a full turn three hundred sixty degrees and not one hundred? It probably comes from Babylonian calendars and counting. And it is a clever choice.
> 사실 몇 조각으로 나누든 상관없어요. 편한 수를 고르면 되죠. // Really, any number of parts would do. We just want a handy one.
> 100이라면 셋으로 나눌 때부터 33.33, 끝이 안 나요. // With one hundred, even splitting into three gives thirty-three point three three, without end.
> 360은 둘, 셋, 넷으로 척척 나누어져요. // Three hundred sixty splits neatly into two, three or four.
? 360의 약수는 몇 개나 될까요? // How many factors does three hundred sixty have?
> 소인수분해하면 2가 세 개, 3이 두 개, 5가 한 개. // Its prime factors are three twos, two threes and a five.
> 지수에 1씩 더해서 곱하면 4 곱하기 3 곱하기 2, 무려 24개예요. 100은 9개뿐이고요. // Add one to each exponent and multiply: four times three times two, twenty-four factors. One hundred has only nine.
> 반 바퀴는 180도, 평각. // Half a turn is one hundred eighty degrees, a straight angle.
> 그 반은 90도, 직각이에요. 자주 쓰는 각이 모두 깔끔한 수가 됩니다. // Half of that is ninety, a right angle. All the common angles come out as neat numbers.
`;
  W.g1u7 = `
# 삼각형의 변: ∣a − b∣ < x < a + b
: 배고픈 당나귀도 건초까지 곧장 간다며 사람들이 이 정리를 놀렸대요. 하지만 왜 그런지 말할 수 있는 건 우리뿐이에요. // People joked that even a hungry donkey knows this one, since it walks straight to the hay. But only we can say why.
> A에서 B로 가는 가장 짧은 길은 곧은 선분이에요. // The shortest way from A to B is the straight segment.
> C를 들러 가면 돌아가는 길이죠. // Going by way of C is a detour.
> 그래서 곧은 길 x는 돌아가는 길 a 더하기 b보다 짧아요. // So the straight way, x, is shorter than the detour, a plus b.
? 이번에는 a를 곧은 길이라고 보면 어떨까요? // What if we treat a as the straight way?
> 똑같이, a는 x 더하기 b보다 짧습니다. // Then in the same way a is less than x plus b.
> b를 넘기면 a 빼기 b가 x보다 작다. x의 아래쪽 한계가 나왔어요. // Move b across: a minus b is less than x. That is a lower limit for x.
> b를 곧은 길로 보아도 같은 말을 할 수 있고요. // We can say the same with b as the straight way.
> a를 넘기면 b 빼기 a가 x보다 작아요. // Move a across: b minus a is less than x.
> 둘 중 하나는 음수라 저절로 맞아요. 양수인 쪽, 곧 두 변의 차만 기억하면 됩니다. // One of those two is never positive, so it holds by itself. Keep the other: the difference of the two sides.
> 정리하면 x는 두 변의 차보다 크고 합보다 작다. 이제 당나귀를 이겼어요! // So x is more than the difference and less than the sum of the other two sides. You have beaten the donkey!
# 합동 조건 SSS, SAS, ASA
: 삼각형이 똑같다는 걸 알려면 여섯 가지를 다 재야 할까요? 세 가지면 충분해요. 탈레스는 이걸로 바다 위의 배까지 거리를 쟀다고 전해져요. // To know two triangles match, must we measure all six parts? Three are enough. They say Thales used this to find the distance to a ship.
> 먼저 세 변을 알 때. 밑변 BC를 그어요. // First, three known sides. Draw the base, BC.
> B에서는 AB만큼, C에서는 AC만큼 컴퍼스를 돌려요. A는 두 원 위에 모두 있어야 하죠. // Swing a compass of length AB from B, and of length AC from C. A must lie on both circles.
> 두 원은 위와 아래에서 만나요. 아래는 위를 뒤집은 것이라 모양이 같아요. // The circles meet above and below. The lower one is just the upper one flipped.
> 그러니 삼각형은 한 가지뿐. 이게 SSS예요. // So only one triangle is possible. That is side, side, side.
> 이번엔 두 변과 그 사이의 각. 각을 그리고 길이만큼 자르면 A와 C의 자리가 딱 정해져요. // Next, two sides and the angle between. Draw the angle and mark off the lengths, and A and C are fixed.
> 두 점을 잇는 선분은 하나뿐이니 삼각형도 하나. SAS입니다. // Only one segment joins them, so only one triangle. Side, angle, side.
> 한 변과 양 끝 각이라면, 밑변의 양 끝에서 각대로 선을 뻗어요. // With one side and the angles at its ends, draw a ray from each end.
> 두 선은 한 점에서만 만나죠. 그래서 ASA도 됩니다. // The rays meet at just one point. So angle, side, angle works too.
? 그럼 세 각만 알면 어떨까요? // And what if we only know three angles?
> 안 돼요. 확대 복사를 해도 각은 그대로라 크기를 정할 수 없어요. 변의 길이가 적어도 하나는 있어야 합니다. // Not enough. Enlarge a triangle and its angles stay the same, so the size is not fixed. You need at least one side.
`;
  W.g1u8 = `
# 삼각형의 세 각의 합 180°
: 열두 살 파스칼이 방바닥에 숯으로 그림을 그리며 혼자 알아냈다는 그 정리예요. 열쇠는 그림에 없던 선 하나입니다. // The story goes that Pascal worked this out at twelve, drawing with charcoal on the floor. The key is one extra line.
> 꼭짓점 A를 지나면서 밑변과 나란한 선을 그어요. 이런 선을 보조선이라고 해요. // Through the top point A, draw a line parallel to the base. We call it a helping line.
> 그러면 A에 각 세 개가 나란히 생겨요. // Now three angles sit side by side at A.
? 왼쪽 각과 똑같은 각이 삼각형 안에 있어요. 어디일까요? // The left angle has a twin inside the triangle. Where is it?
> 각 B예요. 평행선에서 엇각은 같으니까요. // Angle B. They are alternate angles between parallel lines.
> 같은 까닭으로 오른쪽 각은 각 C와 같죠. // For the same reason, the right angle equals angle C.
> 세 각이 직선 위에 빈틈없이 놓였으니 합이 180도. // The three angles fill a straight line, so they add to one hundred eighty degrees.
> 왼쪽과 오른쪽을 B와 C로 바꿔 쓰면 삼각형의 세 각의 합입니다. // Swap in B and C, and we have the three angles of the triangle.
> 각의 크기를 한 번도 쓰지 않았죠? 그래서 세상 모든 삼각형에 통해요. // We never used any actual sizes. So it is true for every triangle there is.
# 내각의 합 180° × (n − 2)
: 컴퓨터 거북이가 정삼각형을 그리려면 몇 도씩 돌아야 할까요? 60도라고 했다가 모두 깜짝 놀랐대요. 내각과 외각 이야기예요. // How far must a computer turtle turn to draw an equilateral triangle? Many children said sixty, and got a surprise. This is about inside and outside angles.
> 사각형에 대각선을 하나 그으면 삼각형 두 개. // One diagonal cuts a quadrilateral into two triangles.
> 오각형은 한 꼭짓점에서 대각선 두 개를 그어 삼각형 세 개. 하나씩 늘어요. // A pentagon takes two diagonals from one corner and gives three. One more each time.
> 꼭짓점이 n개면 자기와 양옆 둘, 이렇게 셋을 뺀 만큼 대각선을 그을 수 있어요. // With n corners, leave out the corner itself and its two neighbours. That makes n minus three diagonals.
> 한 번 그을 때마다 조각이 하나 늘고 처음에 하나 있었으니, 삼각형은 n 빼기 2개예요. // Each cut adds a piece, and we began with one. So there are n minus two triangles.
> 삼각형마다 180도니까 내각의 합은 180도 곱하기 n 빼기 2입니다. // Each holds one hundred eighty degrees, so the inside angles add to that times n minus two.
> 이제 외각. 꼭짓점마다 내각과 외각을 합치면 180도예요. // Now the outside. At each corner, inside plus outside is one hundred eighty.
> 꼭짓점 n개를 다 더하면 180도 곱하기 n. // Over all n corners, that is one hundred eighty times n.
> 여기서 내각의 합을 빼면 외각의 합이 남아요. // Take away the inside angles, and the outside ones are left.
> 괄호를 풀 때 조심! 마이너스 180 곱하기 마이너스 2는 플러스 360이에요. // Careful with the brackets: negative one hundred eighty times negative two is plus three hundred sixty.
? n이 어디로 갔을까요? // Where did n go?
> 사라졌어요! 변이 몇 개든 외각의 합은 언제나 360도. 한 바퀴 돌아 제자리니까요. // It vanished! However many sides, the outside angles add to three hundred sixty. You go once around.
> 정다각형이면 n으로 똑같이 나누면 되죠. 정삼각형은 120도. 거북이는 60도가 아니라 120도를 돌아야 해요. // For a regular shape, share it equally by n. For the triangle that is one hundred twenty, so the turtle turns one hundred twenty, not sixty.
# 대각선의 개수 {n(n − 3)|2}
: 아홉 명이 서로 한 번씩 악수하면 모두 몇 번일까요? 대각선을 세는 것과 똑같은 생각이에요. // If nine people all shake hands once, how many handshakes is that? Counting diagonals is the same idea.
> 육각형에서 꼭짓점 하나를 골라 봐요. // Take a hexagon and pick one corner.
> 자기 자신에게는 못 긋고, 양옆으로 이으면 그건 대각선이 아니라 변이에요. 세 곳이 빠지죠. // You cannot join it to itself, and joining to a neighbour gives a side. So three corners are out.
> 그래서 한 꼭짓점에서 대각선이 세 개. // That leaves three diagonals from one corner.
> 꼭짓점이 여섯 개니 모두 18개라고 세게 돼요. // Six corners, so we count eighteen.
? 그런데 정말 18개일까요? // But are there really eighteen?
> 아니에요. A에서 C로 그은 것과 C에서 A로 그은 건 같은 선이죠. // No. The line from A to C is the same line as from C to A.
> 모두 두 번씩 셌으니 반으로 나눠서 9개입니다. // We counted each one twice, so halve it: nine.
> 6을 n으로 바꾸면 공식이 돼요. n 곱하기 n 빼기 3, 그리고 반으로. // Change six to n for the formula: n times n minus three, then half.
> 삼각형을 넣으면 0. 삼각형에는 대각선이 없으니 맞네요! // Put in three and get zero. A triangle has no diagonals, so it fits!
# 원의 둘레 2πr
: 접시든 자전거 바퀴든, 둘레를 지름으로 나누면 늘 같은 수가 나와요. 아르키메데스도 이 수를 평생 쫓았지요. // Plates or bicycle wheels, the distance around divided by the distance across is always the same number. Archimedes chased it too.
> 실로 여러 물건의 둘레를 재 봐요. // Measure around some round things with a string.
> 둘레를 지름으로 나누면 언제나 3.14쯤. // Divide by the diameter and you always get about three point one four.
? 크기가 다른데 왜 같은 수가 나올까요? // The sizes differ, so why the same number?
> 원은 모두 서로를 확대한 모양이에요. 지름이 두 배면 둘레도 두 배라 나눈 값은 그대로죠. // Every circle is an enlargement of every other. Double the diameter and the circumference doubles, so the ratio stays.
> 이 변하지 않는 값에 파이라는 이름을 붙였어요. // That unchanging number got a name: pi.
> 양쪽에 지름을 곱하면 둘레는 파이 곱하기 지름. // Multiply by the diameter: the circumference is pi times the diameter.
> 지름은 반지름의 두 배니까요. // And the diameter is twice the radius.
> 그래서 둘레는 2 파이 r이 됩니다. 공식이 아니라 파이의 뜻을 그대로 쓴 거예요. // So the circumference is two pi r. It is simply what pi means.
# 원의 넓이 πr²
: 내 원을 밟지 마시오! 아르키메데스가 마지막으로 했다는 말이에요. 그가 사랑한 원의 넓이를 피자로 알아봅시다. // Do not disturb my circles! Those are said to be the last words of Archimedes. Let us find the area he loved, with a pizza.
> 원을 부채꼴 여덟 조각으로 잘라요. // Cut the circle into eight slices.
> 위아래로 번갈아 끼우면 울퉁불퉁한 평행사변형 같아져요. // Fit them together point up, point down. It looks like a bumpy parallelogram.
? 조각을 더 얇게 자르면 모양이 어떻게 변할까요? // What happens if the slices get thinner?
> 16조각, 32조각, 64조각. 울퉁불퉁한 곳이 점점 곧아져요. // Sixteen, thirty-two, sixty-four. The bumps flatten out.
> 끝없이 얇게 자르면 직사각형이 돼요. 조각을 옮기기만 했으니 넓이는 원과 똑같고요. // With endlessly thin slices it becomes a rectangle. We only moved pieces, so the area is the circle's.
> 둥근 테두리는 위와 아래에 반씩 나뉘어 있어요. 합치면 2 파이 r이죠. // The round edge is shared between top and bottom. Together that is two pi r.
> 그러니 가로는 그 절반, 파이 r. // So the width is half of it, pi r.
> 세로는 조각의 곧은 변, 바로 반지름 r이에요. // The height is the straight edge of a slice, the radius r.
> 가로 곱하기 세로는 파이 r 곱하기 r. 파이 r 제곱 완성입니다! // Width times height is pi r times r, and that is pi r squared.
# 부채꼴의 호와 넓이
: 에라토스테네스는 부채꼴 하나로 지구의 둘레를 쟀어요. 부채꼴은 원의 몇 분의 몇인지만 알면 되거든요. // Eratosthenes measured the whole Earth with one sector. All you need is what fraction of the circle it is.
> 원을 1도짜리 조각 360개로 잘라요. // Cut a circle into three hundred sixty slices of one degree.
> 한 조각의 호는 둘레를 360으로 나눈 것. // One slice has an arc of the circumference divided by three hundred sixty.
> 중심각이 x도면 그런 조각이 x개 있는 거예요. 그래서 x배. // An angle of x degrees holds x such slices, so multiply by x.
> 넓이도 똑같아요. 원의 넓이에 360분의 x를 곱해요. // Area works the same way: the circle's area times x over three hundred sixty.
? 중심각을 몰라도 넓이를 구할 수 있을까요? // Could we find the area without knowing the angle?
> 할 수 있어요. 파이 r 제곱을 2분의 1 곱하기 r 곱하기 둘레로 바꿔 쓰는 게 첫걸음이에요. // Yes. First rewrite pi r squared as one half times r times the circumference.
> 넓이 식의 파이 r 제곱 자리에 그대로 넣고요. // Put that into the area formula.
> 뒤의 셋을 괄호로 묶어 봐요. 어디서 본 식이죠? // Group the last parts in brackets. Have you seen that before?
> 바로 호의 길이 l이에요! 그래서 넓이는 2분의 1 곱하기 r 곱하기 l. 삼각형 넓이처럼 생겼네요. // It is the arc length, l! So the area is one half times r times l, much like a triangle.
`;
  W.g1u9 = `
# 뿔의 부피 {1|3}Sh
: 뿔의 부피는 왜 기둥의 3분의 1일까요? 글씨가 지워진 낡은 기도서 속에서 아르키메데스의 이야기가 발견되기도 했어요. 정육면체 하나로 알아봐요. // Why is a pyramid one third of a prism? Writing by Archimedes about this was once found hidden under an old prayer book. One cube will show us.
> 한 모서리가 a인 정육면체가 있어요. 부피는 a의 세제곱. // Take a cube with edge a. Its volume is a cubed.
> 꼭짓점 P를 하나 골라요. P와 닿지 않는 면이 딱 세 개 있어요. // Pick a corner, P. Exactly three faces do not touch it.
> P에서 그 세 면으로 뿔을 하나씩 만들면 정육면체가 빈틈없이 채워져요. // Build a pyramid from P to each of those faces, and they fill the cube exactly.
? 세 뿔은 크기가 서로 다를까요? // Are the three pyramids different sizes?
> 똑같아요. 정육면체를 돌리면 서로 겹치거든요. // No, they are identical. Turn the cube and one lands on the next.
> 똑같은 셋으로 나눴으니 뿔 하나는 정육면체의 3분의 1. // Three equal parts, so each pyramid is one third of the cube.
> 세제곱을 a 제곱 곱하기 a로 보면 밑넓이 곱하기 높이의 3분의 1이에요. // See a cubed as a squared times a: one third of base area times height.
> 다른 모양의 뿔은 얇게 썰어서 비교해요. 밑넓이와 높이가 같으면 어느 높이에서 썰어도 단면의 넓이가 같아요. // For other shapes, slice them thin. With equal base area and height, the slices match in area at every level.
> 단면이 늘 같으면 부피도 같아요. 동전 더미를 비스듬히 밀어도 부피가 그대로인 것처럼요. // Matching slices mean matching volumes, just as a leaning pile of coins keeps its volume.
> 그래서 각뿔도 원뿔도 모두 3분의 1 곱하기 밑넓이 곱하기 높이입니다. // So every pyramid and cone is one third times base area times height.
# 구의 부피 {4|3}πr³
: 아르키메데스가 묘비에 새겨 달라고 한 그림이 구와 원기둥이에요. 그가 가장 자랑스러워한 발견을 따라가 봐요. // Archimedes asked for a sphere and a cylinder on his tombstone. Let us follow the discovery he was proudest of.
> 반구를 놓고, 그 옆에 반지름과 높이가 모두 r인 원기둥을 놓아요. 원기둥에서는 원뿔을 거꾸로 파내요. // Place a half sphere beside a cylinder with radius r and height r. Scoop an upside-down cone out of the cylinder.
> 두 입체를 똑같은 높이 h에서 칼로 잘라요. // Cut both at the same height, h.
> 반구의 단면은 원이에요. 그 반지름을 s라 하면 직각삼각형이 생겨서 s 제곱 더하기 h 제곱은 r 제곱. 중2에서 배우는 피타고라스 정리예요. // The half sphere's slice is a circle of radius s. A right triangle gives s squared plus h squared equals r squared. That is the Pythagorean theorem from Grade 8.
> 그러니 단면의 넓이는 파이 곱하기 r 제곱 빼기 h 제곱. // So its area is pi times r squared minus h squared.
> 파낸 원뿔은 높이와 반지름이 같아서, 높이 h에서 반지름도 h예요. // The cone is as wide as it is high, so at height h its radius is h.
> 원기둥 쪽에는 고리가 남아요. 큰 원에서 작은 원을 빼면 되죠. // On the cylinder side a ring is left: the big circle minus the small one.
? 두 단면의 넓이를 비교해 보세요. 뭐가 보이나요? // Compare the two areas. What do you notice?
> 똑같아요! 어느 높이에서 잘라도 언제나 같아요. // They are the same, at every height!
> 단면이 늘 같으니 반구의 부피는 원기둥에서 원뿔을 뺀 것과 같습니다. // So the half sphere has the volume of the cylinder minus the cone.
> 둘 다 아는 부피죠. 원뿔은 원기둥의 3분의 1. // We know both. The cone is one third of the cylinder.
> 하나에서 3분의 1을 빼면 3분의 2 파이 r 세제곱. // One minus a third leaves two thirds of pi r cubed.
> 반구 두 개를 붙이면 구. 3분의 4 파이 r 세제곱입니다! // Two halves make the sphere: four thirds pi r cubed!
# 구의 겉넓이 4πr²
: 오렌지 껍질을 잘게 뜯으면 오렌지와 같은 크기의 원을 몇 개 채울까요? 거의 딱 네 개예요. 왜 그런지 봅시다. // Tear up an orange peel. How many circles of the orange's size will it fill? Almost exactly four. Here is why.
> 구의 겉면을 아주 작은 조각으로 나눠요. 워낙 작아서 거의 평평해요. // Divide the surface into tiny pieces, so small that they are almost flat.
> 조각마다 중심과 이으면 가느다란 뿔이 돼요. 성게 같죠. // Join each piece to the centre to make a thin spike, like a sea urchin.
> 뿔 하나의 부피는 3분의 1 곱하기 조각 넓이 곱하기 높이 r. // Each spike has volume one third times its piece times the height, r.
> 모두 더하면 3분의 1과 r은 공통이라 밖으로 나오고요. // Add them all. The one third and the r are shared, so they come outside.
> 조각 넓이를 다 더하면 바로 겉넓이 S예요. // The pieces add up to the whole surface, S.
? 구의 부피는 이미 알고 있죠? // We already know the volume of a sphere, don't we?
> 3분의 4 파이 r 세제곱. 그걸 왼쪽에 넣어요. // Four thirds pi r cubed. Put it on the left.
> 양쪽에 3을 곱하고. // Multiply both sides by three.
> 양쪽을 r로 나누면 겉넓이는 4 파이 r 제곱. 오렌지 껍질이 원 네 개를 채운 까닭이에요. // Divide by r, and the surface is four pi r squared. That is why the peel fills four circles.
# 원뿔의 겉넓이 πr² + πrl
: 얇은 와플을 돌돌 말면 아이스크림콘이 되죠. 거꾸로 콘을 펼치면 겉넓이가 보여요. // Roll a thin waffle and you have an ice cream cone. Unroll the cone and you can see its surface.
> 원뿔의 옆면을 모선을 따라 가위로 잘라요. // Cut the side of the cone along its slant.
> 펼치면 부채꼴이에요. 꼭짓점에서 가장자리까지 거리가 어디나 똑같으니까요. // It opens into a sector, because the tip is equally far from every point of the rim.
> 그 거리, 곧 부채꼴의 반지름은 모선 l이에요. // That distance, the sector's radius, is the slant l.
? 그럼 부채꼴의 호는 얼마일까요? // And how long is the arc?
> 말려 있을 때 밑면의 원과 꼭 붙어 있었죠. 그러니 원의 둘레 2 파이 r. // It was joined to the rim of the base, so it is two pi r.
> 부채꼴의 넓이는 반지름과 호를 곱해서 반으로 나눠요. // A sector's area is half of radius times arc.
> 넣어 보면 2분의 1 곱하기 l 곱하기 2 파이 r. // Put them in: one half times l times two pi r.
> 2분의 1과 2가 지워져서 파이 r l이 남아요. // The half and the two cancel, leaving pi r l.
> 밑면은 파이 r 제곱이고요. // The base is pi r squared.
> 둘을 더하면 원뿔의 겉넓이입니다. 높이가 아니라 모선을 쓴다는 것, 꼭 기억하세요. // Add them for the whole surface. Remember to use the slant, not the height.
# 꼭짓점 − 모서리 + 면 = 2
: 축구공도 주사위도 피라미드도, 꼭짓점에서 모서리를 빼고 면을 더하면 모두 2예요. 오일러가 편지에 쓴 놀라운 규칙입니다. // Soccer ball, dice or pyramid: corners minus edges plus faces is always two. Euler shared this surprise in a letter.
> 정육면체로 세어 보면 8 빼기 12 더하기 6, 2예요. // For a cube: eight minus twelve plus six is two.
> 사각뿔은 5 빼기 8 더하기 5, 또 2네요. 우연일까요? // For a square pyramid: five minus eight plus five, two again. Just luck?
> 입체가 고무라고 상상해요. 면을 하나 떼고 구멍을 쭉 벌려 바닥에 납작하게 펴요. 면만 하나 줄었죠. // Imagine the solid is rubber. Remove one face, stretch the hole, and press it flat. Only one face is lost.
> 이제 값이 1이 되는지만 보면 돼요. 떼어 낸 면은 나중에 돌려줄 거예요. // So now we need to show the count is one. We will give the face back later.
> 삼각형이 아닌 면에는 대각선을 그어요. 모서리 하나, 면 하나가 같이 늘어서 값은 그대로예요. // Cut any bigger face with a diagonal. That adds one edge and one face, so the count does not change.
> 바깥쪽 삼각형을 하나씩 떼요. 바깥 변이 하나면 모서리와 면이 하나씩 사라져 역시 그대로. // Peel off outside triangles. With one outer side, an edge and a face go. No change.
> 바깥 변이 둘이면 꼭짓점 하나, 모서리 둘, 면 하나가 사라져요. // With two outer sides, one corner, two edges and a face go.
? 이때 값은 변했을까요? // Did the count change?
> 이번에도 그대로예요. 그래서 마지막 삼각형 하나까지 가면 3 빼기 3 더하기 1, 답은 1. 처음에도 1이었다는 뜻이죠. // Still no change. So we come down to a single triangle: three minus three plus one is one. It must have been one from the start.
> 떼어 낸 면을 돌려주면 2. 어떤 모양이든 2일 수밖에 없어요. // Give back the face, and it is two. It had to be two all along.
# 기둥의 부피 Sh 와 겉넓이
: 아르키메데스는 왕관의 부피를 재려고 물에 담갔다고 해요. 다행히 기둥은 물이 필요 없어요. 층층이 쌓으면 되거든요. // Archimedes is said to have put a crown in water to find its volume. A prism needs no water. We just stack layers.
> 한 모서리가 1인 작은 블록의 부피를 1로 정해요. // Let a small block with edge one have volume one.
> 밑면에 한 층 깔면 밑넓이 S만큼 들어가요. // One layer on the base holds as many as the base area, S.
> 그래서 한 층의 부피는 S. // So one layer has volume S.
> 기둥은 위로 가도 모양이 똑같아요. 높이가 h면 그런 층이 h개죠. // A prism keeps the same shape all the way up, so height h means h equal layers.
> 그래서 부피는 밑넓이 곱하기 높이예요. // So volume is base area times height.
> 원기둥이면 밑넓이 자리에 파이 r 제곱만 넣으면 됩니다. // For a cylinder, put in pi r squared for the base.
? 이번엔 겉넓이예요. 둥근 옆면의 넓이는 어떻게 잴까요? // Now the surface. How do we measure the curved side?
> 음료수 캔의 상표를 떼듯 세로로 잘라 펼치면 직사각형이 돼요. // Cut it and unroll it like the label on a can. It is a rectangle.
> 가로는 밑면과 붙어 있던 둘레 2 파이 r, 세로는 높이 h. // Its width is the circumference, two pi r, and its height is h.
> 그러니 옆넓이는 2 파이 r h. // So the side is two pi r h.
> 여기에 위아래 원 두 개를 더하고요. // Add the two circles, top and bottom.
> 정리하면 이렇게 돼요. 원이 두 개라는 걸 잊지 마세요! // Tidy up, and there it is. Do not forget that there are two circles!
`;
  W.g1u10 = `
# 평균 = 합 ÷ 개수
: 시골 장터에서 800명이 황소의 무게를 맞혔는데, 모두의 답을 평균 냈더니 진짜 무게와 거의 같았대요. 평균이 뭐기에 그럴까요? // At a country fair, eight hundred people guessed the weight of an ox. Their average was almost exactly right. What is an average, really?
> 세 친구가 사탕을 4개, 7개, 10개 가지고 있어요. // Three friends have four, seven and ten candies.
> 모두 한 상자에 모으면 21개. 옮겨 담아도 개수는 그대로죠. // Put them all in one box: twenty-one. Moving them does not change the total.
> 이제 똑같이 나눠 가져요. 평균은 모두 같다면 몇 개일까 하는 질문이에요. // Now share them equally. The mean asks: if everyone had the same, how many would it be?
> 한 사람 몫 m이 세 번이니 3m이 21. // Three equal shares of m make twenty-one.
> 그래서 m은 7입니다. // So m is seven.
> 사람이 n명이면 평균에 n을 곱한 것이 전체의 합이에요. // With n people, the mean times n is the total.
> 양쪽을 n으로 나누면 평균은 합 나누기 개수. // Divide by n: the mean is the sum divided by how many.
? 평균보다 모자란 만큼과 남는 만큼을 비교하면 어떨까요? // What if we compare how far below and how far above the mean people are?
> 마이너스 3, 0, 플러스 3. 더하면 딱 0이에요. 모자란 것과 남는 것이 늘 비깁니다. 황소 무게의 비밀도 여기 있어요. // Negative three, zero, three. They cancel to zero, and they always will. That is the secret of the ox.
# 상대도수의 합은 1
: 수용소에 갇힌 수학자가 동전을 1만 번 던졌대요. 앞면의 상대도수와 뒷면의 상대도수를 더하면 얼마일까요? // A mathematician held in a wartime camp tossed a coin ten thousand times. What do the relative frequencies of heads and tails add up to?
> 계급이 세 개 있고 도수가 a, b, c예요. 5명, 8명, 7명이라고 생각해 봐요. // Three classes have frequencies a, b and c. Think of five, eight and seven students.
> 누구나 딱 한 계급에만 들어가니 모두 더하면 전체 n이에요. // Everyone is in exactly one class, so they add to the total, n.
> 상대도수는 각각을 전체로 나눈 것. // A relative frequency is each one divided by the total.
> 분모가 같으니 분자끼리만 더하면 되죠. // The bottoms match, so just add the tops.
? 분자를 더하면 무엇이 될까요? // And what do the tops add up to?
> 바로 전체 n이에요. // The total, n.
> n분의 n이니 1. 언제나 1입니다. // n over n is one, every time.
> 숫자로 해도 20분의 20, 1이죠. 표를 만들고 합이 1이 아니면 어딘가 잘못 센 거예요. 좋은 검산법입니다. // With numbers, twenty over twenty is one. If your table does not add to one, something was miscounted. It is a handy check.
# 히스토그램 넓이의 합
: 나이팅게일은 숫자를 넓이로 그려서 병원을 바꾸고 많은 목숨을 구했어요. 히스토그램도 넓이로 말하는 그림이에요. // Florence Nightingale drew numbers as areas, and it helped save many lives. A histogram also speaks through area.
> 막대의 가로는 계급의 크기 c예요. 모두 같다고 해요. // Each bar is as wide as the class, c. Say they are all equal.
> 세로는 도수고요. // Its height is the frequency.
> 그러니 막대마다 넓이는 c 곱하기 도수. // So each bar has area c times its frequency.
> 막대 넓이를 모두 더해 봐요. // Add up all the bars.
? 모든 항에 똑같이 들어 있는 게 보이나요? // Can you see what every term shares?
> c예요. 분배법칙을 거꾸로 써서 묶어요. // It is c. Take it out with the distributive law in reverse.
> 괄호 안은 도수를 모두 더한 것. 그래서 넓이의 합은 계급의 크기 곱하기 도수의 총합입니다. // The brackets hold all the frequencies. So the total area is class width times total frequency.
> 막대 윗변의 가운데를 이어 다각형을 그리면, 잘려 나간 삼각형과 새로 생긴 삼각형이 합동이에요. // Join the midpoints of the tops. Each triangle cut off is congruent to one that is added.
> 잘린 만큼 채워지니 도수분포다각형의 넓이도 똑같아요. // What we lose we gain back, so the frequency polygon has the same area.
`;
})(typeof window !== 'undefined' ? window : globalThis);
