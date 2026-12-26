/* 고3 공식의 유도 과정과 기원 이야기. 형식은 story-1.js 와 같음 */
(function (G) {
  const W = G.MS.whyText = G.MS.whyText || {};
  W.h3u1 = `
# 원순열 (n − 1)! // Circular arrangements (n − 1)!
@ round
> n명을 한 줄로: n! || n people in a row: n! :: 첫 자리 n가지, 다음 n − 1가지, … // n choices, then n − 1, and so on
> 줄의 양 끝을 이어 둥글게 만다 || bend the row into a ring :: 이제 첫째 자리가 없다 // Now there is no first seat
> ABCD, BCDA, CDAB, DABC → 같은 모양 || ABCD, BCDA, CDAB, DABC → one ring :: 한 칸씩 돌린 것뿐 // Just turned by one seat each
> 한 모양마다 n번씩 세었다 || each ring was counted n times :: n명이면 돌리는 방법이 n가지 // There are n turns
> {n!|n} = {n × (n − 1)!|n} :: n으로 나누고 n! = n × (n − 1)! 로 쓴다 // Divide by n and write n! = n × (n − 1)!
> = (n - 1)! :: n을 약분 // Cancel n
& 아서왕의 둥근 식탁 // King Arthur’s Round Table
* 전설에 따르면 아서왕의 기사들은 누가 더 높은 자리에 앉느냐로 매일 다투었어요. 식탁에 상석이 있으니 문제였죠. // Legend says King Arthur’s knights quarrelled daily over who sat highest. The trouble was the head of the table.
* 그래서 둥근 식탁을 만들었대요! 원에는 시작도 끝도 없으니 모두가 평등해요. 지금도 나라끼리 회의할 때 "원탁 회의"라는 말을 써요. // So a round table was made! A circle has no beginning and no end, and all are equal. We still speak of round-table talks.
* 수학자는 여기서 이렇게 물어요. "첫째 자리가 없으면 앉는 방법은 몇 가지지?" 평등해진 만큼, 곧 n으로 나눈 만큼 줄어든답니다. // A mathematician asks: without a first seat, how many seatings are there? Fewer by just that equality: divide by n.
# 같은 것이 있는 순열 {n!|p! q!} // Repeated items {n!|p! q!}
> A, A, B → A₁, A₂, B :: 같은 것에 이름표를 붙인다 // Put labels on the equal ones
> 이름표가 있으면 n! 가지 || with labels: n! ways :: 이제 모두 다르다 // All different now
> A₁A₂B = A₂A₁B (이름표를 떼면) || A₁A₂B = A₂A₁B (labels off) :: p개가 같으면 p!번씩 겹친다 // p equal ones make p! copies
> n! ÷ p! :: 한 종류를 정리 // One kind settled
> n! ÷ p! ÷ q! :: 다른 종류도 똑같이 // The same for the other kind
> = {n!|p! q!} :: 한 분수로 쓴다 // As one fraction
& 이름 속에 숨긴 비밀 // Secrets hidden in letters
* 1610년 갈릴레오는 토성에서 이상한 것을 봤어요. 하지만 확실하지 않아서 글자를 뒤섞은 암호로 발표했지요. "내가 먼저 봤다"는 증거만 남긴 거예요! // In 1610 Galileo saw something odd about Saturn. Not yet sure, he announced it as a jumble of letters, just to prove he saw it first!
* 천문학자 케플러는 글자를 열심히 다시 맞추다가 "화성에 달이 두 개 있다"는 엉뚱한 문장을 만들었어요. 그런데 260년쯤 뒤 화성에서 진짜 달 두 개가 발견됐답니다! // The astronomer Kepler rearranged the letters and got it wrong: he read that Mars has two moons. Some 260 years later two moons of Mars were really found!
* 글자를 섞는 방법이 얼마나 많은지 세려면 같은 글자를 겹쳐 세지 않아야 해요. 12세기 인도의 바스카라가 이미 이 공식을 책에 적어 두었어요. // To count such jumbles you must not count equal letters twice. Bhaskara of India already had this formula in his 12th-century book.
# 중복조합 nHr = (n+r−1)Cr // Repeated choice nHr = (n+r−1)Cr
@ con:1
> n종류에서 r개, 순서는 상관없다 || r things from n kinds, order ignored :: 종류마다 몇 개인지만 중요하다 // Only how many of each matters
> 고른 것 → 공 r개 || chosen things → r balls :: 모두 똑같은 공으로 그린다 // Draw them all alike
> 종류의 경계 → 막대 n - 1 개 || borders between kinds → n - 1 bars :: n칸을 나누려면 벽은 n − 1개 // n rooms need n − 1 walls
> ●●∣●∣●● → 2개, 1개, 2개 || ●●∣●∣●● → 2, 1 and 2 :: 줄 하나가 고르는 방법 하나 // One row is one choice
> 모두 r + (n - 1) 자리 || r + (n - 1) places in all :: 공과 막대를 한 줄로 // Balls and bars in a row
> 그중 공이 앉을 r자리를 고른다 || choose the r places for balls :: 나머지는 저절로 막대 // The rest are bars
> nHr = (n+r−1)Cr :: 완성 // Done
& 알갱이를 세던 물리학자 // The physicists who counted grains
* 1900년대 초 물리학자들은 이상한 문제를 만났어요. 에너지 알갱이들은 이름표를 붙일 수 없이 완전히 똑같았거든요. "몇 개가 어디 있나"만 셀 수 있었죠. // Early in the 1900s physicists met a strange problem: grains of energy are perfectly identical. You can only count how many are where.
* 에렌페스트와 오너스는 1914년에 동그라미와 막대를 줄 세운 그림으로 그 방법의 수를 쉽게 설명했어요. 어려운 양자물리가 공과 막대 놀이로 바뀐 순간! // In 1914 Ehrenfest and Onnes explained the count with a simple row of circles and bars. Tough quantum physics became a game with balls and sticks!
* 여러분이 아이스크림 다섯 덩이를 고를 때 하는 셈과 별이 빛나는 까닭을 밝히는 셈이 똑같다니, 멋지지 않나요? // The sum behind your five scoops of ice cream is the sum behind the light of the stars. Is that not lovely?
# 이항정리 // The binomial theorem
@ con:1
> (a + b)^n = (a + b)(a + b)…(a + b) :: 괄호 n개의 곱 // n brackets multiplied
> 괄호마다 a나 b를 하나씩 골라 곱한다 || pick a or b from each bracket and multiply :: 분배법칙이 하는 일이 바로 이것 // That is what expanding does
> b를 r번 고르면 a는 n - r 번 || b picked r times → a picked n - r times :: 괄호는 모두 n개 // There are n brackets
> 그 곱은 a^(n − r) b^r || the product is a^(n − r) b^r :: 순서는 달라도 값은 같다 // Whatever the order
> 어느 r개의 괄호에서 b를 골랐나: nCr 가지 || which r brackets gave b: nCr ways :: 같은 항이 nCr번 나온다 // The same term appears nCr times
> (a + b)^n = Σ nCr a^(n − r) b^r :: r = 0부터 n까지 모두 더한다 // Add for r = 0 to n
> a = b = 1 → (1 + 1)^n = Σ nCr :: 1을 넣으면 // Put in 1s
> nC0 + nC1 + … + nCn = 2^n :: 계수를 모두 더한 값 // The coefficients add to this
& 도박꾼의 편지 // A gambler’s letter
* 1654년 프랑스의 드 메레가 파스칼에게 물었어요. "내기를 중간에 그만두면 돈을 어떻게 나눠야 공평하지?" 파스칼은 페르마와 편지를 주고받으며 풀었고, 그때 쓴 것이 바로 수의 삼각형이에요. // In 1654 de Méré of France asked Pascal how to split the stakes fairly when a game is broken off. Pascal solved it by letters with Fermat, using the triangle of numbers.
* 하지만 이 삼각형은 파스칼보다 훨씬 오래됐어요. 인도, 페르시아, 중국의 학자들이 수백 년 먼저 알고 있었죠. 중국의 주세걸은 1303년 책에 아름다운 그림으로 남겼어요. // Yet the triangle is much older. Scholars in India, Persia and China knew it centuries before; Zhu Shijie printed a beautiful picture of it in 1303.
* 뉴턴은 스물두 살 무렵 "n이 분수면 어떻게 될까?"라는 엉뚱한 질문을 던져 끝없이 이어지는 이항정리를 발견했어요. 엉뚱한 질문은 보물이에요! // At about 22 Newton asked a silly question: what if n is a fraction? Out came an endless binomial theorem. Silly questions are treasure!
# 중복순열 n^r // Repeated arrangements n^r
> 첫 자리: n가지 || first place: n ways :: n개 중 아무거나 // Any of the n
> 쓴 것을 다시 돌려놓는다 || put the used one back :: 그래서 줄지 않는다 // So nothing runs out
> 둘째 자리: 또 n가지 || second place: n ways again :: 첫 자리와 상관없다 // Whatever came first
> 두 자리: n × n = n^2 || two places: n × n = n^2 :: 첫 자리마다 n가지씩 // n for each first choice
> r자리: n × n × … × n (r번) || r places: n × n × … × n (r times) :: 자리마다 되풀이한다 // Repeat for every place
> = n^r :: 거듭제곱의 뜻 // The meaning of a power
& 0과 1만으로 세상을 // The world in 0s and 1s
* 3000년쯤 전 중국의 "주역"은 이어진 선과 끊어진 선, 두 가지만 여섯 줄 쌓아 2⁶ = 64가지 그림을 만들었어요. // Some 3000 years ago the Chinese I Ching stacked six lines, each whole or broken, to make 2⁶ = 64 figures.
* 1700년쯤 라이프니츠는 중국에 간 선교사 친구가 보낸 이 그림을 보고 깜짝 놀랐어요. 자기가 연구하던 이진법과 똑같았거든요! // Around 1700 Leibniz got these figures from a missionary friend in China and was astonished: they matched the binary numbers he had been studying!
* 지금 컴퓨터는 0과 1 여덟 개로 2⁸ = 256가지를 나타내요. 여러분이 보는 모든 사진과 노래가 n^r 위에 서 있는 셈이에요. // Computers now use eight 0s and 1s for 2⁸ = 256 values. Every photo and song you enjoy stands on n^r.`;

  W.h3u2 = `
# 조건부확률 {P(A∩B)|P(A)} // Conditional probability {P(A∩B)|P(A)}
@ con:0
> A가 일어났다는 소식을 들었다 || you hear that A happened :: 새 정보가 생겼다 // New information
> A가 아닌 것은 모두 지운다 || erase everything that is not A :: 이제 가능한 것은 n(A)가지 // Only n(A) cases remain
> 남은 것 중 B인 것: n(A∩B) || those that are also B: n(A∩B) :: A이면서 B // Both A and B
> P(B|A) = {n(A∩B)|n(A)} :: 부분 ÷ 새로운 전체 // Part ÷ the new whole
> = {n(A∩B) ÷ n(S)|n(A) ÷ n(S)} :: 위아래를 처음 전체의 수 n(S)로 나눈다 // Divide both by the size of the whole, n(S)
> = {P(A∩B)|P(A)} :: 확률의 뜻 // The meaning of probability
> P(A∩B) = P(A) × P(B|A) :: 양쪽에 P(A)를 곱하면 곱셈정리 // Multiply by P(A): the product rule
& 서랍 속에서 나온 논문 // The paper from a drawer
* 토머스 베이즈는 영국의 조용한 목사였어요. 어떤 생각을 종이에 적었지만 자신이 없었는지 발표하지 않았죠. 1761년 그는 세상을 떠났어요. // Thomas Bayes was a quiet English minister. He wrote down an idea but never published it, perhaps from doubt, and died in 1761.
* 친구 프라이스가 남은 종이를 정리하다 이것을 발견하고 "이건 꼭 알려야 해!" 하고 1763년에 발표했어요. 결과를 보고 원인을 거꾸로 짐작하는 방법이었지요. // His friend Price found it among his papers and saw that the world must know. It appeared in 1763: a way to reason backwards from effects to causes.
* 지금 이 방법은 스팸 메일을 거르고, 바다에서 잃어버린 비행기를 찾고, 병을 진단해요. 서랍 속 종이 한 장이 세상을 바꿨답니다. // Today it filters spam, finds planes lost at sea and helps diagnose illness. A paper from a drawer changed the world.
# P(A∪B) = P(A) + P(B) − P(A∩B) // P(A∪B) = P(A) + P(B) − P(A∩B)
> A만, 둘 다, B만 → 세 조각 || A only, both, B only → three pieces :: 합친 곳을 겹치지 않게 나눈다 // Cut the union into separate pieces
> n(A) = (A만) + (둘 다) || n(A) = (A only) + (both) :: A의 원 // The circle A
> n(B) = (B만) + (둘 다) || n(B) = (B only) + (both) :: B의 원 // The circle B
> n(A) + n(B) = (A만) + (B만) + 2 × (둘 다) || n(A) + n(B) = (A only) + (B only) + 2 × (both) :: 가운데를 두 번 세었다 // The middle is counted twice
> n(A∪B) = n(A) + n(B) - n(A∩B) :: 한 번 뺀다 // Take it off once
> P(A∪B) = P(A) + P(B) - P(A∩B) :: 모두 전체의 수로 나눈다 // Divide all by the size of the whole
& 세 줄로 정리한 확률 // Rules for everything uncertain
* 확률은 오랫동안 도박판의 셈법이었어요. 규칙마다 따로따로라 수학자들은 "이게 진짜 수학인가?" 하고 고개를 갸웃했지요. // For ages probability was gamblers’ arithmetic, a bag of separate rules. Mathematicians wondered whether it was real maths at all.
* 1933년 러시아의 콜모고로프가 딱 세 줄의 약속으로 정리했어요. ① 확률은 0 이상 ② 전체는 1 ③ 겹치지 않으면 더한다. 나머지는 모두 여기서 증명돼요! // In 1933 Kolmogorov of Russia boiled it down to three lines: probabilities are not negative, the whole is 1, and separate events add. Everything else is proved from these!
* 그는 어릴 때 학교 신문의 수학 문제 담당이었고, 젊을 때는 기차 차장으로도 일했대요. 커서는 시 속의 리듬까지 확률로 연구한 사람이에요. // As a boy he ran the maths column of his school paper, and as a young man he worked for a time as a train conductor. Later he even studied the rhythm of poems with probability.
# 독립이면 P(A)P(B) // Independent: P(A)P(B)
@ con:1
> P(B|A) = P(B) :: 독립의 뜻: A의 소식을 들어도 B의 확률이 그대로 // Independence: news of A leaves B’s chance alone
> P(A∩B) = P(A) × P(B|A) :: 곱셈정리는 언제나 맞다 // The product rule always holds
> P(A∩B) = P(A) × P(B) :: P(B|A) 자리에 P(B)를 넣는다 // Put P(B) for P(B|A)
> 거꾸로: P(A∩B) = P(A)P(B) || the other way: P(A∩B) = P(A)P(B) :: 이 식이 성립한다고 하자 // Suppose this holds
> P(B|A) = {P(A)P(B)|P(A)} = P(B) :: 나누면 독립의 뜻이 다시 나온다 (P(A) ≠ 0) // Divide, and independence returns, for P(A) not 0
& 몬테카를로의 검은 밤 // The black night at Monte Carlo
* 1913년 여름밤, 모나코의 카지노에서 룰렛의 구슬이 자꾸 검은색에만 멈췄어요. 10번, 15번, 20번… 사람들이 몰려들었지요. // One August night in 1913, at a casino in Monaco, the roulette ball kept landing on black. Ten times, fifteen, twenty… a crowd gathered.
* "이제는 꼭 빨간색 차례야!" 모두 빨강에 큰돈을 걸었지만 검은색은 26번이나 이어졌고, 사람들은 엄청난 돈을 잃었어요. // It must be red now, everyone thought, and bet heavily. Black came 26 times in a row, and fortunes were lost.
* 구슬에게는 기억이 없어요. 이 착각을 "도박사의 오류"라고 해요. 시험에서 답이 세 번 연속 ③이어도 다음이 ③이 아니라는 법은 없답니다! // The ball has no memory. The mistake is called the gambler’s fallacy. And if three test answers in a row are C, the next may still be C!
# 독립시행 nCr p^r (1 − p)^(n−r) // Repeated trials nCr p^r (1 − p)^(n−r)
@ trials
> 성공 ○의 확률 p, 실패 ×의 확률 1 - p || success ○ has p, failure × has 1 - p :: 둘 중 하나 // One or the other
> ○○× → p × p × (1 - p) = p^2(1 - p) :: 독립이라 곱한다 // Independent, so multiply
> ○×○ → p × (1 - p) × p = p^2(1 - p) :: 순서가 바뀌어도 곱은 같다 // Another order, same product
> ○가 r개인 줄 하나의 확률 = p^r (1 − p)^(n − r) || any row with r ○s has p^r (1 − p)^(n − r) :: 실패는 n − r번 // There are n − r failures
> 그런 줄은 nCr개 || there are nCr such rows :: n자리에서 ○의 자리 r개를 고른다 // Choose r of n places for the ○s
> nCr p^r (1 − p)^(n − r) :: 같은 확률을 nCr번 더한다 // Add the same probability nCr times
& 싸움 잘하는 천재 가족 // A family of quarrelsome geniuses
* 스위스 베르누이 집안에서는 3대에 걸쳐 유명한 수학자가 여덟 명쯤 나왔어요. 그런데 사이가 나빠서 형 야코프와 동생 요한은 논문으로 싸울 정도였지요. // The Bernoullis of Switzerland produced some eight famous mathematicians in three generations. But they quarrelled: Jacob and his brother Johann even fought in print.
* 야코프는 20년 동안 "같은 실험을 되풀이하면 어떻게 될까"를 연구했어요. 책 "추측술"은 그가 떠난 뒤 1713년에 조카가 펴냈답니다. // Jacob spent 20 years on what happens when an experiment is repeated. His Art of Conjecturing was published in 1713, after his death, by his nephew.
* 성공 아니면 실패인 시행을 지금도 "베르누이 시행"이라고 불러요. 자유투, 씨앗의 싹, 뽑기까지 모두 그의 이름 아래 있어요. // A try that ends in success or failure is still a Bernoulli trial. Free throws, sprouting seeds and lucky draws all bear his name.`;

  W.h3u3 = `
# E(aX + b), V(aX + b) // E(aX + b), V(aX + b)
> E(aX + b) = Σ(axₖ + b)pₖ :: 새 값 × 확률을 더한다 // Add new value × probability
> = Σ(axₖpₖ + bpₖ) :: 괄호를 푼다 // Open the bracket
> = aΣxₖpₖ + bΣpₖ :: 나누어 더하고 a, b를 꺼낸다 // Split and take out a and b
> = aE(X) + b × 1 :: 확률의 합은 1 // Probabilities add to 1
> (aX + b) - (aE(X) + b) = aX - aE(X) :: 평균과의 차이. b가 지워진다 // Distance from the mean: b cancels
> = a(X - E(X)) :: 편차가 a배 // The deviation is a times as large
> V(aX + b) = E(a^2(X − E(X))^2) :: 분산은 편차의 제곱의 평균 // Variance is the mean squared deviation
> = a^2 V(X) :: a²을 꺼낸다 // Take out a²
> σ(aX + b) = √(a^2)σ(X) = ∣a∣σ(X) :: 제곱근을 씌운다 // Take the root
& 게임의 공정한 값 // The fair price of a game
* 네덜란드의 하위헌스는 토성의 고리를 알아보고 추시계를 만든 과학자예요. 1655년 파리에 갔다가 파스칼과 페르마의 확률 이야기를 듣고 반해 버렸죠. // Huygens of the Netherlands explained Saturn’s ring and built the pendulum clock. In Paris in 1655 he heard of Pascal and Fermat’s chance problems and was hooked.
* 1657년 그는 세계 최초의 확률책을 냈어요. 그 속에서 이렇게 물었지요. "이 게임을 하는 권리를 산다면 얼마가 공정한 값일까?" 그것이 바로 기댓값이에요. // In 1657 he published the first printed book on probability. What, he asked, is a fair price for the right to play this game? That is the expected value.
* 상금을 모두 2배로 하면 공정한 값도 2배, 모두에게 1000원씩 더 주면 공정한 값도 1000원 올라요. 공식이 당연하게 느껴지죠? // Double every prize and the fair price doubles; add 1000 won to each and it rises by 1000. Now the formula feels obvious.
# V(X) = E(X²) − (E(X))² // V(X) = E(X²) − (E(X))²
> E(X) = m :: 평균에 짧은 이름을 붙인다 // Give the mean a short name
> V(X) = E((X − m)^2) :: 분산의 뜻: 편차 제곱의 평균 // Variance: the mean squared deviation
> = E(X^2 − 2mX + m^2) :: 제곱을 펼친다 // Expand the square
> = E(X^2) - 2mE(X) + m^2 :: 나누어 평균을 낸다. m은 수 // Average each part; m is a number
> = E(X^2) - 2m × m + m^2 :: E(X) = m 을 넣는다 // Put E(X) = m
> = E(X^2) - m^2 :: −2m² + m² = −m²
> V(X) = E(X^2) − (E(X))^2 :: 이름을 되돌린다 // Put the name back
& 흩어짐을 어떻게 잴까 // How do you measure scatter?
* 평균에서 떨어진 거리를 그냥 더하면? 언제나 0이에요! 위로 벗어난 것과 아래로 벗어난 것이 딱 지워지거든요. // Just add the distances from the mean? You always get 0! The ups and downs cancel exactly.
* 그래서 제곱을 해서 모두 양수로 만들었어요. 가우스는 별의 자리를 관측할 때 "오차의 제곱을 가장 작게"라는 방법으로, 잃어버린 작은 행성 세레스가 다시 나타날 자리를 맞혔지요. // So we square, making all positive. By making squared errors as small as possible Gauss foretold where the lost dwarf planet Ceres would reappear.
* "분산"이라는 이름은 1918년 영국의 피셔가 유전을 연구하며 붙였어요. 키가 다른 가족들의 흩어짐을 재려던 거예요. // The word variance came from Fisher of England in 1918, studying heredity: how much do heights in families scatter?
# 이항분포의 np, np(1 − p) // Binomial np and np(1 − p)
@ con:0
> Xₖ = 1 (성공), 0 (실패) || Xₖ = 1 (success), 0 (failure) :: k번째 한 번만 보는 작은 확률변수 // A small variable for the kth try alone
> E(Xₖ) = 1 × p + 0 × (1 - p) = p :: 한 번의 평균 // Mean of one try
> E(Xₖ^2) = 1^2 × p + 0^2 × (1 - p) = p :: 1도 0도 제곱하면 그대로 // 1 and 0 are their own squares
> V(Xₖ) = p - p^2 = p(1 - p) :: 제곱의 평균 − 평균의 제곱 // Mean of squares − square of mean
> X = X₁ + X₂ + … + Xₙ :: 1을 모두 더하면 성공한 횟수! // Adding the 1s counts the successes!
> E(X) = p + p + … + p = np :: 합의 평균은 평균의 합 // The mean of a sum is the sum of means
> V(X) = p(1 - p) + … + p(1 - p) = np(1 - p) :: 서로 독립이면 분산도 더해진다 // For independent tries variances add too
> σ(X) = √(np(1 − p)) :: 제곱근 // The root
& 구슬이 만드는 산 // A hill made by falling beads
* 1870년대 영국의 골턴은 재미있는 장난감을 만들었어요. 못이 빽빽이 박힌 판 위에서 구슬을 떨어뜨리면, 구슬은 못마다 왼쪽 아니면 오른쪽으로 튀어요. // In the 1870s Galton of England made a wonderful toy: beads drop through a board full of pins, bouncing left or right at each one.
* 구슬 하나는 어디로 갈지 아무도 몰라요. 그런데 수백 개를 쏟으면 언제나 가운데가 높은 산이 생겨요! 못 n개를 지나며 오른쪽으로 간 횟수가 이항분포거든요. // Nobody can say where one bead will go. Yet pour in hundreds and a hill with a high middle always forms! The number of right bounces is binomial.
* 골턴은 감탄했어요. "겉보기에 제멋대로인 것 속에 이렇게 아름다운 질서가 숨어 있다니!" 과학관에 가면 이 판을 꼭 찾아보세요. // Galton marvelled at such order hidden in what looks like chaos. Look for this board in a science museum!
# 표준화 Z = {X − m|σ} // Standardizing Z = {X − m|σ}
@ con:1
> E(X - m) = E(X) - m = 0 :: 평균을 빼면 가운데가 0으로 온다 // Subtract the mean: the centre moves to 0
> V(X - m) = V(X) = σ^2 :: 옮기기만 해서 폭은 그대로 // Just a shift, the spread stays
> Z = {X − m|σ} = {1|σ}(X - m) :: 이제 σ로 나눈다 // Now divide by σ
> V(Z) = ({1|σ})^2 × σ^2 = 1 :: 분산은 제곱배 // Variance scales by the square
> E(Z) = {1|σ} × 0 = 0 :: 가운데는 여전히 0 // The centre is still 0
> P(a ≤ X ≤ b) = P({a − m|σ} ≤ Z ≤ {b − m|σ}) :: 양 끝도 똑같이 바꾼다 // Change the ends the same way
> P(m ≤ X ≤ m + σ) = P(0 ≤ Z ≤ 1) = 0.3413 :: 표 하나로 모든 정규분포를 읽는다 // One table serves every normal curve
& 커피집의 수학 상담사 // The maths adviser in the coffee house
* 드무아브르는 종교 때문에 프랑스를 떠나 런던에 살던 가난한 수학자였어요. 커피집에 앉아 도박꾼과 보험업자에게 확률을 상담해 주며 먹고살았죠. // De Moivre fled France for his religion and lived poor in London, sitting in a coffee house and selling advice on chances to gamblers and insurers.
* 1733년 그는 동전을 아주 많이 던지는 계산을 하다 지쳐 "매끈한 곡선으로 어림하자!"고 생각했어요. 그렇게 종 모양 곡선이 처음 세상에 나왔어요. // In 1733, tired of sums for huge numbers of coin tosses, he approximated them with a smooth curve. So the bell curve first appeared.
* 뉴턴에게 수학을 물으러 오면 이렇게 말했대요. "드무아브르에게 가 보게. 나보다 잘 안다네." 나중에 독일의 10마르크 지폐에는 가우스의 얼굴과 이 곡선이 함께 그려졌어요. // When people brought Newton questions he would say, it is told, go to Mr De Moivre, he knows these things better than I do. Later a German banknote showed Gauss beside this curve.
# 표본평균 σ(X̄) = {σ|√(n)} // Sample mean σ(X̄) = {σ|√(n)}
@ narrow
> X̄ = {X₁ + X₂ + … + Xₙ|n} :: n개를 뽑아 평균을 낸다 // The mean of n draws
> E(X₁ + … + Xₙ) = m + … + m = nm :: 하나하나의 평균이 m // Each has mean m
> E(X̄) = {nm|n} = m :: n으로 나누면 다시 m // Divide by n: m again
> V(X₁ + … + Xₙ) = σ^2 + … + σ^2 = nσ^2 :: 독립이라 분산을 더한다 // Independent, so variances add
> V(X̄) = {1|n^2} × nσ^2 = {σ^2|n} :: n으로 나누면 분산은 n²으로 나뉜다 // Dividing by n divides the variance by n²
> σ(X̄) = {σ|√(n)} :: 제곱근 // The root
> P(−1.96 ≤ Z ≤ 1.96) = 0.95,  Z = {X̄ − m|σ/√(n)} :: 정규분포의 가운데 95% // The middle 95% of a normal curve
> X̄ - 1.96{σ|√(n)} ≤ m ≤ X̄ + 1.96{σ|√(n)} :: m에 대해 풀면 신뢰구간 // Solve for m: the confidence interval
& 맥주 회사의 비밀 연구원 // The brewery’s secret researcher
* 1900년대 초 아일랜드의 기네스 맥주 회사에 고셋이라는 연구원이 있었어요. 보리와 홉을 조금만 맛보고도 전체의 품질을 알아내는 것이 일이었죠. // In the early 1900s the Guinness brewery in Ireland employed a researcher named Gosset. His job was to judge whole crops of barley and hops from tiny samples.
* "몇 개를 뽑아야 믿을 수 있을까?" 고셋은 답을 찾았지만 회사가 비밀이 샐까 봐 이름을 걸고 발표하지 못하게 했어요. 그래서 1908년 "학생(Student)"이라는 가명으로 논문을 냈답니다. // How many must you draw to be sure? Gosset found out, but the firm feared leaks and forbade using his name. So in 1908 he published as “Student”.
* 신뢰구간은 1937년 폴란드 출신 네이만이 완성했어요. 선거 때 "표본오차 ±3.1%p"라는 말, 들어 봤죠? 바로 이 공식에서 1000명쯤 물었다는 뜻이에요. // Neyman, from a Polish family, completed confidence intervals in 1937. When a poll says ±3.1 points, this formula tells you about 1000 people were asked.`;

  W.h3u4 = `
# |r| < 1 이면 rⁿ → 0 // |r| < 1 gives rⁿ → 0
@ con:0
> 0 < r < 1 → {1|r} > 1 :: 1보다 작은 수의 역수는 1보다 크다 // The reciprocal of less than 1 is more than 1
> {1|r} = 1 + h,  h > 0 :: 1보다 큰 만큼을 h라 한다 // Call the extra h
> (1 + h)^n = 1 + nh + (양수들) || (1 + h)^n = 1 + nh + (positive terms) :: 이항정리로 펼친다 // Binomial theorem
> (1 + h)^n ≥ 1 + nh :: 양수들을 버리면 작아진다 // Dropping positives makes it smaller
> r^n = {1|(1 + h)^n} ≤ {1|1 + nh} :: 역수를 취하면 부등호가 뒤집힌다 // Reciprocals flip the inequality
> n → ∞ → {1|1 + nh} → 0 :: 분모가 끝없이 커진다 // The bottom grows for ever
> 0 < r^n ≤ {1|1 + nh} → r^n → 0 :: 0과 0으로 가는 것 사이에 끼었다 // Squeezed between 0 and something going to 0
> −1 < r < 0 → ∣r^n∣ = ∣r∣^n → 0 :: 음수면 부호만 번갈아 바뀌고 크기는 똑같이 0으로 // For negative r only the sign alternates; the size still goes to 0
& 종이를 접으면 달까지 // Fold paper to the Moon
* 종이 한 장(0.1 mm)을 반으로 접고 또 접어요. 42번 접을 수만 있다면 두께가 달까지 닿아요! 2를 계속 곱하면 이렇게 무섭게 커져요. // Fold a 0.1 mm sheet in half again and again. If only you could do it 42 times, it would reach the Moon! That is how fast times 2 grows.
* 그런데 넓이는 반대예요. 접을 때마다 {1|2} 이 되어 금세 바늘 끝보다 작아지죠. 그래서 진짜로는 열 번 넘게 접기가 정말 어려워요. 2002년 미국의 고등학생 브리트니 갤리번이 긴 휴지로 12번 접어 기록을 세웠어요. // But the area halves each time and soon is smaller than a pin’s point, so even ten folds are really hard. In 2002 an American high-school student, Britney Gallivan, managed 12 with a very long roll of toilet paper.
* 끝없이 커지는 것과 끝없이 사라지는 것은 동전의 양면이에요. 큰 쪽을 알면 역수를 뒤집어 작은 쪽을 증명할 수 있죠. 위의 유도가 바로 그것이랍니다. // Endless growth and endless fading are two sides of a coin. Know the growing one, flip it, and the fading one is proved, just as above.
# 등비급수 {a|1 − r} // Geometric series {a|1 − r}
@ con:1
> Sₙ = a + ar + … + ar^(n − 1) :: 먼저 n개까지만 더한다 // First add just n terms
> rSₙ = ar + ar^2 + … + ar^n :: r을 곱하면 한 칸씩 밀린다 // Times r shifts by one
> Sₙ - rSₙ = a - ar^n :: 빼면 가운데가 모두 지워진다 // The middle cancels
> Sₙ = {a(1 − r^n)|1 − r} :: 1 − r로 나눈다 // Divide by 1 − r
> n → ∞ → r^n → 0 :: −1 < r < 1 이므로 // Since −1 < r < 1
> S = {a(1 − 0)|1 − r} = {a|1 − r} :: 끝없는 합 // The endless sum
> 0.999… = 0.9 + 0.09 + 0.009 + … = {0.9|1 − 0.1} = 1 :: a = 0.9, r = 0.1 을 넣는다 // Put a = 0.9 and r = 0.1
& 파리와 두 자전거 // The fly and the two bicycles
* 두 자전거가 20 km 떨어져 서로를 향해 시속 10 km로 달려요. 파리 한 마리가 그 사이를 시속 15 km로 쉬지 않고 왔다 갔다! 둘이 만날 때까지 파리는 얼마나 날았을까요? // Two bicycles 20 km apart ride towards each other at 10 km/h, while a fly buzzes to and fro between them at 15 km/h. How far does it fly before they meet?
* 천재 폰 노이만에게 냈더니 바로 "15 km"라고 답했대요. "아, 1시간 만에 만나니까 15 km라는 요령을 아셨군요!" 했더니 폰 노이만이 놀라며 말했대요. "요령이라니요? 등비급수를 더했는데요." // Asked this, the genius von Neumann replied at once: 15. So you know the trick, they meet after an hour! What trick? he is said to have answered, I summed the infinite series.
* 진짜인지는 모르지만 재미있는 이야기죠? 끝없이 많은 짧은 비행을 더해도 답은 딱 15 km. 끝없는 합도 끝이 있는 수가 될 수 있어요. // True or not, it is a good story. Add endlessly many shorter flights and you get exactly 15 km. An endless sum can be a perfectly ordinary number.
# 최고차항으로 나누는 까닭 // Why divide by the highest power
> {3n + 5|2n + 1} :: {∞|∞} 꼴이라 바로 알 수 없다 // {∞|∞} tells nothing
> = {(3n + 5) ÷ n|(2n + 1) ÷ n} :: 위아래를 같은 수 n으로 나누어도 값은 그대로 // Dividing both by n changes nothing
> = {3 + 5/n|2 + 1/n} :: 항마다 나눈다 // Divide each term
> 5/n → 0,  1/n → 0 :: n이 한없이 커지면 // As n grows without end
> → {3 + 0|2 + 0} = {3|2} :: 최고차항의 계수만 남았다 // Only the leading coefficients are left
& 모래알로 우주를 채우기 // Filling the universe with sand
* 아르키메데스는 왕에게 편지를 썼어요. "사람들은 모래알이 셀 수 없이 많다고 합니다. 하지만 온 우주를 모래로 채워도 그 수를 말할 수 있습니다!" 그러고는 10⁶³쯤이라고 계산했지요. // Archimedes wrote to a king: people think grains of sand are beyond number, but I can name the number that would fill the whole universe! He reckoned about 10⁶³.
* 그 수는 어마어마하지만 끝이 있어요. 무한과는 전혀 달라요. 무한 앞에서는 10⁶³도 5도 똑같이 아무것도 아니랍니다. // Vast, but finite. Before infinity, 10⁶³ is as much a nothing as 5.
* 그래서 n이 끝없이 커질 때 5 같은 상수는 사라지고 가장 센 항만 남아요. 부자의 재산에서 5원을 빼는 것과 같죠! // So as n grows for ever, constants like 5 fade and only the strongest term counts, like taking five won from a tycoon!
# √ 가 든 ∞ − ∞ // ∞ − ∞ with roots
> √(n^2 + 4n) - n :: ∞ − ∞ 라 알 수 없다 // ∞ − ∞ tells nothing
> × {√(n^2 + 4n) + n|√(n^2 + 4n) + n} :: 1을 곱하는 것이니 값은 그대로 // That is times 1
> 분자: (√(n^2 + 4n))^2 - n^2 || top: (√(n^2 + 4n))^2 - n^2 :: (a − b)(a + b) = a² − b²
> = n^2 + 4n - n^2 = 4n :: 근호가 사라지고 n²도 지워진다 // The root is gone and n² cancels
> {4n|√(n^2 + 4n) + n} :: 이제 {∞|∞} 꼴 // Now it is {∞|∞}
> = {4|√(1 + 4/n) + 1} :: 위아래를 n으로 나눈다. 근호 안은 n²으로 // Divide by n; inside the root, by n²
> → {4|√(1 + 0) + 1} = 2 :: 4/n → 0
& 사라지지 않는 2 // The 2 that never fades
* 넓이가 n² + 4n인 정사각형 밭이 있어요. n² 짜리 밭보다 4n만큼 넓죠. 그럼 한 변은 얼마나 더 길까요? n이 아무리 커도 약 2! // Take a square field of area n² + 4n, larger than n² by 4n. How much longer is its side? About 2, however large n is!
* 그림으로 보면 이래요. 늘어난 4n을 폭 2, 길이 n인 띠 두 개로 잘라 두 변에 붙이면 거의 정사각형. 모서리의 2 × 2 = 4만 모자라는데, 밭이 크면 티도 안 나요. // Picture it: cut the extra 4n into two strips, 2 wide and n long, and put them on two sides. It is almost a square, lacking just a corner of 2 × 2 = 4, too little to notice on a huge field.
* 2000년 전 중국의 "구장산술"은 바로 이런 띠 그림으로 제곱근을 구했어요. 유리화를 몰라도 눈으로 답 2를 볼 수 있답니다. // China’s Nine Chapters, about 2000 years ago, found square roots with just such strips. Even without rationalizing you can see the answer 2.`;

  W.h3u5 = `
# lim {sin x|x} = 1 // lim {sin x|x} = 1
@ sector
> 반지름 1, 각 x (라디안, 0 < x < {π|2}) || radius 1, angle x in radians, 0 < x < {π|2} :: 원 안에 세 도형을 그린다 // Draw three figures
> 작은 삼각형 = {1|2} × 1 × 1 × sin x || small triangle = {1|2} × 1 × 1 × sin x :: 두 변과 끼인각 // Two sides and the angle between
> 부채꼴 = {1|2} × 1^2 × x || sector = {1|2} × 1^2 × x :: 라디안이라 깔끔하다 // Neat, thanks to radians
> 큰 삼각형 = {1|2} × 1 × tan x || large triangle = {1|2} × 1 × tan x :: 밑변 1, 높이 tan x // Base 1, height tan x
> {1|2} sin x < {1|2}x < {1|2} tan x :: 안에 들어 있는 순서대로 // One inside the next
> sin x < x < {sin x|cos x} :: 2를 곱하고 tan을 바꾸어 쓴다 // Times 2, and rewrite tan
> 1 < {x|sin x} < {1|cos x} :: 양수 sin x로 나눈다 // Divide by sin x, which is positive
> cos x < {sin x|x} < 1 :: 역수를 취하면 부등호가 뒤집힌다 // Reciprocals flip the signs
> x → 0 → cos x → 1 → {sin x|x} → 1 :: 1과 1 사이에 끼었다 // Squeezed between 1 and 1
& 원을 다각형으로 조르기 // Squeezing a circle
* 아르키메데스는 원 안에 96각형, 밖에도 96각형을 그려 원을 꽉 조였어요. "원의 둘레는 이 둘 사이에 있다!" 그렇게 π가 3.1408과 3.1429 사이임을 알아냈지요. // Archimedes squeezed a circle between two 96-sided polygons, one inside, one outside. The circumference lies between them! So π is between 3.1408 and 3.1429.
* 양쪽에서 조여 답을 잡는 이 방법이 바로 위의 유도예요. 유럽에서는 "두 경찰관 정리"라고도 불러요. 두 경찰관이 양쪽에서 붙잡고 경찰서로 가면 가운데 사람도 갈 수밖에 없으니까요! // Catching an answer from both sides is just what we did above. Some call it the two policemen theorem: with an officer on each arm heading for the station, you go there too!
* 만약 각을 도(°)로 쟀다면 답은 1이 아니라 π/180. 모든 미분 공식에 이 못생긴 수가 따라다녔을 거예요. 라디안에게 고마워해요! // In degrees the limit would be π/180, and that ugly number would haunt every derivative. Thank you, radians!
# (sin x)′ = cos x // (sin x)′ = cos x
@ circlespeed
> {sin(x + h) − sin x|h} :: 도함수의 정의에서 시작 // Start from the definition
> sin(x + h) = sin x cos h + cos x sin h :: 덧셈정리 // Addition formula
> sin(x + h) - sin x = sin x(cos h − 1) + cos x sin h :: sin x로 묶는다 // Group the sin x
> ÷ h → sin x × {cos h − 1|h} + cos x × {sin h|h} :: h로 나눈다 // Divide by h
> {cos h − 1|h} = {cos^2 h − 1|h(cos h + 1)} = -{sin h|h} × {sin h|cos h + 1} :: 위아래에 cos h + 1을 곱한다 // Multiply top and bottom by cos h + 1
> → -1 × {0|1 + 1} = 0 :: h → 0
> {sin h|h} → 1 :: 앞에서 구한 극한 // The limit found before
> (sin x)′ = sin x × 0 + cos x × 1 = cos x :: 완성 // Done
> cos(x + h) = cos x cos h - sin x sin h → (cos x)′ = -sin x :: 같은 방법으로 // The same way
& 회전목마 위의 비밀 // The secret of the merry-go-round
* 회전목마를 타고 있다가 공을 놓으면 공은 어디로 날아갈까요? 바깥쪽이 아니라 가던 방향, 곧 원에 닿는 접선 방향이에요. // If you let go of a ball on a merry-go-round, where does it fly? Not outwards but straight on, along the tangent.
* 접선은 반지름에서 90° 돌아간 방향이에요. 자리가 (cos, sin)이면 속도는 90° 앞선 (−sin, cos)! 그림 한 장으로 두 공식이 한꺼번에 나와요. // The tangent is the radius turned by 90°. If your place is (cos, sin), your velocity is 90° ahead: (−sin, cos)! One picture gives both formulas.
* 네 번 미분하면 90° × 4 = 360°, 제자리로 돌아와요. sin → cos → −sin → −cos → sin. 이 회전목마는 지금도 스마트폰의 전파와 피아노 줄 속에서 돌고 있어요. // Differentiate four times, 4 × 90° = 360°, and you are back: sin → cos → −sin → −cos → sin. This merry-go-round still turns inside phone signals and piano strings.
# e 의 탄생과 (e^x)′ = e^x // The birth of e and (e^x)′ = e^x
@ etangent
> (1 + {1|1})^1 = 2 :: 이자 100%를 1년에 한 번 // 100% interest, paid once
> (1 + {1|2})^2 = 2.25 :: 50%씩 두 번 // 50%, twice
> (1 + {1|12})^12 = 2.613… :: 매달 // Monthly
> (1 + {1|n})^n → e = 2.718… :: 끝없이 쪼개도 이 수를 넘지 못한다 // However finely split, it never passes this
> {a^(x + h) − a^x|h} = a^x × {a^h − 1|h} :: 이제 미분. a^(x + h) = a^x × a^h 이므로 묶는다 // Now differentiate: a^(x + h) = a^x × a^h
> a = e → {e^h − 1|h} → 1 :: 이 상수가 딱 1이 되는 밑이 e // e is the base that makes this constant 1
> (e^x)′ = e^x × 1 = e^x :: 자기 자신! // Itself!
> a^x = (e^(ln a))^x = e^(x ln a) :: 다른 밑은 e로 바꾸어 쓴다 // Write any base with e
> (a^x)′ = e^(x ln a) × ln a = a^x ln a :: 속의 미분 ln a를 곱한다 // Times the inside derivative ln a
& 욕심쟁이 은행 손님 // The greedy customer
* 1683년 야코프 베르누이는 이런 상상을 했어요. "1년 이자가 100%인 은행이 있다. 이자를 더 자주 나눠 받으면 돈이 얼마나 불어날까?" 매일, 매시간, 매초 받으면 엄청난 부자가 될까요? // In 1683 Jacob Bernoulli imagined a bank paying 100% a year. If interest comes more often, how rich do you get? Daily, hourly, every second: a millionaire?
* 아쉽게도 2.718…배에서 멈춰요! 욕심에도 끝이 있다는 걸 알려 주는 수예요. 뒤에 오일러가 여기에 e라는 이름을 붙이고 소수 열여덟 자리까지 구했어요. // Alas, it stops at 2.718… times! A number that says greed has a limit. Euler later named it e and worked it out to 18 decimals.
* e^x는 "지금 가진 만큼 빠르게 자라는" 함수예요. 세균도, 소문도, 뜨거운 코코아가 식는 것도 모두 e의 언어로 적혀 있답니다. // e^x grows exactly as fast as it is large. Germs, rumours and cooling cocoa are all written in the language of e.
# (ln x)′ = {1|x} // (ln x)′ = {1|x}
> y = ln x :: 구하려는 것은 y′ // We want y′
> e^y = x :: 로그의 뜻으로 거꾸로 쓴다 // Rewrite by the meaning of a log
> (e^y)′ = (x)′ :: 양쪽을 x로 미분한다 // Differentiate both sides in x
> e^y × y′ = 1 :: 합성함수의 미분: y는 x의 함수 // Chain rule: y depends on x
> y′ = {1|e^y} :: e^y로 나눈다 // Divide by e^y
> y′ = {1|x} :: e^y = x 이므로 // Since e^y = x
> log_a x = {ln x|ln a} → (log_a x)′ = {1|x ln a} :: 다른 밑은 상수로 나눌 뿐 // Other bases just divide by a constant
& 넓이가 로그라고? // An area that is a logarithm?
* 1647년 벨기에의 신부 생뱅상은 곡선 y = {1|x} 아래의 넓이를 재다가 이상한 점을 발견했어요. 1부터 2까지의 넓이와 2부터 4까지, 4부터 8까지의 넓이가 모두 똑같았던 거예요! // In 1647 the Belgian priest Saint-Vincent measured areas under y = {1|x} and noticed something odd: from 1 to 2, from 2 to 4 and from 4 to 8 the areas are all the same!
* 가로는 2배씩 늘고 높이는 절반씩 줄어드니 넓이가 같은 거죠. 제자 사라사가 외쳤어요. "곱하면 더해진다… 이건 로그잖아!" // Each piece is twice as wide and half as tall. His student Sarasa cried: multiply and the areas add… these are logarithms!
* 네이피어가 곱셈을 쉽게 하려고 만든 로그가, 곡선 아래의 넓이 속에 처음부터 숨어 있었던 셈이에요. 그래서 "자연"로그라고 불러요. // Napier’s tool for easy multiplication had been hiding under a curve all along. That is why we call it the natural logarithm.
# 합성함수: f′(g(x)) g′(x) // Chain rule: f′(g(x)) g′(x)
@ gears
> y = f(u),  u = g(x) :: 두 단계로 나눈다 // Two stages
> Δu = g(x + h) - g(x) :: x가 h 변할 때 u의 변화 // The change in u when x changes by h
> {Δy|h} = {Δy|Δu} × {Δu|h} :: Δu를 곱하고 나눈다 (Δu ≠ 0 일 때) // Multiply and divide by Δu, when Δu is not 0
> h → 0 → Δu → 0 :: g는 연속이므로 // g is continuous
> {Δy|Δu} → f′(u),  {Δu|h} → g′(x) :: 각각 도함수의 정의 // Each is a derivative
> {dy|dx} = {dy|du} × {du|dx} = f′(g(x)) × g′(x) :: 겉의 빠르기 × 속의 빠르기 // Outer rate × inner rate
> 톱니바퀴: 2배 × 3배 = 6배 || gears: 2 times × 3 times = 6 times :: 빠르기의 배수는 곱해진다 // Rates multiply
& 고대의 톱니바퀴 컴퓨터 // The ancient computer of gears
* 1901년 그리스 바다 밑 난파선에서 녹슨 청동 덩어리가 나왔어요. 2000년도 더 된 것인데 속에 톱니바퀴가 서른 개나 있었죠! // In 1901 a lump of corroded bronze was raised from a wreck off Greece. It was some 2000 years old, and inside were about thirty gear wheels!
* 안티키테라 기계라고 부르는 이것은 손잡이를 돌리면 해와 달의 자리, 일식 날짜를 알려 주는 계산기였어요. 톱니바퀴끼리 빠르기가 곱해지는 원리를 쓴 거예요. // This Antikythera mechanism was a calculator: turn a handle and it showed the Sun, the Moon and eclipse dates. It worked because the rates of gears multiply.
* 1676년 라이프니츠의 노트에 연쇄법칙이 나와요. 그의 기호로 쓰면 {dy|du} × {du|dx} 에서 du가 지워지는 것처럼 보이죠. 톱니바퀴가 맞물리듯 딱! // The chain rule appears in a note by Leibniz in 1676. In his notation du seems to cancel in {dy|du} × {du|dx}, like meshing gears: click!
# 몫의 미분 {f′g − fg′|g²} // Quotient rule {f′g − fg′|g²}
> h = {f|g} :: 몫에 이름을 붙인다 // Name the quotient
> f = h × g :: 곱으로 바꾼다 // Turn it into a product
> f′ = h′g + hg′ :: 곱의 미분법 // Product rule
> h′g = f′ - hg′ :: h′이 있는 것만 남긴다 // Isolate h′
> h′g = f′ - {f|g} × g′ :: h를 되돌린다 // Put h back
> h′g = {f′g − fg′|g} :: 통분한다 // Common denominator
> h′ = {f′g − fg′|g^2} :: g로 한 번 더 나눈다 // Divide by g once more
> f = 1 → ({1|g})′ = {0 × g − 1 × g′|g^2} = -{g′|g^2} :: 분자가 1이면 f′ = 0 // With 1 on top, f′ = 0
& 여섯 쪽짜리 폭탄 // A six-page bombshell
* 1684년 라이프니츠는 여섯 쪽짜리 짧은 논문을 냈어요. 곱과 몫의 규칙이 증명도 없이 툭 적혀 있었고, 인쇄 실수도 있어서 아무도 이해하지 못했대요. // In 1684 Leibniz published a mere six pages. The product and quotient rules stood there without proof, with misprints, and hardly anyone understood.
* 야코프와 요한 베르누이 형제가 "설명이라기보다 수수께끼"라고 투덜대면서도 몇 년 동안 파고들어 드디어 풀어냈어요. // More a riddle than an explanation, the Bernoulli brothers grumbled, but they dug for years and cracked it.
* 요한은 그 비법을 프랑스 귀족 로피탈에게 월급을 받고 가르쳤고, 로피탈은 그것으로 세계 최초의 미적분 교과서를 냈어요. 유명한 "로피탈의 정리"가 사실은 요한의 것이랍니다! // Johann taught the secrets to a French nobleman, l’Hôpital, for a salary, and he turned them into the first calculus textbook. The famous l’Hôpital’s rule is really Johann’s!
# lim {eˣ − 1|x} = 1 // lim {eˣ − 1|x} = 1
> (1 + x)^(1/x) → e :: e의 뜻에서 {1|n} 자리에 x를 쓴 것 // The definition of e with x for {1|n}
> {ln(1 + x)|x} = {1|x} ln(1 + x) :: 나누기를 곱하기로 // Division as multiplication
> = ln (1 + x)^(1/x) :: 앞의 수를 지수로 올린다 // Lift the factor into the power
> → ln e = 1 :: 속이 e로 간다 // The inside goes to e
> t = e^x - 1 → e^x = 1 + t :: 이번에는 새 이름 t // Now a new name, t
> x = ln(1 + t) :: 로그를 씌운다 // Take logs
> {e^x − 1|x} = {t|ln(1 + t)} :: 모두 t로 바꾼다. x → 0 이면 t → 0 // All in t; as x → 0, t → 0
> = 1 ÷ {ln(1 + t)|t} → 1 ÷ 1 = 1 :: 앞에서 구한 극한의 역수 // The reciprocal of the limit above
& 72의 마법 // The magic of 72
* 은행원들에게는 오래된 비법이 있어요. "72를 이자율로 나누면 돈이 2배가 되는 햇수!" 이자 6%면 72 ÷ 6 = 12년. 1494년 파치올리의 책에도 나와요. // Bankers have an old secret: divide 72 by the interest rate to get the years to double your money! At 6%, 72 ÷ 6 = 12 years. It is in Pacioli’s book of 1494.
* 왜 될까요? x가 작으면 ln(1 + x)는 거의 x예요. 그래서 2배가 되는 햇수는 ln 2 ÷ x = 0.69 ÷ x. 나누기 쉬운 수 72를 골라 쓴 거죠! // Why does it work? For small x, ln(1 + x) is almost x, so the time to double is ln 2 ÷ x = 0.69 ÷ x. People chose 72, which is easy to divide!
* 파치올리는 레오나르도 다빈치에게 수학을 가르친 친구이기도 해요. 어려운 극한이 500년 전 장사꾼의 암산 속에 숨어 있었어요. // Pacioli was also the friend who taught Leonardo da Vinci maths. A tricky limit was hiding in merchants’ mental arithmetic 500 years ago.`;

  W.h3u6 = `
# 치환적분은 합성함수 미분을 거꾸로 // Substitution is the chain rule backwards
@ con:0
> F′(t) = f(t) :: F는 f의 부정적분 // F is an antiderivative of f
> (F(g(x)))′ = F′(g(x)) × g′(x) :: 합성함수의 미분 // Chain rule
> = f(g(x))g′(x) :: F′ = f
> ∫ f(g(x))g′(x) dx = F(g(x)) + C :: 거꾸로 읽는다 // Read it backwards
> t = g(x) → F(t) + C = ∫ f(t) dt :: g(x)를 t라고 부른다 // Call g(x) by the name t
> ∫ f(g(x))g′(x) dx = ∫ f(t) dt :: g′(x)dx 자리에 dt가 들어간 셈 // It is as if dt replaced g′(x)dx
> x = a → t = g(a),  x = b → t = g(b) :: 정적분이면 끝도 바꾼다 // For definite integrals change the ends
> t = f(x) → ∫ {f′(x)|f(x)} dx = ∫ {1|t} dt = ln|f(x)| + C :: 분자가 분모의 미분인 경우 // When the top is the derivative of the bottom
& 생각을 대신해 주는 기호 // Symbols that think for you
* 라이프니츠의 꿈은 "생각을 계산으로 바꾸는 언어"였어요. 싸움이 나면 "자, 계산해 봅시다!" 하고 종이를 꺼내면 되는 세상을 꿈꿨지요. // Leibniz dreamed of a language that turns thinking into calculating. When people disagreed they would just say: let us calculate!
* 그가 만든 dx는 정말 그래요. t = x² 이면 dt = 2x dx. 글자를 바꾸기만 하면 저절로 답이 나와요. 깊은 정리가 손끝의 규칙이 된 거죠. // His dx is just that. If t = x² then dt = 2x dx: swap letters and the answer appears. A deep theorem became a rule for the fingertips.
* 라이프니츠는 곱셈까지 하는 톱니바퀴 계산기도 만들었어요. "훌륭한 사람이 계산에 시간을 낭비하는 것은 아깝다"고 말한, 컴퓨터의 할아버지 같은 사람이에요. // He also built a geared machine that could multiply, saying that excellent people should not waste hours on calculation: a grandfather of the computer.
# 부분적분 ∫ uv′ = uv − ∫ u′v // By parts ∫ uv′ = uv − ∫ u′v
@ con:1
> (uv)′ = u′v + uv′ :: 곱의 미분법 // Product rule
> ∫ (uv)′ dx = ∫ u′v dx + ∫ uv′ dx :: 양쪽을 적분한다 // Integrate both sides
> uv = ∫ u′v dx + ∫ uv′ dx :: 미분한 것을 적분하면 원래대로 // Integrating undoes the derivative
> ∫ uv′ dx = uv - ∫ u′v dx :: 하나를 옮긴다 // Move one over
> ∫ xe^x dx: u = x,  v′ = e^x :: 보기 // An example
> = xe^x - ∫ 1 × e^x dx = xe^x - e^x + C :: u′ = 1 이라 쉬워졌다 // Easier, for u′ = 1
& 음악가이자 화가였던 수학자 // Musician, painter, mathematician
* 부분적분을 1715년에 발표한 영국의 테일러는 하프시코드를 연주하고 그림도 잘 그렸어요. 원근법에 관한 책에서 "소실점"이라는 말을 널리 쓰게 한 사람이기도 해요. // Brook Taylor of England, who published integration by parts in 1715, played the harpsichord and painted. His book on perspective also spread the term vanishing point.
* 그의 첫 연구는 현악기의 줄이 떨리는 모습이었어요. 음악 속의 흔들림을 식으로 쓰다가 "테일러 급수"까지 이르렀지요. // His early work was on vibrating strings. Writing the shiver of music in formulas led him to the famous Taylor series.
* 부분적분은 짐을 나눠 드는 기술이에요. "네가 미분을 맡아 줘, 내가 적분을 맡을게." 음악의 이중주처럼요! // Integration by parts is sharing the load: you take the derivative, I take the integral. A duet!
# ∫ {1|x} dx = ln|x| + C // ∫ {1|x} dx = ln|x| + C
> ∫ x^n dx = {x^(n + 1)|n + 1} + C → n = -1 이면 {x^0|0} || ∫ x^n dx = {x^(n + 1)|n + 1} + C → n = -1 gives {x^0|0} :: 0으로 나누게 되어 쓸 수 없다 // Division by 0, so this rule fails
> x > 0 : (ln x)′ = {1|x} :: 이미 아는 미분 // A derivative we know
> x < 0 : ln(−x) :: x가 음수면 −x가 양수 // For negative x, −x is positive
> (ln(−x))′ = {1|−x} × (−1) = {1|x} :: 합성함수의 미분 // Chain rule
> ∣x∣ = x (x > 0),  ∣x∣ = -x (x < 0) :: 두 경우를 한 번에 쓰는 기호 // One sign for both cases
> ∫ {1|x} dx = ln∣x∣ + C :: 완성 // Done
& 빈칸 하나의 비밀 // The secret of one gap
* 17세기 수학자들은 x², x³, √x 아래의 넓이를 모두 구했어요. 그런데 딱 하나, y = {1|x} 만 규칙을 거부했지요. 줄지어 선 수들 사이에 구멍 하나! // Mathematicians of the 17th century could find areas under x², x³ and √x. Just one curve, y = {1|x}, refused the rule: a single hole in the row!
* 페르마도 "이 하나만 빼고"라고 적었어요. 그 구멍에 들어갈 답이 로그였다니, 전혀 다른 동네의 친구가 딱 맞는 퍼즐 조각이었던 거죠. // Fermat too wrote: except this one. And the missing piece was the logarithm, a friend from an entirely different neighbourhood.
* 과학에서도 그래요. 멘델레예프는 주기율표에 빈칸을 남겨 두었고, 뒤에 정말 그 원소들이 발견됐어요. 빈칸은 실패가 아니라 초대장이에요! // Science does this too. Mendeleev left gaps in his periodic table, and the missing elements were found. A gap is not a failure but an invitation!
# 막대를 쌓아 부피 구하기 // Volume from slices
> 입체를 두께 Δx로 얇게 썬다 || cut the solid into slices Δx thick :: 식빵처럼 // Like bread
> 한 장의 부피 ≈ S(x) × Δx || one slice ≈ S(x) × Δx :: 밑넓이 × 높이, S(x)는 단면의 넓이 // Base area × height, where S(x) is the slice’s area
> V ≈ S(x₁)Δx + S(x₂)Δx + … + S(xₙ)Δx :: 모두 더한다 // Add them all
> n → ∞ → Δx → 0 :: 끝없이 얇게 썰면 어림이 정확해진다 // Endlessly thin, the estimate becomes exact
> V = ∫[a, b] S(x) dx :: 정적분의 뜻 // The meaning of an integral
> S(x) = π(f(x))^2 → V = π ∫[a, b] (f(x))^2 dx :: 축을 돌린 입체는 단면이 원 // Spin a curve and the slices are discs
& 비스듬한 동전 더미 // The leaning pile of coins
* 동전을 똑바로 쌓은 탑과 비스듬히 밀어 놓은 탑, 어느 쪽 부피가 클까요? 똑같아요! 동전은 그대로니까요. // A straight pile of coins and a leaning one: which has more volume? Neither! The coins are the same.
* 1635년 갈릴레오의 제자 카발리에리는 이 생각으로 "모든 높이에서 단면의 넓이가 같으면 부피도 같다"고 했어요. 놀랍게도 중국의 조긍은 1100년도 더 전에 같은 말로 공의 부피를 구했지요. // In 1635 Cavalieri, a follower of Galileo, put it so: equal slices at every height mean equal volumes. Remarkably, Zu Geng of China had said the same more than 1100 years earlier to find the volume of a ball.
* 지금 병원의 CT는 몸을 얇은 단면으로 찍어 컴퓨터로 다시 쌓아요. 3D 프린터도 한 겹씩 쌓지요. 모두 카발리에리의 동전 더미랍니다. // Today a CT scanner pictures the body in thin slices and stacks them again, and 3D printers build layer by layer. All of them are Cavalieri’s pile of coins.
# sin, e^x 의 적분과 f(ax + b) // Integrals of sin, e^x and f(ax + b)
> (cos x)′ = -sin x → (−cos x)′ = sin x :: 양쪽에 −1을 곱한다 // Multiply by −1
> ∫ sin x dx = -cos x + C :: 거꾸로 읽는다 // Read it backwards
> (sin x)′ = cos x → ∫ cos x dx = sin x + C :: 같은 방법 // The same way
> (e^x)′ = e^x → ∫ e^x dx = e^x + C :: 자기 자신 // Itself
> F′ = f → (F(ax + b))′ = f(ax + b) × a :: 합성함수라 a가 튀어나온다 // The chain rule brings out an a
> ({1|a}F(ax + b))′ = f(ax + b) :: 미리 a로 나누어 둔다 (a ≠ 0) // Divide by a in advance, a not 0
> ∫ f(ax + b) dx = {1|a}F(ax + b) + C :: 완성 // Done
& 바퀴에 붙은 껌의 길 // The path of gum on a wheel
* 자전거 바퀴에 껌이 붙었어요. 바퀴가 굴러갈 때 껌은 어떤 곡선을 그릴까요? 통통 튀는 아치 모양, 이름은 사이클로이드! // Some gum sticks to a bicycle wheel. What curve does it trace as the wheel rolls? A row of arches called a cycloid!
* 이 아치 아래의 넓이를 두고 17세기 수학자들이 얼마나 다투었는지 "수학자들의 헬레네"라는 별명이 붙었어요. 로베르발은 1630년대에 답을 찾았어요. 바퀴 넓이의 딱 3배! // Mathematicians of the 17th century fought so much over its area that it was nicknamed the Helen of geometers. Roberval found the answer in the 1630s: exactly 3 times the wheel!
* 그 풀이에 바로 sin 곡선 아래의 넓이가 쓰였어요. 파스칼은 이가 몹시 아프던 밤에 사이클로이드를 생각하다 통증을 잊었다는 이야기도 남겼답니다. // The solution used the area under a sine curve. And Pascal, they say, forgot a terrible toothache one night by thinking about the cycloid.`;

  W.h3u7 = `
# 포물선 y² = 4px // Parabola y² = 4px
@ con:0
> 초점 F(p, 0), 준선 x = -p, 곡선 위의 점 P(x, y) || focus F(p, 0), directrix x = -p, a point P(x, y) :: 가운데가 원점이 되게 놓는다 // Placed so the origin is halfway
> PF = √((x − p)^2 + y^2) :: 두 점 사이의 거리 // Distance between two points
> 준선까지의 거리 = ∣x + p∣ || distance to the directrix = ∣x + p∣ :: 가로로 재면 된다 // Measured straight across
> √((x − p)^2 + y^2) = ∣x + p∣ :: 두 거리가 같다: 포물선의 뜻 // Equal distances: the definition
> (x − p)^2 + y^2 = (x + p)^2 :: 양쪽을 제곱한다 // Square both sides
> x^2 - 2px + p^2 + y^2 = x^2 + 2px + p^2 :: 펼친다 // Expand
> -2px + y^2 = 2px :: x²과 p²을 지운다 // Cancel x² and p²
> y^2 = 4px :: 옮긴다 // Move it over
& 거울로 배를 태웠을까 // Did mirrors burn ships?
* 전설에 따르면 아르키메데스는 거대한 오목거울로 햇빛을 모아 쳐들어온 로마 배를 불태웠대요. 진짜였을까요? 요즘 사람들이 여러 번 실험했는데, 움직이는 배를 태우기는 아주 어려웠어요. // Legend says Archimedes burned Roman ships by gathering sunlight with a giant mirror. Really? Modern tests found that burning a moving ship is very hard.
* 하지만 원리는 진짜예요! 포물선 모양 거울은 나란히 온 빛을 초점 한 점에 모아요. 초점을 영어로 focus라 하는데, 라틴어로 "난로"라는 뜻이에요. 케플러가 이름 붙였죠. // But the principle is real! A parabolic mirror sends parallel rays to one point, the focus, a word Kepler took from the Latin for hearth.
* 거꾸로 초점에 전구를 놓으면 빛이 곧게 나가요. 손전등, 자동차 전조등, 위성 안테나가 모두 포물선의 자손이에요. // Turn it round: a bulb at the focus sends out a straight beam. Torches, headlights and satellite dishes are all children of the parabola.
# 타원과 c² = a² − b² // Ellipse and c² = a² − b²
@ ellipse
> PF + PF′ = 2a :: 실의 길이가 일정하다: 타원의 뜻 // The string has constant length: the definition
> P가 (0, b)일 때 PF = PF′ = a || at P(0, b): PF = PF′ = a :: 양쪽이 똑같으니 반씩 // By symmetry, half each
> b^2 + c^2 = a^2 → c^2 = a^2 - b^2 :: 직각삼각형에서 피타고라스 정리 // Pythagoras’ theorem
> √((x − c)^2 + y^2) = 2a - √((x + c)^2 + y^2) :: 이제 식. 거리로 쓰고 하나를 옮긴다 // Now the equation: write distances, move one over
> (x − c)^2 + y^2 = 4a^2 - 4a√((x + c)^2 + y^2) + (x + c)^2 + y^2 :: 제곱한다 // Square
> 4a√((x + c)^2 + y^2) = 4a^2 + 4cx :: (x + c)² − (x − c)² = 4cx
> a^2((x + c)^2 + y^2) = (a^2 + cx)^2 :: 4로 나누고 다시 제곱한다 // Divide by 4 and square again
> a^2x^2 + 2a^2cx + a^2c^2 + a^2y^2 = a^4 + 2a^2cx + c^2x^2 :: 펼친다 // Expand
> (a^2 − c^2)x^2 + a^2y^2 = a^2(a^2 − c^2) :: 2a²cx를 지우고 모은다 // Cancel 2a²cx and collect
> b^2x^2 + a^2y^2 = a^2b^2 :: a² − c² = b²
> {x^2|a^2} + {y^2|b^2} = 1 :: a²b²으로 나눈다 // Divide by a²b²
& 8분의 차이가 우주를 바꾸다 // Eight minutes that changed the universe
* 케플러는 화성이 원을 돈다고 믿고 몇 년을 계산했어요. 그런데 관측과 겨우 8분(각도로 0.13°) 어긋났지요. 보통 사람이면 "이쯤이야" 했을 거예요. // Kepler believed Mars moved in a circle and calculated for years. The result missed the observations by just 8 minutes of arc, 0.13°. Most people would have shrugged.
* 케플러는 그 작은 차이를 무시하지 않았어요. 모두 버리고 다시 시작해, 1609년 드디어 외쳤죠. "행성은 타원을 돈다. 해는 그 초점에 있다!" // Kepler would not ignore it. He threw everything away, began again, and in 1609 announced: planets move on ellipses with the Sun at a focus!
* 2000년 전 아폴로니우스가 아무 쓸모없이 재미로 연구한 타원이 하늘의 길이었던 거예요. "이걸 배워서 어디에 써요?"라는 질문의 멋진 대답이죠. // The ellipse that Apollonius studied for pure fun some 1800 years earlier turned out to be the road of the heavens. A splendid answer to “what is this good for?”
# 쌍곡선의 점근선 y = ±{b|a}x // Asymptotes y = ±{b|a}x
@ con:1
> {x^2|a^2} - {y^2|b^2} = 1 :: 쌍곡선의 식 // The hyperbola
> {y^2|b^2} = {x^2|a^2} - 1 :: y가 있는 것을 남긴다 // Isolate the y-term
> y^2 = {b^2|a^2}x^2 - b^2 :: b²을 곱한다 // Multiply by b²
> {y^2|x^2} = {b^2|a^2} - {b^2|x^2} :: x²으로 나눈다 // Divide by x²
> ∣x∣ → ∞ → {b^2|x^2} → 0 :: 분모가 끝없이 커진다 // The bottom grows for ever
> {y|x} → ±{b|a} :: 제곱근. 멀리 가면 기울기가 ±{b|a} // Take roots: far away the slope is ±{b|a}
> {b|a}x - {b|a}√(x^2 − a^2) = {b|a} × {a^2|x + √(x^2 − a^2)} → 0 :: 직선과 곡선의 틈도 0으로 간다 (유리화) // The gap itself goes to 0, by rationalizing
> ∣PF − PF′∣ = 2a → c^2 = a^2 + b^2 :: 타원처럼 두 번 제곱해 정리하면 c² − a² = b² // Square twice as for the ellipse: c² − a² = b²
& 배를 구한 두 개의 신호 // Two signals that saved ships
* 안개 낀 바다, 별도 등대도 보이지 않아요. 제2차 세계대전 때 배들은 라디오 신호로 자기 자리를 찾았어요. // Fog at sea, no stars, no lighthouse. In the Second World War ships found their place by radio.
* 두 송신소에서 동시에 보낸 신호가 조금 다른 시각에 도착하면 "두 곳까지의 거리의 차"를 알 수 있죠. 그 차가 일정한 점들이 쌍곡선! 두 쌍의 송신소로 쌍곡선 두 개를 그리면 만나는 곳이 바로 배의 자리예요. // Signals sent together from two stations arrive at slightly different times, giving the difference of distances. Points with that difference form a hyperbola! Two pairs of stations give two hyperbolas, and the ship is where they cross.
* 로란이라는 이 방식은 GPS가 나오기 전까지 수십 년 동안 쓰였어요. 밤에 벽에 바짝 세운 스탠드의 빛 가장자리도 쌍곡선이니 오늘 밤 찾아보세요! // This system, LORAN, served for decades before GPS. The edge of the light a lampshade throws on a wall is a hyperbola too; look tonight!
# 접선 y₁y = 2p(x + x₁) // Tangent y₁y = 2p(x + x₁)
> y^2 = 4px → 2y × y′ = 4p :: 양쪽을 x로 미분한다 (음함수) // Differentiate both sides in x
> y′ = {2p|y} :: 2y로 나눈다 // Divide by 2y
> 점 (x₁, y₁)에서 기울기 {2p|y₁} || slope at (x₁, y₁): {2p|y₁} :: y₁ ≠ 0 일 때 // For y₁ not 0
> y - y₁ = {2p|y₁}(x - x₁) :: 한 점과 기울기로 직선을 쓴다 // Point and slope give the line
> y₁y - y₁^2 = 2p(x - x₁) :: y₁을 곱한다 // Multiply by y₁
> y₁y - 4px₁ = 2px - 2px₁ :: 접점이 곡선 위에 있으므로 y₁² = 4px₁ // The point is on the curve: y₁² = 4px₁
> y₁y = 2px + 2px₁ = 2p(x + x₁) :: 옮겨 묶는다 // Move over and factor
> (0, 0)에서는 0 = 2px → x = 0 || at (0, 0): 0 = 2px → x = 0 :: 꼭짓점의 접선은 y축이라 공식이 그대로 맞다 // The tangent at the vertex is the y-axis: still right
& 접시가 모든 소리를 모으는 까닭 // Why the dish gathers every whisper
* 큰 과학관에 가면 마주 보는 커다란 접시 두 개가 있어요. 한쪽 초점에서 속삭이면 수십 미터 떨어진 친구가 또렷이 들어요! // In a big science museum two huge dishes face each other. Whisper at one focus and a friend dozens of metres away hears you clearly!
* 비밀은 접선이에요. 소리는 접시에 닿은 점의 접선을 거울 삼아 튀는데, 포물선의 접선은 "초점으로 가는 길"과 "축과 나란한 길"의 딱 가운데를 지나거든요. // The secret is the tangent. Sound bounces off the tangent as off a mirror, and a parabola’s tangent exactly halves the angle between the way to the focus and the way along the axis.
* 우주에서 오는 희미한 전파를 모으는 전파망원경도 같아요. 별빛 하나하나가 접선의 공식을 지키며 초점으로 달려가요. // Radio telescopes gather faint signals from space the same way, every ray obeying the tangent formula on its way to the focus.
# 타원의 접선 {x₁x|a²} + {y₁y|b²} = 1 // Tangent to an ellipse
> {x^2|a^2} + {y^2|b^2} = 1 → {2x|a^2} + {2y y′|b^2} = 0 :: 양쪽을 x로 미분 // Differentiate both sides in x
> {2y y′|b^2} = -{2x|a^2} :: 옮긴다 // Move over
> y′ = -{b^2 x|a^2 y} :: y′만 남긴다 // Isolate y′
> y - y₁ = -{b^2 x₁|a^2 y₁}(x - x₁) :: 점 (x₁, y₁)을 지나는 직선 // The line through (x₁, y₁)
> {y₁(y − y₁)|b^2} = -{x₁(x − x₁)|a^2} :: 양쪽에 {y₁|b²} 을 곱한다 // Multiply both sides by {y₁|b²}
> {x₁x − x₁^2|a^2} + {y₁y − y₁^2|b^2} = 0 :: 모아서 펼친다 // Collect and expand
> {x₁x|a^2} + {y₁y|b^2} = {x₁^2|a^2} + {y₁^2|b^2} :: 제곱인 것을 오른쪽으로 // Squares to the right
> {x₁x|a^2} + {y₁y|b^2} = 1 :: 접점이 타원 위에 있으므로 오른쪽이 1 // The point is on the ellipse, so the right side is 1
& 속삭이는 방 // The whispering gallery
* 미국 국회의사당의 옛 회의실에는 이상한 자리가 있어요. 한 곳에서 속삭이면 방 건너편의 정해진 자리에서만 또렷이 들린대요. 정치인들의 비밀이 새어 나갔다는 이야기도 전해져요! // An old chamber of the US Capitol has an odd spot: whisper there and you are heard clearly at one place across the room. They say politicians’ secrets leaked that way!
* 천장이 타원처럼 둥글면 한 초점에서 나온 소리가 어디에 부딪히든 접선에서 튕겨 다른 초점으로 모이거든요. 지나온 거리도 모두 2a로 같아서 동시에 도착해요. // Under an elliptical ceiling, sound from one focus bounces off the tangent to the other focus wherever it hits. All paths are 2a long, so it all arrives together.
* 병원에서는 이 성질로 몸을 자르지 않고 몸속의 돌을 깨요. 한 초점에서 만든 충격파가 다른 초점에 놓인 돌에 딱 모이는 거예요. // Hospitals use this to break kidney stones without cutting: a shock made at one focus gathers exactly on the stone at the other.`;

  W.h3u8 = `
# 정사영 S′ = S cos θ // Projection S′ = S cos θ
@ con:0
> 기운 직사각형: 접히는 선과 나란한 변 a, 기운 변 l || a tilted rectangle: side a along the fold, tilted side l :: 가장 간단한 모양부터 // Start with the simplest shape
> a → a :: 기울지 않아 그림자도 같은 길이 // Not tilted: its shadow is as long
> l → l cos θ :: 빗변 l의 그림자는 직각삼각형의 밑변 // The shadow of the hypotenuse l is the base
> S′ = a × l cos θ = (al) cos θ = S cos θ :: 직사각형은 증명 끝 // Done for rectangles
> 다른 도형 → 가는 직사각형 띠로 자른다 || any other shape → cut it into thin rectangular strips :: 띠마다 cos θ 배 // Every strip shrinks by cos θ
> S₁cos θ + S₂cos θ + … = (S₁ + S₂ + …)cos θ :: cos θ로 묶는다 // Take out cos θ
> S′ = S cos θ :: 어떤 모양이든 성립한다 // True for every shape
& 군사 비밀이 된 그림 그리기 // Drawings that became a military secret
* 1760년대 프랑스의 스무 살도 안 된 청년 몽주는 요새를 설계하는 숙제를 받았어요. 모두 산더미 같은 계산을 하는데, 몽주는 위에서 본 그림과 앞에서 본 그림만으로 순식간에 풀었지요. // In the 1760s Monge of France, still in his teens, was given a fortress to design. Others did mountains of sums; he solved it in no time with just a top view and a front view.
* 선생님은 "계산도 안 하고 답이 나올 리 없다"며 쳐다보지도 않았대요. 하지만 답은 맞았고, 군대는 이 방법을 나라의 비밀로 삼았어요. // Impossible without calculating! said his teacher, refusing at first to look. But it was right, and the army kept the method a state secret.
* 지금 건물, 자동차, 장난감 블록 설명서까지 모두 이 정사영으로 그려요. 3차원을 2차원에 담는 마법이죠. // Buildings, cars, even toy-brick instructions are now drawn with projections: the magic of putting three dimensions into two.
# 공간에서의 거리 // Distance in space
@ box
> A(x₁, y₁, z₁),  B(x₂, y₂, z₂) :: 두 점을 마주 보는 꼭짓점으로 하는 상자를 그린다 // Draw the box with A and B at opposite corners
> Δx = x₂ - x₁,  Δy = y₂ - y₁,  Δz = z₂ - z₁ :: 상자의 가로, 세로, 높이 // The box’s length, width and height
> e^2 = Δx^2 + Δy^2 :: 바닥의 대각선 e. 피타고라스 정리 // The floor diagonal e, by Pythagoras
> 높이 Δz ⊥ 바닥 → Δz ⊥ e || height Δz ⊥ floor → Δz ⊥ e :: 바닥에 수직이면 바닥의 모든 직선에 수직 // Perpendicular to the floor, so to every line in it
> d^2 = e^2 + Δz^2 :: 세워진 직각삼각형에서 한 번 더 // Pythagoras again, standing up
> d^2 = Δx^2 + Δy^2 + Δz^2 :: 첫 식을 넣는다 // Put in the first
> d = √(Δx^2 + Δy^2 + Δz^2) :: 제곱근 // The root
> (x − a)^2 + (y − b)^2 + (z − c)^2 = r^2 :: 중심에서의 거리가 늘 r이면 구 // Always r from the centre: a sphere
& 천장의 파리 // The fly on the ceiling
* 데카르트는 몸이 약해 늦게까지 침대에 누워 있는 습관이 있었어요. 전설에 따르면 천장을 기어가는 파리를 보다가 "벽에서의 거리 두 개면 파리의 자리를 말할 수 있다!"고 깨달았대요. // Descartes was frail and used to lie in bed late. Legend says he watched a fly crawl on the ceiling and realized that two distances from the walls tell its place!
* 그럼 파리가 천장을 떠나 날아오르면? 수가 하나 더 필요하죠. 이 셋째 좌표를 본격적으로 쓴 것은 18세기의 클레로와 오일러예요. 클레로는 열두 살 무렵에 학술원에서 논문을 발표하고 열여덟에 공간 곡선 책을 낸 소년이었어요. // And if the fly takes off? One more number. Clairaut and Euler put the third coordinate to full use in the 18th century. Clairaut had read a paper to the Academy at about 12 and published a book on curves in space at 18.
* 지금 게임 속 캐릭터의 총알이 맞았는지, 드론이 벽에 부딪힐지, 모두 이 거리 공식으로 1초에 수백만 번 계산해요. // Did the ball hit the goal in your game? Will the drone hit the wall? This formula decides, millions of times a second.
# 삼수선의 정리 // Three perpendiculars theorem
@ perp3
> PO ⊥ α :: P에서 바닥으로 똑바로 내린다 // Straight down from P to the floor
> l은 α 위에 있다 → PO ⊥ l || l lies in α → PO ⊥ l :: 평면에 수직이면 그 위의 모든 직선에 수직 // Perpendicular to the plane, so to every line in it
> OH ⊥ l :: 바닥에서 직선까지 수직으로 간다 // Across the floor, at right angles to the line
> l은 PO와도 OH와도 수직 || l is perpendicular to both PO and OH :: PO와 OH는 O에서 만난다 // They cross at O
> l ⊥ (평면 POH) || l ⊥ plane POH :: 만나는 두 직선에 수직이면 평면에 수직 // Two crossing lines are enough
> PH는 평면 POH 위에 있다 → PH ⊥ l || PH lies in plane POH → PH ⊥ l :: 다시 첫 원리 // The first principle again
> PH^2 = PO^2 + OH^2 :: 삼각형 POH는 O에서 직각 // Triangle POH has a right angle at O
& 왕에게 "왕도는 없다" // No royal road
* 이집트의 왕 프톨레마이오스가 유클리드에게 물었어요. "원론은 너무 길구나. 더 쉬운 길은 없느냐?" 유클리드가 대답했대요. "기하학에는 왕도가 없습니다." // King Ptolemy of Egypt asked Euclid for a shorter way than the Elements. There is no royal road to geometry, Euclid is said to have replied.
* 그 "원론"의 11권이 바로 공간의 기하예요. 평면에 수직인 직선은 무엇인가부터 차근차근 시작해, 13권에서 정다면체 다섯 개로 멋지게 끝나지요. // Book XI of those Elements is the geometry of space. It starts patiently with what it means to be perpendicular to a plane, and Book XIII ends in style with the five regular solids.
* 삼수선의 정리는 이슬람의 천문학자들이 별의 높이를 재며 요긴하게 썼어요. 드론에서 길까지, 지붕에서 처마까지 가장 짧은 거리를 찾을 때 지금도 그대로 써요. // Islamic astronomers put the three perpendiculars to work in measuring the heavens. We use it still for the shortest way from a drone to a road or from a roof to its eaves.`;

  W.h3u9 = `
# 벡터의 덧셈 // Adding vectors
@ con:0
> a = (a₁, a₂) :: 오른쪽으로 a₁, 위로 a₂ 걷는다 // Walk a₁ right and a₂ up
> 이어서 b = (b₁, b₂) || then b = (b₁, b₂) :: 도착한 곳에서 b만큼 더 걷는다 // From there walk b
> 오른쪽으로 모두 a₁ + b₁ || right in all: a₁ + b₁ :: 가로끼리 더한다 // Across with across
> 위로 모두 a₂ + b₂ || up in all: a₂ + b₂ :: 세로끼리 더한다 // Up with up
> a + b = (a₁ + b₁, a₂ + b₂) :: 처음에서 끝까지의 화살표 // The arrow from start to end
> b + a = (b₁ + a₁, b₂ + a₂) = a + b :: 순서를 바꾸어도 같은 곳에 도착: 평행사변형 // Either order ends at the same place: a parallelogram
& 다리에 새긴 낙서 // Graffiti on a bridge
* 1843년 10월, 아일랜드의 해밀턴은 아내와 운하를 따라 걷고 있었어요. 15년 동안 풀지 못한 문제의 답이 번개처럼 떠올랐죠! 종이가 없어서 칼로 다리의 돌에 식을 새겼대요. // In October 1843 Hamilton of Ireland was walking along a canal with his wife when, after 15 years of trying, the answer flashed upon him! Having no paper, it is said, he carved it into a bridge with his knife.
* 공간의 회전을 나타내는 사원수였어요. 그 안에서 "벡터"라는 말이 태어났죠. 라틴어로 "나르는 것"이라는 뜻이에요. 점 A를 점 B로 날라 주니까요. // It was the quaternions, for turning things in space. From them came the word vector, Latin for carrier: it carries point A to point B.
* 화살표로 힘을 더하는 것은 뉴턴의 "프린키피아"(1687)에도 나와요. 그리고 해밀턴의 사원수는 지금 게임과 우주선이 방향을 돌리는 데 쓰인답니다! // Adding forces by arrows is in Newton’s Principia of 1687. And Hamilton’s quaternions now turn game characters and spacecraft!
# a·b = ∣a∣∣b∣cos θ = a₁b₁ + a₂b₂ // a·b = ∣a∣∣b∣cos θ = a₁b₁ + a₂b₂
@ dot
> 세 변 ∣a∣, ∣b∣, ∣a - b∣ 인 삼각형 || a triangle with sides ∣a∣, ∣b∣, ∣a - b∣ :: 두 화살표의 끝을 잇는다 // Join the arrow tips
> ∣a - b∣^2 = ∣a∣^2 + ∣b∣^2 - 2∣a∣∣b∣cos θ :: 코사인법칙 // Law of cosines
> ∣a - b∣^2 = (a₁ − b₁)^2 + (a₂ − b₂)^2 :: 같은 것을 성분으로 쓴다 // The same in components
> = a₁^2 - 2a₁b₁ + b₁^2 + a₂^2 - 2a₂b₂ + b₂^2 :: 펼친다 // Expand
> = ∣a∣^2 + ∣b∣^2 - 2(a₁b₁ + a₂b₂) :: a₁² + a₂² = ∣a∣², b₁² + b₂² = ∣b∣²
> -2∣a∣∣b∣cos θ = -2(a₁b₁ + a₂b₂) :: 두 식을 견주어 같은 것을 지운다 // Compare and cancel
> ∣a∣∣b∣cos θ = a₁b₁ + a₂b₂ :: −2로 나눈다 // Divide by −2
> θ = 90° → a·b = 0 :: cos 90° = 0. 수직을 알아내는 방법 // The test for right angles
& 독학한 전신 기사 // The self-taught telegraph operator
* 영국의 헤비사이드는 가난해서 열여섯에 학교를 그만두고 전신 기사가 되었어요. 혼자 책으로 공부하다 맥스웰의 어려운 전기 이론을 만났지요. // Heaviside of England was poor, left school at 16 and became a telegraph operator. Studying alone, he met Maxwell’s difficult theory of electricity.
* 스무 개나 되던 방정식을 그는 벡터와 내적으로 단 네 줄로 줄였어요! 같은 때 미국의 기브스도 학생들을 위해 벡터를 정리했고, 가운뎃점 a·b도 그때 퍼졌어요. // Its twenty or so equations he shrank to just four lines, using vectors and dot products! At the same time Gibbs in America tidied vectors for students, and the dot in a·b spread.
* 지금 음악 앱이 "이 노래와 비슷한 노래"를 고를 때도 내적을 써요. 노래를 벡터로 바꾸어 방향이 비슷한지 보는 거죠. 여러분의 취향도 화살표랍니다! // When an app suggests a similar song it uses dot products: songs become vectors, and it checks whether they point the same way. Your taste is an arrow too!
# 직선 n·(p − a) = 0 // Line n·(p − a) = 0
> 직선 위의 고정된 점 A, 움직이는 점 P || a fixed point A and a moving point P on the line :: 위치벡터를 a, p라 한다 // With position vectors a and p
> AP = p - a :: 도착 − 출발. 이 화살표는 직선을 따라 눕는다 // End − start: it lies along the line
> n ⊥ AP :: n은 직선에 수직인 화살표(법선벡터) // n is an arrow at right angles to the line, a normal
> n·(p - a) = 0 :: 수직이면 내적이 0 // Perpendicular means dot product 0
> (n₁, n₂)·(x - x₁, y - y₁) = 0 :: 성분으로 쓴다 // In components
> n₁(x - x₁) + n₂(y - y₁) = 0 :: 내적을 계산한다 // Work out the dot product
> n₁x + n₂y = n₁x₁ + n₂y₁ :: 오른쪽은 수: 익숙한 직선의 식! // The right side is a number: a familiar line!
> ax + by = c → 법선벡터 (a, b) || ax + by = c → normal (a, b) :: 거꾸로 읽으면 계수가 곧 수직 방향 // Read backwards, the coefficients are the perpendicular direction
& 게임 속 빛의 비밀 // The secret of light in games
* 1995년 "토이 스토리"는 처음부터 끝까지 컴퓨터로 그린 첫 장편 영화예요. 우디의 볼이 빛나는 까닭이 바로 법선벡터! // Toy Story of 1995 was the first feature film made entirely by computer. What makes Woody’s cheeks shine? Normal vectors!
* 컴퓨터는 표면의 조각마다 법선 n을 세우고 빛의 방향과 내적을 구해요. 값이 크면 밝게, 0이면 어둡게. 1초에 수십억 번이나요. // For each patch of surface the computer stands up a normal n and takes its dot product with the light. Large means bright, 0 means dark, billions of times a second.
* 아침 해가 약하고 한낮 해가 뜨거운 까닭도 같아요. 땅의 법선과 햇빛이 나란할수록 내적이 커지거든요. 계절도 내적이 만든답니다! // It is also why the morning sun is weak and noon is hot: the closer the ground’s normal is to the sunlight, the larger the dot product. Even the seasons come from it!
# 벡터의 크기 // Length of a vector
> a = (a₁, a₂) :: 옆으로 a₁, 위로 a₂ // a₁ across, a₂ up
> 두 걸음은 직각 || the two steps make a right angle :: 가로와 세로이므로 // One across, one up
> ∣a∣^2 = a₁^2 + a₂^2 :: 피타고라스 정리 // Pythagoras’ theorem
> ∣a∣ = √(a₁^2 + a₂^2) :: 제곱근 // The root
> ∣ka∣ = √((ka₁)^2 + (ka₂)^2) = √(k^2(a₁^2 + a₂^2)) :: k배 한 벡터의 크기 // The size of a multiple
> = ∣k∣∣a∣ :: √(k²) = ∣k∣. 음수배여도 크기는 양수 // √(k²) = ∣k∣, so sizes stay positive
> {1|∣a∣}a 의 크기 = {1|∣a∣} × ∣a∣ = 1 || size of {1|∣a∣}a = {1|∣a∣} × ∣a∣ = 1 :: 단위벡터 // A unit vector
> AB = OB - OA = (b₁ - a₁, b₂ - a₂) :: A에서 O로 돌아갔다가 B로 간다 // From A back to O, then to B
& 바람과 싸우는 비행기 // A plane against the wind
* 1927년 린드버그는 혼자 33시간 넘게 날아 대서양을 건넜어요. GPS도, 친구도 없이 나침반과 시계만으로요! // In 1927 Lindbergh flew alone across the Atlantic for over 33 hours, with no GPS and no company, just a compass and a clock!
* 비행기의 속도 벡터에 바람의 벡터를 더해야 진짜 가는 방향이 나와요. 옆바람을 무시하면 파리 대신 엉뚱한 바다에 도착하죠. 그는 파도의 모양을 보고 바람을 어림했어요. // Your true path is the plane’s velocity plus the wind’s. Ignore a side wind and you reach empty sea instead of Paris. He judged the wind by looking at the waves.
* 요즘 비행기도 서울에서 미국으로 갈 때는 제트기류라는 빠른 바람을 등에 업어 훨씬 빨리 가요. 올 때는 바람을 거슬러 몇 시간이나 더 걸리죠. 벡터의 덧셈이 비행기 표에 적혀 있는 셈이에요! // Flying from Seoul to America, planes ride a fast wind, the jet stream; coming back takes a good deal longer. Vector addition is printed right there on your ticket!`;
})(typeof window !== 'undefined' ? window : globalThis);
