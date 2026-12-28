/* 고3 핵심 정리 음성 설명 대본 (2) */
(function (G) {
  const W = G.MS.talkText = G.MS.talkText || {};
  W.h3u5 = `
# e와 자연로그
: 은행이 1년에 100퍼센트 이자를 준대요. 만 원을 넣으면 2만 원. 그런데 반년마다 50퍼센트씩 나눠 주면 어떨까요? 이자에 또 이자가 붙어 더 많아져요. // A bank pays 100 percent a year, so your money doubles. What if it pays 50 percent every half year? Interest earns interest, so you get more.
$ (1 + {1|2})^2 = 2.25,    (1 + {1|12})^12 ≈ 2.61 :: 두 번 나누면 2.25배, 매달 나누면 2.61배. // Twice a year gives 2.25 times; monthly gives 2.61.
? 그럼 1초마다, 아니 쉬지 않고 나눠 주면 끝없이 늘어날까요? // So if it is paid every second, or without pause, does it grow without limit?
$ lim (n→∞) (1 + {1|n})^n = e ≈ 2.718 :: 아니에요. 2.718 근처에서 멈춥니다. 쉬지 않고 자랄 때 나오는 이 수가 e예요. // No. It stops near 2.718. That number, from growth without pause, is e.
$ lim (x→0) (1 + x)^(1/x) = e :: x를 n분의 1로 바꿔 쓰면 이 모양이에요. 1 더하기 아주 작은 것을, 그 역수만큼 제곱한다. // Writing x for one over n gives this: one plus something tiny, raised to its reciprocal.
$ lim (x→0) (1 + 2x)^(1/x) = lim ([1 + 2x]^({1|2x}))^2 = e^2 :: 안의 것과 지수가 서로 역수인지 보세요. 2x면 지수도 2x분의 1이 되어야 하니, 2제곱이 밖에 남아 e 제곱입니다. // The inside and the exponent must be reciprocals. With two x, the exponent must be one over two x, leaving a square outside: e squared.
$ ln x = log_e x :: 밑이 e인 로그를 자연로그 ln이라고 해요. e를 몇 제곱했는지 묻는 로그죠. // The log with base e is the natural log. It asks, e to what power?
$ ln e = 1,   ln 1 = 0,   e^(ln x) = x :: 그래서 ln e는 1이고, e와 ln은 서로 되돌립니다. // So the natural log of e is one, and the two undo each other.
$ lim (x→0) {e^x − 1|x} = 1,    lim (x→0) {ln(1 + x)|x} = 1 :: 이 두 극한은 0에서의 기울기가 딱 1이라는 뜻이에요. e가 특별한 까닭입니다. // These two limits say that the slope at zero is exactly one, which is why e is special.
$ lim (x→0) {e^(3x) − 1|x} = 3 :: 안이 3x면 분모도 3x로 맞추고 3을 곱해요. // With three x inside, make the bottom three x and multiply by three.
: e는 쉬지 않고 자랄 때의 수, ln은 e를 되돌리는 로그. // E comes from growth without pause, and the natural log undoes it.
# 기본 미분 공식
: 미분해도 자기 자신이 나오는 함수가 있을까요? 있어요. 지금 가진 만큼의 빠르기로 자라는 함수, e의 x제곱입니다. // Is there a function that is its own derivative? Yes: one that grows at a speed equal to its own size, e to the x.
$ {e^(x+h) − e^x|h} = e^x × {e^h − 1|h}   →   e^x :: 까닭을 볼까요. 묶어 내면 뒤의 극한이 1이니 그대로 남아요. // Here is why: factor it, and the second part goes to one, so e to the x remains.
$ (ln x)′ = {1|x} :: 자연로그를 미분하면 x분의 1. x가 커질수록 완만해지는 모습과 딱 맞죠. // The natural log has derivative one over x, matching the way it flattens.
$ (sin x)′ = cos x :: 사인의 기울기는 코사인이에요. 0에서 가장 가파르게 1로 오르고, 꼭대기에서 0이 되죠. 코사인의 값과 똑같습니다. // Sine's slope is cosine: steepest, one, at the start, and zero at the top. Exactly the values of cosine.
? 그럼 코사인을 미분하면 사인일까요? // Then is the derivative of cosine just sine?
$ (cos x)′ = −sin x :: 빼기가 붙어요. 코사인은 꼭대기에서 출발해 내려가니 기울기가 음수여야 하거든요. // There is a minus. Cosine starts at the top and goes down, so its slope must be negative.
$ (2^x)′ = 2^x ln 2 :: 밑이 e가 아니면 ln 2 같은 수가 하나 따라옵니다. 밑이 e면 ln e가 1이라 깨끗한 거예요. // For other bases, a factor such as the natural log of two tags along. For base e it is one, so it stays clean.
$ (2^x)′ = x2^(x−1) ✗ :: 거듭제곱 공식을 쓰면 안 돼요. 그 공식은 x가 밑에 있을 때만, 여기는 x가 지수에 있습니다. // Do not use the power rule here. That is for x in the base; here x is in the exponent.
$ y = 3e^x − 2 ln x   →   y′ = 3e^x − {2|x} :: 항마다 따로 하고 곱해진 수는 그대로 둬요. // Go term by term and keep the multipliers.
$ (tan x)′ = {1|cos^2 x} :: 탄젠트는 사인 나누기 코사인이라, 다음에 배울 몫의 미분으로 나옵니다. // Tangent is sine over cosine, and its derivative comes from the quotient rule, which is next.
: 각은 꼭 라디안이어야 이 공식이 맞아요. // These work only when angles are in radians.
: e의 x제곱은 그대로, ln은 x분의 1, 사인은 코사인, 코사인은 빼기 사인. // E to the x stays, the log gives one over x, sine gives cosine, and cosine gives negative sine.
# 몫의 미분
: 분수를 미분할 때 위와 아래를 따로 미분해서 나누면 될까요? 간단한 예로 확인해 봅시다. // To differentiate a quotient, can we do top and bottom separately? Test it.
$ {x^3|x} = x^2   →   2x,     {3x^2|1} = 3x^2 ✗ :: x 세제곱 나누기 x는 x 제곱이니 답은 2x. 그런데 따로 하면 3x 제곱. 틀렸죠. // X cubed over x is x squared, so two x. Separately we would get three x squared. Wrong.
$ f = {f|g} × g   →   f′ = ({f|g})′ g + {f|g} g′ :: 바른 공식은 곱의 미분에서 나와요. f는 몫 곱하기 g니까 번갈아 미분합니다. // The right formula comes from the product rule, since f is the quotient times g.
$ ({f|g})′ = {f′g − fg′|g^2} :: 몫의 미분만 남기고 정리하면 완성이에요. 위 미분 곱하기 아래, 빼기, 위 곱하기 아래 미분, 전체를 아래의 제곱으로. // Solve for the derivative: top prime times bottom, minus top times bottom prime, over the bottom squared.
$ {x^3|x}:   {3x^2 × x − x^3 × 1|x^2} = {2x^3|x^2} = 2x ✓ :: 아까 예로 확인하면 2x. 맞아요. // Test it on that example: two x. It works.
? 앞뒤 순서를 바꾸면 어떻게 될까요? // What if we swap the order on top?
: 빼기라서 부호가 반대가 돼요. 언제나 위를 미분한 것이 먼저입니다. // It is a subtraction, so the sign flips. The derivative of the top always comes first.
$ y = {x|x + 1}:   y′ = {1 × (x + 1) − x × 1|(x + 1)^2} = {1|(x + 1)^2} :: 분자를 정리하면 x가 지워져 1만 남아요. 분모는 펼치지 말고 제곱인 채로 두는 것이 보기 좋습니다. // On top the x's cancel, leaving one. Leave the bottom as a square; no need to expand.
$ ({1|g})′ = −{g′|g^2} :: 분자가 1이면 f 프라임이 0이라 이렇게 짧아져요. // If the top is one, its derivative is zero and the rule shortens.
$ {x^2 + 1|x} = x + {1|x}   →   1 − {1|x^2} :: 그런데 나눌 수 있으면 먼저 나누는 것이 더 빨라요. 공식을 쓰기 전에 3초만 살펴보세요. // If you can divide first, that is quicker. Look for three seconds before using the formula.
: 위 미분 아래, 빼기, 위 아래 미분, 아래 제곱으로 나누기. // Top prime bottom, minus top bottom prime, over bottom squared.
# 합성함수의 미분
: 톱니바퀴 두 개가 맞물려 있어요. 첫 번째가 한 바퀴 돌 때 두 번째가 세 바퀴, 두 번째가 한 바퀴 돌 때 세 번째가 다섯 바퀴. 그럼 세 번째는 열다섯 바퀴죠. 빠르기가 곱해집니다. // Gears: one turn of the first turns the second three times, and each of those turns the third five times. So fifteen. Rates multiply.
$ {dy|dx} = {dy|du} × {du|dx} :: 합성함수의 미분이 바로 이거예요. 바깥의 변화율 곱하기 안쪽의 변화율. // That is the chain rule: the outer rate times the inner rate.
$ y = (2x + 1)^5:   u = 2x + 1,   y = u^5 :: 안쪽을 u라고 이름 붙여 봅시다. // Name the inside u.
$ y′ = 5(2x + 1)^4 × 2 = 10(2x + 1)^4 :: 겉을 미분하면 5 u의 네제곱, 속은 그대로 두고, 속의 미분 2를 곱해요. // The outside gives five u to the fourth, with the inside untouched. Then multiply by two, the derivative of the inside.
? 마지막의 2를 빠뜨리면 왜 틀릴까요? // Why is it wrong to forget that two?
$ (2x)^2 = 4x^2   →   8x,     2(2x) = 4x ✗ :: 2x의 제곱으로 보면 분명해요. 펼치면 답이 8x인데, 빠뜨리면 4x가 됩니다. // Look at two x, squared. Expanded, the answer is eight x; without the inner two you get four x.
$ (e^(3x))′ = 3e^(3x),    (sin 2x)′ = 2 cos 2x :: 지수나 사인 안에 있어도 똑같아요. 속의 3과 2가 밖으로 나옵니다. // Inside an exponential or a sine it is the same: the three and the two come out.
$ (e^(x^2))′ = e^(x^2) × 2x :: 속이 x 제곱이면 2x를 곱하고요. // If the inside is x squared, multiply by two x.
$ (ln(x^2 + 1))′ = {2x|x^2 + 1} :: 로그는 특히 편해요. 속의 미분 나누기 속. // Logs are neat: the derivative of the inside over the inside.
$ sin^2 3x:   2 sin 3x × cos 3x × 3 = 6 sin 3x cos 3x :: 세 겹이면 양파 껍질처럼 바깥부터 하나씩. 제곱, 사인, 3x 순서로 벗깁니다. // With three layers, peel like an onion: the square, then sine, then three x.
: 겉을 미분하고 속은 그대로, 그리고 속의 미분을 곱한다. // Differentiate the outside, keep the inside, multiply by the inside's derivative.
# 여러 가지 미분법
: 원의 방정식처럼 y만 따로 떼어 쓰기 어려운 식도 있고, 시간에 따라 x와 y가 함께 움직이는 식도 있어요. 모양에 맞는 방법을 하나씩 봅시다. // Some equations, like a circle's, do not isolate y. Others move x and y together in time. Let's match a method to each.
$ x = t + 1,   y = t^2 :: 먼저 매개변수예요. t는 시간이라고 생각하세요. // First, parameters. Think of t as time.
$ {dy|dx} = {dy/dt|dx/dt} = {2t|1} = 2t :: 위로 가는 빠르기를 옆으로 가는 빠르기로 나누면 기울기죠. 그래서 각각 미분해서 나눕니다. // Upward speed over sideways speed is the slope. So differentiate each and divide.
$ t = 3   →   6 :: t가 3일 때 기울기는 6. x가 3일 때가 아니니 조심하세요. // At t equal to three, the slope is six. Not at x equal to three.
$ x^2 + y^2 = 25 :: 다음은 음함수. 그대로 양쪽을 x로 미분합니다. // Next, implicit equations. Differentiate both sides by x as they are.
? y 제곱을 미분하면 2y일까요? // Is the derivative of y squared just two y?
$ 2x + 2y y′ = 0   →   y′ = −{x|y} :: y도 x에 따라 변하는 함수라서 y 프라임이 붙어요. 합성함수의 미분이죠. 정리하면 빼기 y분의 x입니다. // Y depends on x, so y prime tags along, by the chain rule. Solve: negative x over y.
$ (3, 4):   −{3|4} :: 3 콤마 4에서는 빼기 4분의 3. 반지름의 기울기 3분의 4와 곱하면 빼기 1, 정말 수직이네요. // At three comma four it is negative three fourths. Times the radius slope, four thirds, that is negative one. Truly perpendicular.
$ (xy)′ = y + xy′ :: x와 y가 곱해져 있으면 곱의 미분을 써요. 자주 빠뜨립니다. // For x times y, use the product rule. This is often missed.
$ (f⁻¹)′(b) = {1|f′(a)},   f(a) = b :: 역함수는 x와 y를 바꾼 것이니 기울기도 뒤집혀요. 단, 원래 함수의 a에서의 기울기를 써야 합니다. // An inverse swaps x and y, so the slope flips too. But use the original's slope at a, not at b.
$ y = x^x:   ln y = x ln x   →   {y′|y} = ln x + 1 :: 밑에도 지수에도 x가 있으면 양쪽에 로그를 씌워서 미분하세요. // If x is in both base and exponent, take logs first.
: 매개변수는 나누고, 음함수는 y 프라임을 붙이고, 역함수는 뒤집는다. // Parameters divide, implicit adds y prime, inverses flip.
# 이계도함수와 변곡점
: 자전거로 굽은 길을 달릴 때 핸들을 왼쪽으로 꺾었다가 오른쪽으로 바꾸는 순간이 있죠. 곡선에도 굽는 방향이 바뀌는 점이 있어요. // Cycling on a winding road, there is a moment when you switch from steering left to steering right. Curves have such points too.
$ f″(x) > 0   ∪ :: 한 번 더 미분한 것이 양수면 기울기가 점점 커진다는 뜻이에요. 그릇처럼 아래로 볼록합니다. // A positive second derivative means the slope keeps increasing: the curve opens up like a bowl.
$ f″(x) < 0   ∩ :: 음수면 기울기가 점점 작아지니 언덕처럼 위로 볼록해요. // Negative means the slope keeps decreasing: like a hill.
$ f(x) = x^3 − 6x^2:   f′ = 3x^2 − 12x,   f″ = 6x − 12 :: 두 번 미분해 봅시다. // Differentiate twice.
$ x < 2: −     x > 2: +     (2, −16) :: 2에서 0이고, 앞은 음수, 뒤는 양수. 굽는 방향이 바뀌니 2 콤마 빼기 16이 변곡점이에요. y의 값은 원래 함수에 넣어서 구합니다. // It is zero at two, negative before and positive after. So two comma negative sixteen is an inflection point. Get y from the original function.
? 이계도함수가 0이면 언제나 변곡점일까요? // Is every zero of the second derivative an inflection point?
$ f(x) = x^4:   f″ = 12x^2 ≥ 0 :: 아니에요. x의 네제곱은 0에서 0이지만 앞뒤가 모두 양수라 계속 그릇 모양이죠. 부호가 바뀌는지 확인해야 합니다. // No. For x to the fourth it is zero at zero but positive on both sides, so it stays a bowl. Check for a sign change.
$ f′(a) = 0,   f″(a) > 0   →   극소 || f′(a) = 0,   f″(a) > 0   →   local min :: 극값을 가릴 때도 편리해요. 평평한데 그릇 모양이면 바닥이니 극소, 언덕이면 극대. // It also helps with extrema: flat in a bowl is a minimum, flat on a hill is a maximum.
$ f″(a) = 0   →   ? :: 0이면 이 방법으로는 알 수 없으니, 첫 번째 도함수의 부호표로 돌아가세요. // If it is zero, this test says nothing, so go back to the sign table.
: 뉴스에서 "물가 오름세가 꺾였다"는 말은 물가가 내렸다는 뜻이 아니라 오르는 빠르기가 줄었다는 것, 바로 이계도함수 이야기예요. // When the news says "price rises are slowing", prices are not falling; the rate is. That is the second derivative talking.
: 부호는 굽은 방향, 부호가 바뀌는 곳이 변곡점. // The sign shows the bend, and a change of sign is an inflection.`;
  W.h3u6 = `
# 기본 적분 공식
: 새로 외울 것이 거의 없어요. 어제 배운 미분표를 거울에 비춰 거꾸로 읽으면 적분표가 됩니다. // There is almost nothing new to learn. Read the derivative table backwards and you have the integral table.
$ (e^x)′ = e^x   →   ∫ e^x dx = e^x + C :: 미분해도 그대로니 적분해도 그대로예요. // It is unchanged by differentiating, so it is unchanged by integrating.
$ ∫ {1|x} dx = ln|x| + C :: x분의 1은 미분해서 나온 적이 있죠. 자연로그예요. 지수를 1 올리는 공식을 쓰면 분모가 0이 되니 여기만 특별합니다. // One over x came from the natural log. The power rule would put zero below, so this one is special.
? 왜 절댓값을 붙일까요? // Why the absolute value?
: 로그는 양수만 넣을 수 있는데 x분의 1은 음수에서도 있으니까요. 음수 쪽에서 ln 빼기 x를 미분해도 똑같이 x분의 1이 나옵니다. // Logs take only positives, yet one over x exists for negatives too. There, the log of negative x also has derivative one over x.
$ ∫ cos x dx = sin x + C,    ∫ sin x dx = −cos x + C :: 사인을 적분하면 빼기 코사인. 미분할 때와 빼기가 붙는 쪽이 반대라 가장 많이 헷갈려요. // The integral of sine is negative cosine. The minus is on the other one from before, so it is easy to mix up.
$ (−cos x)′ = sin x ✓ :: 헷갈리면 답을 미분해 보세요. 빼기 코사인을 미분하면 사인. 맞습니다. 적분은 언제나 검산할 수 있어요. // When in doubt, differentiate your answer: you get sine. Integrals can always be checked.
$ ∫ (e^x + {3|x}) dx = e^x + 3 ln|x| + C :: 항마다 따로, 곱해진 수는 그대로. // Term by term, keeping multipliers.
$ ∫ √(x) dx = ∫ x^(1/2) dx = {2|3}x^(3/2) + C :: 루트는 분수 지수로 바꿔 지수를 1 올리고 나눠요. 2분의 3으로 나누는 것은 3분의 2를 곱하는 것입니다. // Write roots as fractional powers. Dividing by three halves means multiplying by two thirds.
$ ∫ {x^2 + 1|x} dx = ∫ (x + {1|x}) dx = {x^2|2} + ln|x| + C :: 분수면 먼저 나누어 두 항으로 만들어요. 위와 아래를 따로 적분하면 절대 안 됩니다. // With a fraction, divide into terms first. Never integrate top and bottom separately.
: 미분표를 거꾸로 읽고, 미분해서 확인한다. // Read the table backwards and check by differentiating.
# 치환적분
: 합성함수의 미분을 거꾸로 되돌리는 방법이에요. 복잡한 덩어리에 짧은 이름을 붙이면 어려운 적분이 갑자기 쉬워집니다. // This undoes the chain rule. Give a messy chunk a short name, and a hard integral suddenly becomes easy.
$ ∫ 2x(x^2 + 1)^3 dx :: 속에 x 제곱 더하기 1이 있고, 그것을 미분한 2x가 바로 옆에 있네요. 이것이 신호예요. // Inside is x squared plus one, and right beside it is its derivative, two x. That is the signal.
$ t = x^2 + 1,   dt = 2x dx :: 속을 t라고 하면, 2x dx가 통째로 dt가 됩니다. // Call the inside t, and two x d x becomes d t.
$ ∫ t^3 dt = {t^4|4} + C = {(x^2 + 1)^4|4} + C :: 쉬운 적분이 되었죠? 끝나면 t를 원래대로 돌려놓아요. // Now it is easy. At the end, put the original back in place of t.
$ ∫ (3x + 2)^4 dx = {(3x + 2)^5|15} + C :: 속이 일차식이면 속의 기울기로 한 번 더 나누면 돼요. 5로 나누고, 3으로 또 나누어 15입니다. // If the inside is linear, just divide once more by its slope: by five and by three, fifteen.
? 정적분에서 t로 바꾸었다면, 0부터 1까지라는 구간은 그대로 써도 될까요? // In a definite integral, after changing to t, can we keep the limits zero to one?
$ ∫[0, 1] 2x(x^2 + 1)^3 dx = ∫[1, 2] t^3 dt = {16 − 1|4} = {15|4} :: 안 돼요. 그 0과 1은 x의 값이니까요. x가 0이면 t는 1, x가 1이면 t는 2. 구간도 바꾸면 x로 돌아갈 필요가 없습니다. // No. Those were x values. When x is zero, t is one; when x is one, t is two. Change the limits and you need not go back to x.
$ ∫ {2x|x^2 + 1} dx = ln(x^2 + 1) + C :: 분모를 미분한 것이 분자에 있으면 바로 로그예요. 아주 자주 나옵니다. // If the top is the derivative of the bottom, the answer is a log at once. It comes up a lot.
$ ∫ tan x dx = −∫ {−sin x|cos x} dx = −ln|cos x| + C :: 탄젠트도 이 모양이에요. 부호만 맞춰 주면 됩니다. // Tangent fits this pattern too, once you fix the sign.
: 속을 t로, dx를 dt로, 정적분이면 끝까지 바꾼다. // Inside becomes t, d x becomes d t, and definite limits change too.
# 부분적분
: 곱의 미분을 거꾸로 되돌리는 방법이에요. 어려운 적분을 쉬운 적분과 맞바꾸는 거래라고 생각하세요. // This undoes the product rule. Think of it as a trade: swap a hard integral for an easier one.
$ (uv)′ = u′v + uv′   →   ∫ uv′ dx = uv − ∫ u′v dx :: 곱의 미분을 적분하고 하나를 옮기면 공식이 됩니다. // Integrate the product rule and move one piece across.
$ ∫ x cos x dx :: x와 코사인의 곱이에요. 하나는 미분하고 하나는 적분해야 합니다. // A product of x and cosine. One will be differentiated, the other integrated.
? 어느 것을 미분하는 쪽 u로 고를까요? // Which should be u, the one we differentiate?
$ u = x,  v′ = cos x   →   u′ = 1,  v = sin x :: 미분하면 간단해지는 x예요. 1이 되어 사라지니까요. // X, because differentiating turns it into one.
$ = x sin x − ∫ sin x dx = x sin x + cos x + C :: 남은 적분은 아주 쉽죠. 빼기 빼기 코사인이라 더하기가 됩니다. // The leftover integral is easy. Minus a negative cosine gives plus.
$ u = cos x,  v = {x^2|2} ✗ :: 거꾸로 고르면 x 제곱이 나와 더 어려워져요. 어려워졌다면 바꿔 고르세요. // Choose the other way and you get x squared: worse. If it gets harder, switch.
: 순서는 로그, 다항식, 삼각함수, 지수. 앞에 있는 것을 u로 고르면 대개 잘돼요. // A good order for u: logs, polynomials, trigonometric, exponential. Take whichever comes first.
$ ∫ ln x dx = x ln x − ∫ x × {1|x} dx = x ln x − x + C :: 로그 하나만 있을 때는 1이 곱해져 있다고 봐요. 1을 적분하면 x, 그래서 깔끔하게 풀립니다. // For a lone log, imagine a one beside it. The one integrates to x, and it works out neatly.
$ ∫[0, 1] xe^x dx = [xe^x]⟨0, 1⟩ − ∫[0, 1] e^x dx = e − (e − 1) = 1 :: 정적분이면 앞부분에도 구간을 넣어야 해요. 답은 1입니다. // In a definite integral, the first part needs the limits as well. The answer is one.
: 미분하면 쉬워지는 것을 u로. u v 빼기 적분 u 프라임 v. // Let u be what gets simpler: u v minus the integral of u prime v.
# 정적분과 급수
: 넓이를 구하려고 가는 직사각형으로 채웠던 것, 기억하나요? 이번에는 거꾸로, 끝없이 더하는 식을 보고 어떤 넓이인지 알아맞혀요. // Remember filling an area with thin rectangles? Now go backwards: see an endless sum and recognize the area.
: 0부터 1까지를 n등분하면 직사각형 하나의 폭은 n분의 1이에요. // Cut zero to one into n parts, and each rectangle has width one over n.
$ x = {k|n},    dx = {1|n} :: k번째 자리는 n분의 k. 그래서 n분의 k는 x, n분의 1은 dx로 바뀝니다. // The k-th position is k over n. So k over n becomes x, and one over n becomes d x.
$ lim (n→∞) Σ (k=1 → n) {1|n} f({k|n}) = ∫[0, 1] f(x) dx :: 이것이 번역표예요. 폭 곱하기 높이를 모두 더한 것의 극한이 정적분입니다. // This is the dictionary: the limit of the sum of width times height is the integral.
$ lim (n→∞) Σ (k=1 → n) {1|n}({k|n})^2 = ∫[0, 1] x^2 dx = {1|3} :: 예를 들면 이것은 x 제곱을 0부터 1까지. 3분의 1이에요. // For example, this is x squared from zero to one: one third.
? n분의 1이 밖에 없고 n 제곱분의 1이나 n 세제곱분의 1만 있으면 어떻게 할까요? // What if there is no plain one over n, only something like one over n cubed?
$ {k^2|n^3} = {1|n} × ({k|n})^2 :: n분의 1 하나를 먼저 떼어 폭으로 쓰고, 나머지를 k와 짝지어 n분의 k를 만들어요. // Take out one factor of one over n as the width, then pair the rest with k to build k over n.
$ Σ {2|n} f(1 + {2k|n})   →   ∫[1, 3] f(x) dx :: 폭이 n분의 2이고 1에서 시작하면 1부터 3까지예요. 안의 덩어리를 통째로 x로 봅니다. // Width two over n, starting at one: from one to three. Treat the whole inside as x.
$ ∫[0, 1] 2f(1 + 2x) dx = ∫[1, 3] f(x) dx :: n분의 k를 x로 놓으면 0부터 1까지가 되지만, 값은 똑같아요. 어느 쪽이든 폭과 구간의 짝만 맞으면 됩니다. // Using k over n as x gives zero to one instead, with the same value. Either is fine if width and limits match.
: 폭을 고치지 않고 구간만 바꾸는 실수가 가장 많아요. // The most common mistake is to change the limits but not the width.
: n분의 k는 x, n분의 1은 dx. // K over n is x; one over n is d x.
# 넓이와 부피
: 식빵 한 덩이의 부피를 알고 싶으면, 한 장의 넓이에 두께를 곱해 모두 더하면 돼요. 넓이는 높이를 모으고, 부피는 단면의 넓이를 모읍니다. // For the volume of a loaf, multiply each slice's area by its thickness and add. Area gathers heights; volume gathers slices.
$ ∫[0, 1] e^x dx = e − 1 :: 먼저 넓이. e의 x제곱과 x축 사이, 0부터 1까지는 e 빼기 1이에요. 0을 넣은 값이 0이 아니라 1이라는 것을 조심하세요. // First, area: under e to the x from zero to one it is e minus one. Note that at zero the value is one, not zero.
$ ∫[a, b] (위 − 아래) dx || ∫[a, b] (top − bottom) dx :: 두 곡선 사이라면 위에서 아래를 빼고, 바뀌는 곳에서 나눕니다. // Between curves, top minus bottom, splitting where they switch.
$ y = ln x   →   x = e^y,    ∫[0, 1] e^y dy = e − 1 :: y축과의 사이라면 옆으로 눕혀서 생각해요. x를 y로 나타내어 y로 적분합니다. // For area beside the y-axis, tilt your head: write x in terms of y and integrate by y.
$ V = ∫[a, b] S(x) dx :: 이제 부피예요. x에서 자른 단면의 넓이 S를 구해 적분하면 됩니다. // Now volume: find the area S of the slice at x and integrate.
? 단면이 정사각형인 입체의 부피를 구할 때 무엇을 적분할까요? // If the slices are squares, what do we integrate?
$ S(x) = (√(x))^2 = x,    V = ∫[0, 4] x dx = 8 :: 곡선 루트 x를 한 변으로 하는 정사각형이라면 단면은 x. 0부터 4까지 적분해서 8이에요. 길이가 아니라 넓이를 적분해야 합니다. // With root x as the side, the slice has area x. From zero to four, eight. Integrate the area, not the side.
$ S(x) = {√(3)|4}y^2,    S(x) = {π|8}y^2 :: 정삼각형이면 4분의 루트 3, 반원이면 지름이 y니까 8분의 파이를 곱하는 것만 달라요. // For equilateral triangles or half circles with diameter y, only the factor changes.
$ ∫[a, b] √(1 + [f′(x)]^2) dx :: 곡선의 길이도 아주 짧은 빗변을 모두 더한 거예요. 피타고라스 정리가 숨어 있죠. // The length of a curve adds tiny hypotenuses. Pythagoras is hiding there.
: 넓이는 높이를 모으고, 부피는 단면의 넓이를 모은다. // Gather heights for area, and slices for volume.`;
  W.h3u7 = `
# 포물선
: 위성 안테나가 왜 그런 모양일까요? 나란히 들어온 전파가 어디에 부딪히든 모두 한 점으로 모이거든요. 그 점이 초점이고, 그 모양이 포물선입니다. // Why are satellite dishes shaped like that? Signals arriving in parallel all bounce to one point, the focus. The shape is a parabola.
: 포물선은 한 점 초점과 한 직선 준선에서 같은 거리에 있는 점들의 모임이에요. // A parabola is all the points equally far from a point, the focus, and a line, the directrix.
$ PF = PH :: 점 P에서 초점까지의 거리와, 준선까지 똑바로 간 거리가 같다. 이 한 줄이 전부입니다. // The distance to the focus equals the straight distance to the directrix. That is everything.
$ √((x − p)^2 + y^2) = x + p :: 초점을 p 콤마 0, 준선을 x는 빼기 p로 놓고 식으로 써 볼까요. // Put the focus at p comma zero and the directrix at x equals negative p.
$ y^2 = 4px :: 제곱해서 정리하면 x 제곱과 p 제곱이 지워지고 4p x만 남아요. // Square and tidy: x squared and p squared cancel, leaving four p x.
$ y^2 = 8x:   4p = 8   →   p = 2,   F(2, 0),   x = −2 :: 8이 4p니까 p는 2. 초점은 2 콤마 0, 준선은 x는 빼기 2예요. 8을 그대로 쓰면 안 됩니다. // Eight is four p, so p is two. Focus two comma zero, directrix x equals negative two.
? 이 포물선 위에서 x좌표가 5인 점은 초점에서 얼마나 떨어져 있을까요? // A point on it has x equal to five. How far is it from the focus?
$ 5 + 2 = 7 :: 거리 공식을 쓰지 않아도 돼요. 준선까지의 거리와 같으니 5 더하기 2, 7입니다. 정의가 가장 빠른 길이에요. // No distance formula needed. It equals the distance to the directrix: five plus two, seven. The definition is the shortest road.
$ x^2 = 4py:   F(0, p),   y = −p :: x가 제곱되어 있으면 위아래로 열려요. 초점은 y축 위에 있습니다. // If x is squared, it opens up or down, with the focus on the y-axis.
$ AB = x₁ + x₂ + 2p :: 초점을 지나는 직선으로 잘린 길이도 양쪽을 준선까지의 거리로 바꾸면 이렇게 간단해져요. // A chord through the focus is easy too: change both parts into distances to the directrix.
: 초점까지의 거리는 준선까지의 거리로 바꿔 잰다. // Trade the distance to the focus for the distance to the directrix.
# 타원
: 종이에 압정 두 개를 꽂고 실을 느슨하게 묶어요. 연필로 실을 팽팽하게 당기면서 돌리면 길쭉한 원이 그려집니다. 실의 길이가 늘 같으니, 두 압정까지의 거리의 합도 늘 같죠. // Pin a loose string at two points, pull it tight with a pencil, and trace. You get an oval. The string's length is fixed, so the two distances always total the same.
$ PF + PF′ = 2a :: 압정 자리가 초점이고, 합은 긴 축의 길이와 같아요. // The pins are the foci, and the total equals the length of the long axis.
: 왜 긴 축일까요? 연필을 가장 오른쪽 끝에 놓아 보세요. 한쪽 초점을 지나 다른 초점까지 간 거리를 더하면 딱 긴 축의 길이가 됩니다. // Why? Put the pencil at the far right end. The two distances together exactly cover the long axis.
$ {x^2|a^2} + {y^2|b^2} = 1 :: 식은 이렇게 생겼어요. x축에서는 a, y축에서는 b까지 갑니다. // This is the equation. It reaches a on the x-axis and b on the y-axis.
? 초점은 어디에 있을까요? // Where are the foci?
$ a^2 = b^2 + c^2   →   c^2 = a^2 − b^2 :: 연필을 맨 위에 놓으면 두 초점까지 거리가 똑같이 a예요. 높이 b, 가로 c와 직각삼각형이 되니 이 관계가 나옵니다. // Put the pencil at the top: both distances are a. With height b and width c, that makes a right triangle.
$ {x^2|100} + {y^2|36} = 1:   c^2 = 100 − 36 = 64   →   (±8, 0) :: 100 빼기 36은 64, 초점은 플러스 마이너스 8 콤마 0이에요. // A hundred minus thirty-six is sixty-four, so the foci are at plus or minus eight.
$ {x^2|9} + {y^2|25} = 1:   (0, ±4) :: y 쪽이 더 크면 세로로 길쭉해서 초점도 y축 위에 있어요. 언제나 큰 것에서 작은 것을 빼고, 큰 쪽 축에 놓습니다. // If the y part is larger, it is tall, and the foci lie on the y-axis. Always larger minus smaller, on the larger axis.
$ PF + PF′ = 20,   FF′ = 16   →   36 :: 초점 두 개와 점 P로 만든 삼각형의 둘레는 점이 어디에 있든 20 더하기 16, 36이에요. 이런 문제는 식이 아니라 정의로 풉니다. // The triangle made with both foci has perimeter twenty plus sixteen, wherever P is. Use the definition, not algebra.
: 거리의 합이 일정, c 제곱은 큰 것 빼기 작은 것. // Constant sum; c squared is the larger minus the smaller.
# 쌍곡선
: 천둥소리가 두 마을에 2초 차이로 들렸어요. 번개는 어디에 쳤을까요? 두 마을까지의 거리의 차가 일정한 곳, 그 점들을 모으면 쌍곡선이 됩니다. // Two villages hear thunder two seconds apart. Where did it strike? Somewhere with a fixed difference of distances. Those points form a hyperbola.
$ |PF − PF′| = 2a :: 타원은 합, 쌍곡선은 차. 이것만 달라요. // An ellipse uses the sum; a hyperbola uses the difference.
$ {x^2|a^2} − {y^2|b^2} = 1 :: 식도 더하기가 빼기로 바뀌었을 뿐이에요. 두 갈래로 나뉜 곡선입니다. // The equation only changes plus to minus, and the curve has two branches.
$ c^2 = a^2 + b^2 :: 하지만 초점은 더하기예요. 초점이 꼭짓점보다 바깥에 있어야 하니 c가 a보다 큽니다. 타원과 반대라 많이 헷갈려요. // But for the foci, add. They lie beyond the vertices, so c is larger than a. It is the opposite of the ellipse, so take care.
$ {x^2|9} − {y^2|16} = 1:   c^2 = 25   →   (±5, 0) :: 9 더하기 16은 25, 초점은 플러스 마이너스 5 콤마 0. // Nine plus sixteen is twenty-five: foci at plus or minus five.
? 멀리 가면 이 곡선은 어떤 직선에 가까워질까요? // Far away, which lines does the curve approach?
$ {x^2|9} − {y^2|16} ≈ 0   →   y = ±{4|3}x :: x와 y가 아주 크면 오른쪽의 1은 먼지예요. 1을 0으로 바꾸면 점근선이 바로 나옵니다. // When x and y are huge, the one on the right is dust. Replace it by zero and the asymptotes appear.
: 그리는 방법도 쉬워요. 가로 6, 세로 8인 직사각형을 그리고 대각선을 늘이면 그것이 점근선, 그 사이로 곡선을 그립니다. // Drawing is easy: make a six by eight rectangle, extend its diagonals as asymptotes, and sketch the curve between them.
$ {y^2|16} − {x^2|9} = 1:   (0, ±5) :: 어느 축인지는 수의 크기가 아니라 부호로 봐요. y 제곱이 양수면 위아래로 열립니다. // The axis is decided by the sign, not the size. If y squared is positive, it opens up and down.
$ PF = 10,  2a = 6   →   PF′ = 4,  16 :: 한쪽 거리를 알면 차를 이용해 다른 쪽을 구해요. 두 가지가 될 수 있으니 어느 갈래인지 확인하세요. // Knowing one distance gives the other by the difference. There may be two answers, so check the branch.
: 거리의 차가 일정, c 제곱은 더하기, 점근선은 직사각형의 대각선. // Constant difference, add for c squared, and asymptotes along the rectangle's diagonals.
# 접선
: 타원 모양 방의 한 초점에서 속삭이면 멀리 있는 다른 초점에서 또렷이 들려요. 벽에 부딪힌 소리가 접선에서 반사되기 때문이죠. 접선은 이렇게 쓸모가 많습니다. // In an oval room, whisper at one focus and it is heard clearly at the other. Sound reflects off the tangent at the wall. Tangents are useful!
$ x^2 → x₁x,    y^2 → y₁y,    x → {x + x₁|2} :: 접점을 알면 외우기 쉬운 규칙이 있어요. 제곱 하나를 접점의 좌표로 바꾸는 거예요. // If you know the point of contact, there is an easy rule: replace one of the two factors in each square.
$ {x^2|8} + {y^2|2} = 1,  (2, 1):   {2x|8} + {y|2} = 1 :: 타원 위의 점 2 콤마 1에서 해 볼까요. x 제곱은 2x로, y 제곱은 y로. // At two comma one on this ellipse, x squared becomes two x, and y squared becomes y.
$ x + 2y = 4 :: 4를 곱해 정리하면 x 더하기 2y는 4. 접점을 넣으면 2 더하기 2, 맞아요. // Multiply by four: x plus two y equals four. The point gives two plus two. Correct.
? 왜 이렇게 바꾸면 접선이 될까요? // Why does this give the tangent?
$ {2x|8} + {2yy′|2} = 0   →   y′ = −{x|4y} = −{1|2} :: 음함수 미분으로 기울기를 구해 보면 빼기 2분의 1. 방금 구한 직선의 기울기와 똑같죠. 공식은 이 계산을 미리 해 둔 거예요. // Implicit differentiation gives slope negative one half, the same as our line. The rule just does this work in advance.
$ y^2 = 4px   →   y₁y = 2p(x + x₁) :: 포물선은 x가 제곱이 아니니 절반씩 나누어 써요. 4p가 2p가 되고 x 더하기 x 일이 됩니다. // In a parabola x is not squared, so share it: four p becomes two p, with x plus x one.
$ y = mx + {p|m},    y = mx ± √(a^2 m^2 + b^2) :: 기울기를 알려 주면 이 공식이에요. 잊었다면 y는 m x 더하기 k를 넣고 판별식을 0으로 놓으면 됩니다. // If the slope is given, use these. If you forget, substitute a line and set the discriminant to zero.
$ (x₁, y₁)  곡선 밖 ✗ || (x₁, y₁)  off the curve ✗ :: 곡선 밖의 점을 접점처럼 넣으면 안 돼요. 접점을 문자로 놓고, 접선이 그 점을 지난다고 식을 세우세요. // Never use a point off the curve as the contact point. Name the contact with letters and make the tangent pass through your point.
: 접점을 알면 제곱 둘 중 하나를 접점의 좌표로. // Know the contact point, and swap one factor of each square.
# 평행이동
: 이사를 가면 가구들 사이의 거리는 그대로고 집만 통째로 옮겨지죠. 이차곡선도 옮기면 초점, 꼭짓점, 준선이 모두 함께 따라갑니다. // When you move house, the furniture keeps its arrangement. Shift a conic and its foci, vertices and directrix all come along.
$ x → x − m,    y → y − n :: 오른쪽으로 m, 위로 n이면 식에서는 빼 준다. 앞에서 배운 그대로예요. // Right m and up n means subtracting in the equation, as you learned before.
$ {(x − 1)^2|25} + {(y + 2)^2|9} = 1 :: 이 타원은 원래 자리에서 오른쪽 1, 아래 2로 옮겨 온 거예요. 중심은 1 콤마 빼기 2. // This ellipse moved right one and down two. Its centre is one comma negative two.
$ {x^2|25} + {y^2|9} = 1:   c = 4   →   (±4, 0) :: 초점은 두 단계로 구해요. 먼저 원래 자리에서 25 빼기 9는 16, 초점은 플러스 마이너스 4. // Find the foci in two steps. First at home: twenty-five minus nine is sixteen, so plus or minus four.
$ (5, −2),   (−3, −2) :: 그다음 옮겨요. 4와 빼기 4에 1을 더하고, 0에서 2를 빼면 5 콤마 빼기 2, 빼기 3 콤마 빼기 2입니다. // Then move them: add one to each x and subtract two from y.
? 옮기면 긴 축의 길이도 변할까요? // Does the long axis change length?
: 변하지 않아요. 길이와 모양은 그대로고 자리만 바뀝니다. // No. Lengths and shape stay; only the place changes.
$ y^2 − 4y − 8x + 20 = 0 :: 풀어져 있는 식은 먼저 완전제곱식으로 모아야 해요. // An expanded equation must first be gathered into squares.
$ (y − 2)^2 = 8x − 16 = 8(x − 2) :: y끼리 모아 4를 더하면 이렇게 돼요. 오른쪽도 8로 묶어 x 빼기 2로 만듭니다. 16을 그대로 두고 16만큼 옮겼다고 하면 틀려요. // Complete the square in y, then factor the eight on the right. It moved two, not sixteen.
$ (2, 2),   F(4, 2),   x = 0 :: 꼭짓점은 2 콤마 2, 초점은 거기서 오른쪽 2, 준선은 왼쪽 2로 x는 0입니다. // The vertex is two comma two, the focus two to the right, and the directrix two to the left, x equals zero.
: 원래 자리에서 구한 뒤 모두 함께 옮긴다. // Work it out at home, then move everything together.`;
  W.h3u8 = `
# 평면의 결정
: 다리가 네 개인 의자는 흔들리는데 세 개인 의자는 절대 흔들리지 않아요. 왜 그럴까요? 점 세 개는 언제나 한 평면에 놓이기 때문이에요. // A four-legged stool may wobble, but a three-legged one never does. Three points always lie on one plane.
$ A, B, C   →   α :: 한 직선 위에 있지 않은 세 점이면 평면이 딱 하나로 정해집니다. // Three points not on one line fix exactly one plane.
? 세 점이 한 직선 위에 있으면 어떻게 될까요? // What if the three are on one line?
: 책의 등을 생각해 보세요. 등에 점을 아무리 많이 찍어도 책장은 빙글빙글 돌 수 있죠. 평면이 끝없이 많아서 정해지지 않아요. // Think of a book's spine. However many points you mark there, the pages can still swing. Endlessly many planes.
$ l + P :: 그래서 직선 하나에 그 밖의 점 하나를 더하면 정해져요. 책장 하나를 손가락으로 누른 것과 같습니다. // So a line plus one point off it is enough, like holding a page with a finger.
$ l ∩ m,    l ∥ m :: 만나는 두 직선, 평행한 두 직선도 평면을 하나로 정해요. // Two lines that meet, or two parallel lines, also fix one plane.
: 하지만 꼬인 위치의 두 직선은 안 돼요. 한 평면에 함께 놓일 수 없으니까요. 여기서 많이 틀립니다. // But not two skew lines, which can never lie in one plane. A common trap.
$ 4C3 = 4 :: 한 평면 위에 있지 않은 네 점이라면, 세 개씩 고를 때마다 평면이 하나씩. 네 개예요. 사면체의 면이 네 개인 것과 같죠. // Four points not on one plane give a plane for every three: four, like the faces of a tetrahedron.
: 다섯 점인데 그중 네 점이 한 평면에 있다면, 그 네 점에서 고른 것은 모두 같은 평면이니 한 번만 세야 합니다. // If four of five points share a plane, every trio from those four gives the same plane. Count it once.
$ 5C3 − 4C3 + 1 = 10 − 4 + 1 = 7 :: 그래서 10에서 4를 빼고 1을 더해 7개예요. // So ten minus four plus one: seven.
: 한 직선 위에 있지 않은 세 점이 평면 하나를 정한다. // Three points not on one line fix one plane.
# 직선과 평면의 수직
: 깃대를 땅에 똑바로 세웠는지 어떻게 확인할까요? 앞에서 보고 한 번, 옆에서 보고 한 번. 두 방향만 보면 됩니다. // How do you check that a flagpole stands straight? Look from the front, then from the side. Two directions are enough.
$ l ⊥ α :: 직선이 평면과 수직이라는 말은, 평면 위의 모든 직선과 수직이라는 뜻이에요. // A line perpendicular to a plane is perpendicular to every line in it.
: 그런데 모든 직선을 확인할 수는 없죠. 다행히 만나는 두 직선만 확인하면 돼요. // We cannot check them all. Luckily, two lines that meet are enough.
$ l ⊥ a,   l ⊥ b,   a ∩ b   →   l ⊥ α :: 앞뒤로도 옆으로도 기울지 않았다면 어느 쪽으로도 기울 수 없으니까요. // If it leans neither forward nor sideways, it cannot lean at all.
? 평행한 두 직선과 수직이면 충분할까요? // Are two parallel lines enough?
: 부족해요. 평행하면 같은 방향을 두 번 본 셈이죠. 앞에서만 두 번 보면 옆으로 기운 것을 알 수 없습니다. // No. Parallel lines check the same direction twice. Looking from the front twice misses a sideways lean.
$ AE ⊥ AB,   AE ⊥ AD   →   AE ⊥ ABCD :: 상자의 세로 모서리를 볼까요. 바닥에서 만나는 두 모서리와 모두 직각이니 바닥 전체와 수직이에요. // Take an upright edge of a box. It is at right angles to two edges meeting on the floor, so to the whole floor.
$ AE ⊥ AC,   AE ⊥ BD :: 그러면 바닥의 대각선과도 자동으로 수직이 됩니다. 만나지 않는 직선과도요. 이것을 자주 써먹어요. // So it is automatically perpendicular to the floor's diagonals, even ones it does not touch. We use this often.
$ AB = AC,  DB = DC   →   BC ⊥ AMD   →   BC ⊥ AD :: 정사면체처럼 생긴 입체에서 BC의 중점 M을 잡으면 AM도 DM도 BC와 수직. 그러니 BC는 평면 AMD와 수직이고, 그 안의 AD와도 수직이에요. // In a tetrahedron like this, take M, the midpoint of B C. A M and D M are both perpendicular to B C, so B C is perpendicular to the plane A M D, and to A D inside it.
: 두 모서리가 수직임을 보이라는 문제는 이렇게 평면을 하나 거쳐 가면 풀립니다. // To show that two edges are perpendicular, go through a plane like this.
: 만나는 두 직선과 수직이면 평면 전체와 수직. // Perpendicular to two meeting lines means perpendicular to the plane.
# 삼수선의 정리
: 벽에 기댄 사다리를 생각해 봐요. 사다리 꼭대기에서 바닥으로 추를 내리고, 그 자리에서 길가의 선까지 똑바로 걸어가요. 그러면 꼭대기에서 그 선까지 이은 줄도 선과 직각이 됩니다. // Hang a weight from the top of a ladder to the floor, then walk straight to a line on the ground. The string from the top to that spot is also at right angles to the line.
$ PO ⊥ α :: 첫 번째 수선. 점 P에서 바닥으로 똑바로 내려요. // First perpendicular: from P straight down to the floor.
$ OH ⊥ l :: 두 번째 수선. 바닥에서 O로부터 직선 l까지 똑바로 가요. // Second: along the floor from O straight to line l.
$ PH ⊥ l :: 그러면 세 번째, 비스듬한 PH도 l과 수직입니다. // Then the third, the slanted P H, is perpendicular to l as well.
? 왜 그럴까요? // Why?
$ l ⊥ PO,   l ⊥ OH   →   l ⊥ PHO   →   l ⊥ PH :: PO는 바닥 전체와 수직이니 l과도 수직. OH와도 수직이죠. 만나는 두 직선과 수직이니 l은 평면 PHO와 수직, 그 안의 PH와도 수직이에요. // P O is perpendicular to the whole floor, so to l. O H is too. So l is perpendicular to plane P H O, and to P H inside it.
$ PH = √(5^2 + 12^2) = 13 :: PO가 5, OH가 12면 직각은 O에 있으니 PH는 13입니다. // With P O five and O H twelve, the right angle is at O, so P H is thirteen.
: 공간에서 점과 직선 사이의 거리를 구할 때 바로 이렇게 해요. 바닥으로 한 번, 직선으로 한 번. // This is how to find the distance from a point to a line in space: once to the floor, once to the line.
$ 3, 4, h = {12|5}:   PH = √(5^2 + (12/5)^2) :: 바닥에 직각삼각형이 있고 빗변까지의 거리가 필요하면, 넓이를 두 가지로 써서 수선의 길이를 먼저 구합니다. // If the floor holds a right triangle and you need the distance to its hypotenuse, write the area in two ways first.
: 그림에서 직각인 곳 세 군데를 꼭 표시하세요. H에 직각이 있는지 O에 있는지 헷갈리면 빗변을 잘못 잡습니다. // Mark all three right angles in your sketch. Mixing up the ones at H and O gives the wrong hypotenuse.
: 바닥으로 수직, 직선으로 수직, 그러면 비스듬한 선도 수직. // Straight down, straight to the line, and the slanted one is perpendicular too.
# 이면각과 정사영
: 책을 펼치면 두 쪽이 벌어지죠. 그 벌어진 정도를 이면각이라고 해요. 그런데 어디에서 재야 할까요? // Open a book and the two sides spread. That opening is the dihedral angle. But where should you measure it?
$ OA ⊥ l,   OB ⊥ l   →   ∠AOB :: 책등의 한 점에서, 두 쪽 위로 책등과 직각인 선을 하나씩 그어요. 그 두 선 사이의 각입니다. // From one point on the spine, draw a line at right angles to it on each page. The angle between those is the one.
? 책등과 비스듬한 선으로 재면 안 될까요? // Why not use slanted lines?
: 비스듬한 정도에 따라 각이 얼마든지 달라져요. 직각이어야 딱 하나로 정해집니다. // The angle would change with the slant. Only right angles give one fixed answer.
$ S′ = S cos θ :: 이제 그림자. 기울어진 판을 바로 위에서 비추면 그림자의 넓이는 코사인 세타를 곱한 만큼이에요. // Now shadows. Light from straight above gives a tilted plate a shadow of its area times cosine theta.
: 까닭은 이래요. 접힌 선과 나란한 길이는 그대로인데, 거기에 직각인 길이만 코사인 배로 줄어들거든요. // The reason: lengths along the hinge stay the same, while lengths at right angles to it shrink by the cosine.
$ 20 × cos 60° = 20 × {1|2} = 10 :: 넓이 20인 판이 60도 기울면 그림자는 10이에요. // A plate of area twenty tilted at 60 has a shadow of ten.
$ cos θ = {S′|S} :: 거꾸로 두 넓이를 알면 각을 구할 수 있어요. 이면각을 직접 재기 어려울 때 아주 좋은 방법입니다. // Backwards, the two areas give the angle, which is great when it is hard to measure directly.
$ cos θ = {1|3} :: 정사면체의 이면각이 좋은 예예요. 옆면을 바닥에 비추면 바닥의 3분의 1이 되니, 코사인은 3분의 1입니다. // In a regular tetrahedron, a side face's shadow covers a third of the base, so the cosine is one third.
$ π × 3^2 ÷ cos 60° = 18π :: 원기둥을 비스듬히 자르면 단면은 타원, 그림자는 원이죠. 원의 넓이를 코사인으로 나누면 타원의 넓이가 나와요. 그림자가 언제나 더 작다는 것을 떠올리면 곱할지 나눌지 헷갈리지 않습니다. // Cut a cylinder at a slant: the section is an ellipse and its shadow a circle. Divide the circle's area by the cosine. The shadow is always the smaller one, so you know whether to multiply or divide.
: 이면각은 책등에 직각인 두 선의 각, 그림자는 코사인 배. // Measure the angle at right angles to the spine; shadows shrink by the cosine.
# 공간좌표
: 드론의 자리를 말하려면 동서, 남북, 그리고 높이. 수 세 개가 필요해요. 평면 좌표에 높이 z 하나만 더하면 공간좌표입니다. // To say where a drone is you need east, north and height: three numbers. Add z to the plane and you have space.
$ P(2, 3, 4) :: 앞으로 2, 옆으로 3, 위로 4예요. // Two along x, three along y, four up.
$ (2, 3, 0) :: 바닥인 xy평면에 수선을 내리면 높이만 0이 됩니다. // Drop it straight to the floor and only the height becomes zero.
$ (2, 3, −4) :: 바닥을 거울로 하면 높이의 부호만 바뀌어요. xy평면이라는 이름에 없는 z가 바뀐다고 기억하세요. // Reflect in the floor and only the height's sign flips. The letter missing from the plane's name, z, is the one that changes.
? x축에 대해 대칭이면 어떤 부호가 바뀔까요? // And for symmetry about the x-axis?
$ (2, −3, −4) :: x만 그대로고 나머지 둘이 바뀝니다. 축은 이름에 있는 것이 남고, 평면은 이름에 없는 것이 바뀌어요. // X stays and the other two flip. For an axis, the named one stays; for a plane, the unnamed one changes.
$ d = √(2^2 + 3^2 + 6^2) = √(49) = 7 :: 원점에서 2 콤마 3 콤마 6까지의 거리는 7. 바닥에서 피타고라스를 한 번, 높이와 한 번 더 써서 제곱이 세 개가 된 거예요. // From the origin to two, three, six is seven. Pythagoras once on the floor and once with the height gives three squares.
$ ({mx₂ + nx₁|m + n}, …) :: 내분점, 중점, 무게중심도 평면과 똑같은 공식에 z만 하나 더 계산하면 됩니다. // Division points, midpoints and centroids use the same formulas, with z done as well.
$ P(0, 0, z):   AP = BP :: z축 위의 점을 찾으라고 하면 x와 y가 0이라고 놓고 시작하세요. 모르는 것이 하나로 줄어듭니다. // If you need a point on the z-axis, start with x and y zero. Only one unknown is left.
$ A(1, 2, 3),  B(2, 1, −1):   AP + PB :: 평면 위의 점을 거쳐 가는 가장 짧은 길은, 두 점이 같은 쪽이면 하나를 거울에 비춰서 직선으로 이어요. 부호가 다르면 이미 반대쪽이니 그냥 이으면 됩니다. // For the shortest path touching a plane, reflect one point if both are on the same side. If they are on opposite sides already, just join them.
: z 하나를 더할 뿐, 거리도 내분점도 같은 공식. // Just add z; distance and division formulas are the same.
# 구의 방정식
: 평면에서 한 점으로부터 거리가 같은 점들은 원이었죠. 공간에서는 비눗방울, 구가 됩니다. 식도 z만 하나 더 늘어요. // In a plane, points equally far from a centre form a circle. In space they form a bubble, a sphere. The equation just gains a z.
$ (x − a)^2 + (y − b)^2 + (z − c)^2 = r^2 :: 중심까지의 거리가 r이라는 말을 제곱한 거예요. // It says the distance to the centre is r, squared.
$ (x − 1)^2 + (y − 2)^2 + (z + 1)^2 = 9 :: 중심 1, 2, 빼기 1에 반지름 3이면 이렇게 됩니다. 오른쪽은 9, 부호는 반대로. // Centre one, two, negative one with radius three. The right side is nine, and the signs reverse.
$ x^2 + y^2 + z^2 − 4x + 2y − 4 = 0   →   (x − 2)^2 + (y + 1)^2 + z^2 = 9 :: 풀어져 있으면 문자마다 완전제곱식을 만들어요. 4와 1을 양쪽에 더하면 9입니다. // If expanded, complete the square for each letter. Adding four and one makes nine.
? 구를 평면으로 자르면 어떤 모양일까요? // Cut a sphere with a plane. What shape appears?
$ z = 0:   (x − 1)^2 + (y − 2)^2 = 8 :: 언제나 원이에요. 바닥 xy평면으로 자르려면 z에 0을 넣으면 됩니다. 1을 옮겨 8, 반지름은 2루트 2예요. // Always a circle. For the floor, put zero for z. Moving the one leaves eight, so the radius is two root two.
$ r^2 = d^2 + (단면의 반지름)^2 || r^2 = d^2 + (section radius)^2 :: 중심에서 자른 면까지의 거리와 단면의 반지름, 구의 반지름이 직각삼각형을 이룹니다. 9는 1 더하기 8, 맞죠. // The distance to the cut, the section's radius and the sphere's radius form a right triangle. Nine is one plus eight.
$ r = |c| :: 구가 xy평면에 접하면 중심의 높이가 곧 반지름이에요. // If it touches the floor, its radius is the height of the centre.
$ PT^2 = PC^2 − r^2 :: 밖의 점에서 그은 접선의 길이도 원에서처럼 직각삼각형으로 구합니다. // The tangent from an outside point also comes from a right triangle, as with circles.
$ PC − r  ≤  거리  ≤  PC + r || PC − r  ≤  distance  ≤  PC + r :: 밖의 점에서 구까지의 가장 짧은 거리는 중심까지 가서 반지름을 빼고, 가장 긴 거리는 더하면 돼요. // The shortest distance to the sphere is the distance to its centre minus the radius; the longest adds it.
: 자르면 원, 풀 때는 피타고라스. // Slice it for a circle, and solve with Pythagoras.`;
  W.h3u9 = `
# 벡터의 뜻
: 친구에게 "3킬로미터 가"라고만 하면 찾아올 수 있을까요? "동쪽으로 3킬로미터"라고 해야죠. 이렇게 크기와 방향을 함께 가진 것이 벡터예요. // Tell a friend "go three kilometres" and they will be lost. Say "three kilometres east". Something with both size and direction is a vector.
: 온도나 몸무게는 크기만 있어서 벡터가 아니에요. 바람, 힘, 속도는 벡터입니다. // Temperature and weight on a scale are just sizes. Wind, force and velocity are vectors.
$ AB →,    |AB| :: 화살표로 그려요. 화살표의 길이가 크기, 끝이 가리키는 쪽이 방향이에요. // We draw an arrow: its length is the size, and it points in the direction.
? 거실에서 동쪽으로 두 걸음과 방에서 동쪽으로 두 걸음은 같은 벡터일까요? // Two steps east in the living room and two steps east in the bedroom: the same vector?
: 같아요. 어디에서 시작하는지는 상관없습니다. 크기와 방향만 같으면 같은 벡터예요. // Yes. Where it starts does not matter. Same size and direction means the same vector.
$ AB = DC :: 평행사변형 ABCD에서 AB와 DC는 같은 벡터예요. 평행하고 길이도 같고 같은 쪽을 가리키니까요. // In a parallelogram A B C D, the vectors A B and D C are equal.
$ AB ≠ CD,    CD = −AB :: 하지만 CD라고 쓰면 반대 방향이 돼요. 글자의 순서가 곧 방향이니 조심하세요. // But C D points the other way. The order of letters is the direction.
$ BA = −AB :: 뒤집으면 빼기가 붙습니다. 크기는 같아요. // Reverse it and a minus appears; the size is the same.
$ |e| = 1,    0 :: 크기가 1인 것은 단위벡터, 크기가 0인 것은 영벡터. 제자리에 있는 것도 벡터로 쳐 줍니다. // Size one is a unit vector; size zero is the zero vector. Staying put counts as well.
: 정육각형에는 같은 벡터가 여기저기 숨어 있어요. 중심까지 선을 그으면 작은 정삼각형 여섯 개가 생겨 쉽게 찾을 수 있습니다. // In a regular hexagon equal vectors hide everywhere. Join the centre to make six small triangles and they are easy to spot.
: 벡터는 크기와 방향, 어디서 시작하는지는 상관없다. // Size and direction; the starting place does not matter.
# 덧셈, 뺄셈, 실수배
: 집에서 학교로, 학교에서 도서관으로 갔어요. 결국 집에서 도서관으로 간 셈이죠. 벡터의 덧셈은 이렇게 이어 붙이기예요. // Home to school, then school to the library: in effect, home to the library. Adding vectors is joining trips.
$ AB + BC = AC :: 앞의 끝 글자와 뒤의 첫 글자가 같으면 가운데가 사라져요. // When the end of one is the start of the next, the middle disappears.
$ AB + BC + CD = AD :: 끝말잇기처럼 길게 이어도 처음과 끝만 남습니다. // However long the chain, only the first and last remain.
? 그럼 AB 더하기 BC 더하기 CA는 무엇일까요? // Then what is A B plus B C plus C A?
$ AA = 0 :: 한 바퀴 돌아 제자리에 왔으니 영벡터예요. // Back where you started: the zero vector.
$ AB = OB − OA :: 뺄셈은 도착 빼기 출발이에요. O에서 본 위치로 바꾸면 모든 벡터를 이렇게 쓸 수 있습니다. 순서를 거꾸로 하는 실수가 많아요. // Subtraction is arrival minus departure. Any vector can be written this way from O. Many people reverse it.
: 3 빼기 5를 생각해 보세요. 5에서 3으로 가려면 빼기 2. 도착에서 출발을 뺀 것과 같죠. // Think of numbers: going from five to three is three minus five, negative two. Arrival minus departure.
$ 2a,    −{1|2}a :: 수를 곱하면 길이가 그만큼 늘고, 음수면 방향이 뒤집혀요. // Multiplying by a number stretches it; a negative number flips it.
$ 2(a + 3b) − (a − b) = a + 7b :: 계산은 문자식과 똑같아요. 같은 것끼리 모으면 됩니다. // Calculate just as with letters, gathering like terms.
$ OM = {a + b|2},    OG = {a + b + c|3} :: 중점은 두 위치벡터의 평균, 무게중심은 세 개의 평균. 좌표에서 하던 것과 같은 이야기예요. // A midpoint is the average of two position vectors, a centroid the average of three, just as with coordinates.
$ |a + b| ≠ |a| + |b| :: 크기는 그냥 더하면 안 돼요. 동쪽 3, 북쪽 4를 가면 7이 아니라 5만큼 떨어지니까요. // Do not add sizes. Three east and four north leaves you five away, not seven.
: 이어 붙이면 덧셈, 도착 빼기 출발이 뺄셈. // Join for addition; arrival minus departure for subtraction.
# 성분과 크기
: 화살표를 일일이 그리면 번거롭죠. "오른쪽으로 6, 아래로 8"이라고 수 두 개로 적으면 계산이 훨씬 쉬워집니다. // Drawing arrows is slow. Writing "six right, eight down" as two numbers makes calculation easy.
$ a = (6, −8) :: 이 두 수가 성분이에요. 점의 좌표처럼 생겼지만, 자리가 아니라 움직임을 나타냅니다. // These are components. They look like coordinates but describe a movement, not a place.
$ |a| = √(6^2 + (−8)^2) = √(100) = 10 :: 가로와 세로가 직각이니 크기는 피타고라스 정리예요. 10. 빼기 8도 제곱하면 양수입니다. // Across and down are at right angles, so use Pythagoras: ten. Negative eight squared is positive.
$ (1, 2) + (3, −5) = (4, −3) :: 더하기는 가로끼리, 세로끼리. // Add across with across and up with up.
$ 3(1, 2) = (3, 6) :: 곱하기는 두 성분 모두에. // Multiply both components.
? 점 A가 2 콤마 1, 점 B가 5 콤마 5면 벡터 AB의 성분은 무엇일까요? // With A at two comma one and B at five comma five, what is vector A B?
$ AB = (5 − 2, 5 − 1) = (3, 4),    |AB| = 5 :: 도착 빼기 출발, 3 콤마 4. 크기는 5예요. A에서 B를 빼면 방향이 거꾸로 됩니다. // Arrival minus departure: three comma four, with size five. The other order points backwards.
$ {a|∣a∣} = ({6|10}, −{8|10}) = ({3|5}, −{4|5}) :: 같은 방향이면서 크기가 1인 단위벡터는 크기로 나누면 돼요. // For a unit vector in the same direction, divide by the size.
$ (3, 4) = m(1, 1) + n(1, 2)   →   m + n = 3,  m + 2n = 4   →   m = 2,  n = 1 :: 다른 두 벡터로 나타내라는 문제는 성분끼리 비교해서 연립방정식을 풉니다. // To write it with two other vectors, compare components and solve a system.
$ |a + tb| :: 크기의 최솟값을 묻는 문제는 제곱해서 t에 대한 이차함수로 바꾸면 풀려요. // To minimize a size, square it and you have a quadratic in t.
: 성분끼리 계산하고, 크기는 피타고라스로. // Work by components, and use Pythagoras for the size.
# 평행한 벡터
: 같은 길을 하나는 걸어서 하나는 뛰어서 가요. 방향은 같고 크기만 다르죠. 거꾸로 돌아오는 사람도 같은 길 위에 있습니다. 이것이 평행이에요. // One person walks and another runs along the same road: same direction, different size. Even someone coming back is on that road. That is parallel.
$ b = ka  (k ≠ 0) :: 한 벡터가 다른 벡터의 몇 배로 쓰이면 평행합니다. k가 양수면 같은 방향, 음수면 반대 방향이에요. // Two vectors are parallel if one is a multiple of the other: positive for the same way, negative for the opposite.
$ (2, 3) ∥ (k, 9):   9 = 3 × 3   →   k = 2 × 3 = 6 :: 세로가 3배니 가로도 3배여야 해요. k는 6. // The second component tripled, so the first must too. K is six.
$ 2 × 9 = 3 × k :: 엇갈려 곱한 값이 같다고 놓아도 똑같이 6이 나옵니다. 0이 섞여 있을 때는 이쪽이 안전해요. // Cross products being equal gives six as well, and is safer when zeros appear.
? 같은 수를 더해도 평행할까요? 2 콤마 3에 6씩 더한 8 콤마 9는요? // Does adding the same amount keep it parallel? What about eight comma nine?
$ {3|2} ≠ {9|8} :: 아니에요. 기울기가 달라집니다. 평행은 더하기가 아니라 곱하기의 관계예요. // No, the slope changes. Parallel is about multiplying, not adding.
$ AC = kAB   →   A, B, C 한 직선 || AC = kAB   →   A, B, C on one line :: 세 점이 한 직선 위에 있는지도 이것으로 알 수 있어요. 같은 점 A에서 출발한 두 벡터가 평행하면 한 직선 위입니다. // It also tests three points: if two vectors from the same point are parallel, all three lie on a line.
$ A(1, 2),  B(3, 5),  C(7, 11):   AB = (2, 3),  AC = (6, 9) = 3AB ✓ :: 해 볼까요. AC가 AB의 3배니 한 직선 위에 있네요. // Try it: A C is three times A B, so they are on one line.
$ OP = mOA + nOB,   m + n = 1 :: 점 P가 직선 AB 위에 있으면 두 계수의 합이 1이에요. A에서 B 쪽으로 조금 간다고 쓰면 저절로 나옵니다. // If P lies on line A B, the two coefficients add to one. It follows from starting at A and going part of the way to B.
$ (1 − t)OA + tOB :: 그래서 이 모양은 언제나 직선 위. t가 0이면 A, 1이면 B, 2분의 1이면 가운데예요. // This form always lies on the line: A at zero, B at one, the middle at a half.
: 몇 배이면 평행, 같은 점에서 출발해 평행하면 한 직선. // A multiple means parallel, and parallel from one point means one line.
# 내적
: 썰매를 비스듬히 끌면 힘의 일부만 썰매를 앞으로 보내고 나머지는 위로 들어 올리는 데 쓰여요. 같은 방향으로 얼마나 힘을 합치는지 재는 것이 내적입니다. // Pull a sled at a slant and only part of your force moves it forward. The dot product measures how much two vectors work together.
$ a·b = |a||b|cos θ :: 한 벡터를 다른 벡터 위에 비춘 그림자의 길이에, 그 벡터의 크기를 곱한 거예요. // Take the shadow of one on the other, and multiply by the other's length.
: 그래서 답은 화살표가 아니라 수예요. // So the answer is a number, not an arrow.
$ a·b = a₁b₁ + a₂b₂ :: 각을 몰라도 성분끼리 곱해 더하면 됩니다. 코사인법칙으로 확인할 수 있는 신기한 사실이에요. // Without the angle, multiply matching components and add. The cosine rule proves it.
$ (2, 5)·(−1, 3) = −2 + 15 = 13 :: 2 곱하기 빼기 1, 5 곱하기 3, 더해서 13입니다. // Negative two plus fifteen: thirteen.
? 두 벡터가 수직이면 내적은 얼마일까요? // If the vectors are perpendicular, what is the dot product?
$ cos 90° = 0   →   a·b = 0 :: 그림자가 점이 되니 0이에요. 수직인지 확인하는 가장 빠른 방법입니다. // The shadow is a point, so zero. It is the quickest test for right angles.
$ (3, k)·(4, −2) = 12 − 2k = 0   →   k = 6 :: 수직이 되는 k도 바로 나오죠. // An unknown k comes out at once.
$ cos θ = {a·b|∣a∣∣b∣} = {13|√(29)√(10)} :: 거꾸로 각을 구할 때는 크기로 나눠요. 양수면 예각, 음수면 둔각입니다. // For the angle, divide by the sizes. Positive means acute, negative means obtuse.
$ |a + b|^2 = |a|^2 + 2a·b + |b|^2 :: 크기의 제곱은 자기 자신과의 내적이에요. 그래서 곱셈 공식처럼 펼칠 수 있습니다. 가운데를 빠뜨리지 마세요. // A size squared is a dot product with itself, so it expands like a square. Keep the middle term.
: 내적은 수, 성분끼리 곱해 더하기, 0이면 수직. // A number: multiply components and add. Zero means perpendicular.
# 직선과 원의 벡터 표현
: 비행기가 공항을 떠나 일정한 방향으로 날아가요. 출발한 곳과 방향만 알면 언제 어디에 있을지 모두 말할 수 있죠. 직선도 그렇습니다. // A plane leaves an airport in a fixed direction. Knowing the start and the direction, you can say where it is at any time. A line is the same.
$ p = a + tu :: 점 A에서 출발해 방향 u로 t배만큼 간 자리. t가 시간이라고 생각하세요. // Start at A and go t times the direction u. Think of t as time.
$ (x, y) = (1, 2) + t(3, −1) :: 1 콤마 2를 지나고 방향이 3 콤마 빼기 1이면 이렇게 됩니다. // Through one comma two with direction three comma negative one.
$ {x − 1|3} = {y − 2|−1} :: t를 없애면 이 모양이에요. 방향벡터가 분모에, 지나는 점은 분자에 빼기로 들어갑니다. 둘을 바꿔 쓰는 실수가 많아요. // Remove t and you get this: the direction goes below, and the point is subtracted above. Do not swap them.
? 이번에는 방향이 아니라 직선과 수직인 벡터를 알려 주면 어떻게 할까요? // What if you are given a vector perpendicular to the line instead?
$ n·(p − a) = 0 :: 직선 위의 어떤 움직임도 법선벡터와 수직이니 내적이 0이에요. // Every movement along the line is perpendicular to the normal, so the dot product is zero.
$ n = (2, 5):   2(x − 1) + 5(y − 2) = 0   →   2x + 5y − 12 = 0 :: 풀어 보면 x와 y의 계수가 바로 법선벡터입니다. 우리가 늘 쓰던 직선의 식 속에 숨어 있었던 거예요. // Expanded, the coefficients of x and y are the normal itself. It was hiding in the ordinary equation all along.
$ cos θ = {∣u₁·u₂∣|∣u₁∣∣u₂∣} :: 두 직선이 이루는 각은 방향벡터의 내적으로 구하고, 작은 쪽 각을 쓰니 절댓값을 붙여요. // For the angle between two lines, use the direction vectors, with an absolute value to get the smaller angle.
$ |p − c| = r :: 원은 중심에서의 거리가 일정하다는 말을 그대로 쓴 것. // A circle says just that: the distance from the centre is constant.
$ (p − a)·(p − b) = 0 :: 내적이 0이면 이것도 원이에요. AP와 BP가 늘 직각이니, AB가 지름인 원이 됩니다. // This is a circle too. A P and B P are always at right angles, so A B is its diameter.
: 방향이면 나란히, 법선이면 내적 0, 거리가 일정하면 원. // Direction, go along; normal, dot product zero; constant distance, a circle.`;
})(typeof window !== 'undefined' ? window : globalThis);
