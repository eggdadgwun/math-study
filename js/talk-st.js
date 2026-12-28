/* AP Statistics 핵심 정리 음성 설명 대본 */
(function (G) {
  const W = G.MS.talkText = G.MS.talkText || {};
  W.st1 = `
# 모집단과 표본
: 국이 짠지 알려고 냄비를 다 마시지는 않죠. 한 숟갈이면 돼요. 냄비 전체가 모집단, 한 숟갈이 표본입니다. // You do not drink the whole pot to see if soup is salty. One spoon will do. The pot is the population, the spoon is the sample.
$ 1200명   →   80명 || 1200 people   →   80 people :: 학생 1200명의 생각이 궁금해서 80명에게 물었다면, 모집단은 1200명 전체, 표본은 80명이에요. // If you ask 80 of 1200 students, the population is all 1200 and the sample is the 80.
: 이제 수에도 이름을 붙여요. 모집단의 진짜 값은 모수, 표본에서 계산한 값은 통계량입니다. // Numbers get names too. The true value for the population is a parameter; the value from the sample is a statistic.
$ 모수: p, μ, σ      통계량: p̂, x̄, s || parameters: p, μ, σ      statistics: p̂, x̄, s :: 그래서 기호도 다르게 써요. 모자나 막대가 붙어 있으면 표본에서 나온 것입니다. // So they have different symbols. A hat or a bar means it came from the sample.
? 80명 중 48명이 급식에 만족한다면, 0.6은 모수일까요 통계량일까요? // If 48 of the 80 like the lunch, is 0.6 a parameter or a statistic?
$ p̂ = {48|80} = 0.6 :: 통계량이에요. 80명에서 나왔으니까요. 1200명 전체의 비율은 아직 아무도 모릅니다. // A statistic, since it came from the 80. Nobody knows the proportion for all 1200 yet.
: 다른 80명을 뽑으면 0.58이 될 수도, 0.63이 될 수도 있어요. 통계량은 뽑을 때마다 흔들리고, 모수는 가만히 있습니다. // Another 80 might give 0.58 or 0.63. Statistics wobble from sample to sample; the parameter stays still.
: 모집단을 말할 때는 "80명의 학생"이 아니라 "이 학교의 모든 학생"처럼 알고 싶은 전체를 또렷이 쓰세요. 답안에서 자주 점수를 잃는 곳이에요. // When you name the population, say clearly whom you want to know about, such as "all students at this school". Answers often lose points here.
: 전부를 조사하면 전수조사예요. 정확하지만 시간과 돈이 많이 들고, 과자의 맛처럼 검사하면 없어지는 것은 할 수도 없습니다. // Asking everyone is a census. It is costly, and impossible when testing destroys the item, like tasting cookies.
: 표본의 통계량으로 모집단의 모수를 짐작한다. // Use the sample's statistic to estimate the population's parameter.
# 무작위로 뽑는 네 가지 방법
: 국을 젓지 않고 위에서만 뜨면 맛을 잘못 알 수 있어요. 잘 젓는 것이 바로 무작위입니다. 젓는 방법이 네 가지 있어요. // Skim the top without stirring and you misjudge the soup. Stirring well is randomness, and there are four ways.
: 첫째, 단순무작위. 모두의 이름을 모자에 넣고 뽑아요. 어떤 묶음이든 뽑힐 기회가 똑같습니다. // First, simple random: all names in a hat. Every possible group is equally likely.
: 둘째, 층화. 학년처럼 비슷한 사람끼리 먼저 나누고, 모든 학년에서 조금씩 뽑아요. // Second, stratified: split into similar groups, such as grades, and draw some from every one.
$ 9학년 20 + 10학년 20 + 11학년 20 + 12학년 20 = 80 || Gr 9: 20 + Gr 10: 20 + Gr 11: 20 + Gr 12: 20 = 80 :: 이렇게 하면 어느 학년도 빠지지 않아요. 그래서 결과가 덜 흔들립니다. // No grade is left out, so results wobble less.
: 셋째, 군집. 교실처럼 작은 덩어리로 나누고, 덩어리 몇 개를 무작위로 골라 그 안의 모두에게 물어요. // Third, cluster: split into small clumps such as homerooms, pick a few at random, and ask everyone inside.
? 층화와 군집은 둘 다 나누는데, 무엇이 다를까요? // Both split people up. What is the difference?
$ 층화: 모든 층에서 일부      군집: 일부 덩어리에서 모두 || stratified: some from all      cluster: all from some :: 층화는 모두에서 조금, 군집은 조금에서 모두예요. 이 한 줄이 시험에 꼭 나옵니다. // Stratified takes some from all; cluster takes all from some. That line is always on the test.
: 넷째, 계통. 무작위로 한 곳에서 시작해 열 번째마다 한 명씩 뽑아요. 쉽지만 순서에 되풀이되는 무늬가 있으면 위험합니다. // Fourth, systematic: start at random, then take every tenth person. Easy, but risky if the order has a repeating pattern.
: 층은 안이 서로 비슷할수록 좋고, 군집은 하나하나가 학교 전체를 닮을수록 좋아요. 정반대죠. // Strata work best when alike inside; clusters work best when each looks like the whole school. Exact opposites.
: 층화는 모두에서 조금, 군집은 조금에서 모두. // Stratified, some from all; cluster, all from some.
# 편향
: 체중계가 늘 2킬로그램 무겁게 나온다면, 백 번 재서 평균을 내도 여전히 2킬로그램 틀려요. 이렇게 한쪽으로 치우친 것이 편향입니다. // If a scale always reads two kilograms heavy, averaging a hundred readings is still two off. That is bias.
: 방송에서 "의견이 있으면 전화 주세요" 했더니 5천 명이 전화했어요. // A show says "call us with your opinion", and five thousand people call.
? 5천 명이나 되니 믿을 만할까요? // Five thousand is a lot. Can we trust it?
: 아니에요. 화가 났거나 아주 좋아하는 사람만 전화하죠. 이것이 자발적 응답 편향입니다. 만 명이 되어도 똑같이 치우쳐요. // No. Only people with strong feelings call. This is voluntary response bias, and ten thousand calls would be just as slanted.
$ 큰 표본 ≠ 좋은 표본 || large sample ≠ good sample :: 사람을 늘리면 흔들림은 줄지만 치우침은 그대로예요. // More people reduce the wobble, not the slant.
: 다른 편향도 있어요. 집 전화로만 조사하면 집 전화가 없는 젊은 사람이 빠지죠. 처음부터 뽑힐 수 없는 사람이 있는 것입니다. // Another kind: survey only landlines and young people are missed. Some people never had a chance to be chosen.
: 뽑혔는데 대답하지 않는 것은 무응답 편향. 바쁜 사람들의 생각이 빠질 수 있어요. // Chosen people who do not answer cause nonresponse bias. Busy people's views may be missing.
: 묻는 말도 중요해요. "건강에 나쁜 탄산음료를 금지할까요?"라고 물으면 답이 이미 정해져 있는 셈이죠. // Wording matters too. "Should we ban unhealthy soda?" already pushes the answer.
$ 누가 빠졌나   →   결과가 커질까 작아질까 || who is missing   →   too high or too low? :: 답안에는 편향이 있다고만 쓰지 말고, 그래서 결과가 진짜보다 커지는지 작아지는지까지 쓰세요. // In your answer, do not just say "biased". Say whether the result will be too high or too low, and why.
: 편향은 방법의 잘못, 표본을 키워도 사라지지 않는다. // Bias is a fault of the method, and size does not cure it.
# 좋은 실험의 조건
: 감기약을 먹고 일주일 만에 나았어요. 약 덕분일까요? 안 먹어도 일주일이면 나았을지 몰라요. 그래서 비교가 필요합니다. // You took medicine and recovered in a week. Was it the medicine? You might have recovered anyway. That is why we compare.
: 첫째, 비교. 약을 먹은 집단과 먹지 않은 집단을 나란히 두어요. // First, comparison: one group with the medicine, one without.
? 원하는 사람에게 약을 주고, 나머지와 비교하면 될까요? // Can we give it to those who want it and compare with the rest?
: 안 돼요. 약을 원하는 사람은 더 아프거나 건강에 관심이 많을 수 있죠. 약의 효과인지 원래 다른 것인지 가릴 수 없습니다. 이렇게 뒤섞인 것을 교란이라고 해요. // No. Those who want it may be sicker or more careful. We cannot separate the medicine from those differences. That mix-up is called confounding.
$ 60명   →   제비   →   30 | 30 || 60 people   →   random   →   30 | 30 :: 둘째, 무작위 배정. 제비로 나누면 아픈 정도도 성격도 양쪽에 골고루 섞여요. 우리가 모르는 차이까지도요. // Second, random assignment. Drawing lots spreads every difference evenly, even ones we do not know about.
: 셋째, 충분히 여러 명에게. 두 명만 비교하면 우연인지 알 수 없습니다. // Third, enough people. With two people, it could be chance.
: 넷째, 다른 조건은 똑같이. 한쪽만 따뜻한 방에 있으면 안 되겠죠. // Fourth, keep everything else the same.
: 약을 안 받는 쪽에도 똑같이 생긴 가짜 약을 줘요. 먹었다는 기분만으로 나아지는 위약 효과까지 똑같이 만들려는 거예요. 누가 진짜인지 환자도 의사도 모르면 이중눈가림입니다. // The other group gets a look-alike fake pill, so the feeling of being treated is equal. If neither patients nor doctors know which is which, it is double-blind.
: 나이처럼 결과에 크게 영향을 주는 것을 이미 안다면, 비슷한 나이끼리 블록으로 묶고 그 안에서 제비를 뽑아요. // If you already know something matters, like age, group similar ages into blocks and draw lots within each.
: 비교하고, 제비로 나누고, 여럿에게, 다른 조건은 똑같이. // Compare, randomize, use many, keep the rest equal.
# 무엇을 결론 내릴 수 있을까
: "아침을 먹는 학생이 성적이 좋다." 뉴스에서 자주 보죠. 그럼 아침을 먹으면 성적이 오를까요? 함부로 말할 수 없어요. // "Students who eat breakfast get better grades." So will eating breakfast raise your grades? We cannot say so easily.
: 무작위에는 두 가지가 있어요. 누구를 뽑을지의 무작위와, 어느 집단에 넣을지의 무작위. 하는 일이 서로 다릅니다. // There are two kinds of randomness: who gets chosen, and who goes into which group. They do different jobs.
$ 무작위 추출   →   모집단으로 넓힌다 || random sampling   →   extends to the population :: 뽑기가 무작위면 결과를 모집단 전체에 넓혀 말할 수 있어요. // Random selection lets you extend the result to the population.
$ 무작위 배정   →   원인이라고 말한다 || random assignment   →   shows cause :: 나누기가 무작위면 원인이라고 말할 수 있습니다. // Random assignment lets you speak of cause.
? 무작위로 뽑은 500명에게 물었더니 운동하는 사람이 더 행복했어요. 운동 때문일까요? // Of 500 randomly chosen people, those who exercise are happier. Is exercise the cause?
: 말할 수 없어요. 뽑기만 했지 누가 운동할지 우리가 정하지 않았으니까요. 건강해서 운동도 하고 행복하기도 한 것일 수 있죠. // We cannot say. We chose them, but did not decide who exercises. Perhaps healthy people both exercise and feel happy.
: 대신 "이 모집단에서는 운동하는 사람이 더 행복한 경향이 있다"고는 말할 수 있어요. // But we can say that in this population, people who exercise tend to be happier.
: 거꾸로 지원자 60명을 제비로 나누어 실험했다면, 원인이라고는 말할 수 있지만 그 60명과 비슷한 사람들에게만 적용돼요. // On the other hand, 60 volunteers split by lot can show cause, but only for people like those volunteers.
$ 관찰 연구: 원인 ✗      실험: 원인 ✓ || observational: cause ✗      experiment: cause ✓ :: 그냥 지켜보기만 한 것은 관찰 연구, 직접 나누어 해 본 것은 실험입니다. // Just watching is an observational study; assigning treatments is an experiment.
: 뽑기가 무작위면 넓게, 나누기가 무작위면 원인까지. // Random selection reaches wide; random assignment reaches the cause.`;
  W.st2 = `
# 표본비율
: 선거 날 저녁, 아직 다 세지도 않았는데 "52퍼센트 득표 예상"이라는 뉴스가 나와요. 일부만 보고 어떻게 알까요? 그 첫걸음이 표본비율입니다. // On election night, the news predicts 52 percent before all votes are counted. How? It begins with the sample proportion.
$ p̂ = {x|n} :: 피햇이라고 읽어요. 그렇다고 답한 사람 수를 물어본 사람 수로 나눈 것입니다. // Read it as p hat: the number who said yes over the number asked.
$ p̂ = {90|250} = 0.36 :: 250명 중 90명이 찬성했다면 0.36, 36퍼센트예요. // Ninety of 250 in favour is 0.36.
: 모자가 없는 p는 모집단의 진짜 비율이에요. 우리가 알고 싶지만 볼 수 없는 값이죠. 피햇은 그것을 어림한 값입니다. // P without a hat is the true proportion: what we want but cannot see. P hat is our estimate.
? 다른 250명에게 물으면 또 0.36이 나올까요? // Would another 250 people give 0.36 again?
$ 0.36,  0.40,  0.34,  0.38,  … :: 대개 조금 다르게 나와요. 뽑을 때마다 흔들리는 것이 당연합니다. 잘못한 것이 아니에요. // Usually a bit different. The wobble is natural, not a mistake.
: 중요한 것은 이 흔들림에 규칙이 있다는 점이에요. 진짜 p를 가운데 두고 그 둘레에서 흔들립니다. 다음 카드에서 그 모양을 봐요. // The key is that the wobble has a pattern: it centres on the true p. The next card shows its shape.
$ n = 10   ↔   n = 1000 :: 사람이 많을수록 흔들림이 작아져요. 동전을 10번 던지면 앞면이 70퍼센트일 수도 있지만, 1000번이면 거의 50퍼센트입니다. // More people, less wobble. Ten coin tosses may give 70 percent heads, but a thousand give very nearly fifty.
$ p̂ = 36 ✗,    p̂ = 0.36 ✓ :: 계산할 때는 꼭 0과 1 사이의 수로 쓰세요. 퍼센트를 그대로 넣으면 뒤의 공식이 모두 틀립니다. // In calculations, always use a number between zero and one, not a percent.
: 피햇은 표본의 비율, 뽑을 때마다 p 둘레에서 흔들린다. // P hat is the sample's proportion, wobbling around p.
# 표본비율의 분포
: 전국의 모든 반이 동전을 100번씩 던지고 앞면의 비율을 칠판에 점으로 찍어요. 점들이 쌓이면 어떤 모양이 될까요? // Every class in the country tosses a coin 100 times and plots the proportion of heads. What shape do the dots make?
: 0.5 둘레에 높이 쌓이고, 양쪽으로 갈수록 적어지는 종 모양이 돼요. // A bell: tall near 0.5 and thin on both sides.
$ 평균 = p || mean = p :: 가운데는 진짜 비율 p예요. 치우치지 않았다는 뜻입니다. // Its centre is the true p. It is unbiased.
$ σ = √({p(1 − p)|n}) :: 종의 폭은 이 공식이에요. n이 분모에 있으니 많이 뽑을수록 좁아집니다. // This is the width. With n below, larger samples make it narrower.
$ √({0.5 × 0.5|100}) = √(0.0025) = 0.05 :: 동전 100번이면 0.05. 대부분의 반이 0.5에서 0.05쯤 벗어난다는 말이에요. // For 100 tosses it is 0.05: a typical class is about 0.05 off.
$ 0.4   ~   0.6 :: 두 배인 0.1까지 가면 95퍼센트쯤의 반이 들어와요. 0.4에서 0.6 사이죠. // Two of those, 0.1, covers about 95 percent of classes: from 0.4 to 0.6.
? 어떤 반이 0.7이 나왔다면 어떻게 생각해야 할까요? // One class gets 0.7. What should we think?
: 표준편차의 네 배나 벗어났으니 아주 드문 일이에요. 동전이 이상하거나 잘못 던졌을 수 있죠. 이 생각이 나중에 검정이 됩니다. // Four standard deviations away: very rare. Perhaps the coin is unfair. This idea will become the significance test.
$ np ≥ 10,    n(1 − p) ≥ 10 :: 종 모양이 되려면 조건이 있어요. 성공도 실패도 열 번 이상 기대되어야 합니다. 두 개 모두 확인하세요. // The bell needs a condition: at least ten expected successes and ten failures. Check both.
$ n ≤ {N|10} :: 돌려놓지 않고 뽑을 때는 표본이 모집단의 10퍼센트 이하라는 것도 확인해요. // When sampling without replacement, also check that the sample is at most ten percent of the population.
: p를 가운데로 종 모양, 많이 뽑으면 좁아진다. // A bell centred at p, narrower with more people.
# 신뢰구간 만들기
: "진짜 비율은 정확히 0.6입니다"라고 하면 거의 틀려요. "0.52에서 0.68 사이"라고 하면 자신 있게 말할 수 있죠. 어림값에 폭을 주는 것이 신뢰구간이에요. // Say "exactly 0.6" and you are almost surely wrong. Say "between 0.52 and 0.68" and you can be confident. A confidence interval gives your estimate some width.
$ 어림값 ± 임계값 × 표준오차 || estimate ± critical value × standard error :: 모든 신뢰구간은 이 모양이에요. 이것 하나만 기억하면 됩니다. // Every interval has this shape. Remember just this.
? 표준편차 공식에는 p가 필요한데, 우리는 p를 모르잖아요. 어떻게 할까요? // The formula needs p, but we do not know p. What now?
$ SE = √({p̂(1 − p̂)|n}) :: 가진 것 중 가장 좋은 피햇을 대신 넣어요. 그래서 이름도 표준오차로 바뀝니다. // Use the best we have, p hat. The name changes to standard error.
$ p̂ = 0.6, n = 150:   √({0.6 × 0.4|150}) = √(0.0016) = 0.04 :: 150명 중 60퍼센트면 0.04예요. // For 60 percent of 150, it is 0.04.
$ 0.6 ± 1.96 × 0.04 = 0.6 ± 0.078 :: 95퍼센트의 임계값 1.96을 곱하면 0.078. // Multiply by 1.96 for 95 percent: 0.078.
$ (0.522,  0.678) :: 그래서 0.522에서 0.678까지입니다. // So from 0.522 to 0.678.
$ 90%: 1.645,     95%: 1.96,     99%: 2.576 :: 더 자신 있게 말하려면 더 큰 수를 곱해요. 그물이 넓어지는 거죠. // To be surer, multiply by a larger number, which widens the net.
$ np̂ = 90 ≥ 10,    n(1 − p̂) = 60 ≥ 10 ✓ :: 계산 전에 조건을 확인하세요. 무작위인지, 성공과 실패가 열 이상인지. 여기서는 90과 60이에요. // First check conditions: random, and at least ten successes and ten failures. Here 90 and 60.
: 말로 쓸 때는 이렇게. "모든 학생 중 찬성하는 비율이 0.522에서 0.678 사이라고 95퍼센트 신뢰한다." 상황을 꼭 넣어야 합니다. // In words: "We are 95 percent confident that the proportion of all students in favour is between 0.522 and 0.678." Always include the context.
: 어림값 플러스마이너스 임계값 곱하기 표준오차. // Estimate, plus or minus critical value times standard error.
# 신뢰도의 뜻
: 물고기가 물속 어딘가에 가만히 있고, 우리는 물이 흐려서 볼 수 없어요. 그물을 던지면 어떤 때는 잡고 어떤 때는 놓칩니다. 신뢰도는 그물 던지기의 실력이에요. // A fish sits still in cloudy water. Throw a net and sometimes you catch it, sometimes not. The confidence level is how good your throwing is.
$ 100번   →   약 95번 잡는다 || 100 nets   →   about 95 catch it :: 95퍼센트란, 같은 방법으로 구간을 백 번 만들면 95개쯤이 진짜 p를 품는다는 뜻입니다. // Ninety-five percent means that of a hundred intervals made this way, about 95 contain the true p.
? 그럼 방금 만든 이 구간에 p가 있을 확률이 95퍼센트일까요? // So is there a 95 percent chance that p lies in the one we just made?
: 아니에요. 그물은 이미 던져졌고 물고기는 가만히 있으니, 잡았거나 놓쳤거나 둘 중 하나죠. 우리가 모를 뿐이에요. AP에서 가장 유명한 함정입니다. // No. The net has landed and the fish does not move: it is in or it is out. We just do not know. This is the most famous trap in AP Statistics.
: 학생의 95퍼센트가 그 구간에 있다는 뜻도 아니에요. 구간은 사람이 아니라 비율을 잡는 그물입니다. // Nor does it mean 95 percent of the students lie in it. The net is for the proportion, not for people.
$ 60 × 0.05 = 3 :: 95퍼센트 구간을 60개 만들면 세 개쯤은 놓치리라고 기대할 수 있어요. // Of sixty such intervals, expect about three to miss.
$ 신뢰도 ↑   →   넓어짐 || confidence ↑   →   wider :: 더 자신 있으려면 그물을 넓혀야 해요. 100퍼센트를 원하면 0부터 1까지, 아무 쓸모가 없죠. // More confidence needs a wider net. For 100 percent you would say zero to one, which is useless.
$ n ↑   →   좁아짐 || n ↑   →   narrower :: 좁으면서도 자신 있으려면 사람을 더 많이 조사하는 수밖에 없습니다. // To be both narrow and confident, you must ask more people.
: 신뢰도는 그물 하나의 확률이 아니라 던지기의 실력. // Confidence describes the method, not one net.
# 표본의 크기 정하기
: 몇 명에게 물어야 할까요? 너무 적으면 부정확하고, 너무 많으면 돈이 듭니다. 원하는 정확도를 먼저 정하면 계산할 수 있어요. // How many should we ask? Too few is inaccurate, too many is expensive. Decide on the accuracy and you can calculate it.
$ E = z × √({p̂(1 − p̂)|n}) :: 플러스마이너스 뒤에 오는 폭이 오차한계 E예요. 이것을 n에 대해 풉니다. // The part after plus or minus is the margin of error, E. Solve it for n.
$ n ≥ ({z|E})^2 × p̂(1 − p̂) :: 제곱하고 정리하면 이렇게 돼요. // Square and rearrange.
? 그런데 아직 조사도 안 했으니 피햇을 모르잖아요. 무엇을 넣을까요? // We have not surveyed yet, so we have no p hat. What goes in?
$ 0.5 × 0.5 = 0.25,    0.3 × 0.7 = 0.21,    0.1 × 0.9 = 0.09 :: 0.5를 넣어요. 곱이 가장 커지는 값이라, 무엇이 나와도 모자라지 않습니다. 가장 안전한 선택이에요. // Use 0.5. It makes the product largest, so you will never fall short. It is the safest choice.
$ ({1.96|0.05})^2 × 0.25 = 384.16 :: 95퍼센트 신뢰도로 오차 0.05 이하라면 384.16. // For 95 percent confidence and a margin of 0.05: 384.16.
$ n = 385 :: 384명으로는 아주 조금 모자라니 올려서 385명이에요. 반올림이 아니라 언제나 올림입니다. // With 384 we fall slightly short, so 385. Always round up, never to the nearest.
$ E → {E|2}   ⇒   n → 4n :: 오차를 절반으로 줄이려면 사람은 네 배가 필요해요. 제곱이 있으니까요. 그래서 여론조사는 대개 천 명쯤에서 멈춥니다. // Halving the margin needs four times as many people, because of the square. That is why polls usually stop near a thousand.
: 놀랍게도 나라의 인구는 식에 없어요. 국의 맛을 보는 숟갈은 냄비가 커도 똑같은 크기면 되니까요. // Surprisingly, the country's population is not in the formula. A spoon is enough whether the pot is small or huge.
: 모르면 0.5, 나온 수는 올림, 오차 절반이면 사람은 네 배. // Unknown, use 0.5; round up; half the margin costs four times the people.
# 두 비율의 차이
: 두 학교 가운데 어느 쪽이 버스를 더 많이 탈까요? 각각의 비율보다 둘의 차이가 궁금할 때 쓰는 구간이에요. // Which of two schools uses the bus more? When the difference matters, build an interval for it.
$ p̂₁ = {60|100} = 0.6,    p̂₂ = {90|200} = 0.45 :: 첫 학교는 100명 중 60명, 둘째 학교는 200명 중 90명. // Sixty of a hundred at one, ninety of two hundred at the other.
$ 0.6 − 0.45 = 0.15 :: 차이의 어림값은 0.15예요. // The estimated difference is 0.15.
? 차이의 흔들림은 두 흔들림을 빼서 구할까요? // Do we subtract the two wobbles?
$ √({0.6 × 0.4|100} + {0.45 × 0.55|200}) = √(0.0024 + 0.0012) ≈ 0.060 :: 아니에요. 둘 다 흔들리니 차이는 더 많이 흔들립니다. 분산끼리 더한 다음 루트를 씌워요. // No. Both wobble, so the difference wobbles more. Add the variances, then take the root.
$ 0.15 ± 1.96 × 0.060 = 0.15 ± 0.118 :: 95퍼센트면 플러스마이너스 0.118. // For 95 percent: plus or minus 0.118.
$ (0.032,  0.268) :: 0.032에서 0.268까지예요. 전부 양수죠. // From 0.032 to 0.268: all positive.
: 0이 들어 있지 않으니, 첫 학교의 비율이 더 높다고 볼 근거가 있습니다. // Zero is not inside, so there is evidence that the first school's proportion is higher.
$ (−0.03,  0.12)   →   ? :: 만약 0이 들어 있으면 차이가 없을 수도 있다는 뜻이에요. 그렇다고 똑같다고 증명된 것은 아닙니다. 모른다는 거예요. // If zero were inside, there might be no difference. That does not prove they are equal; we just cannot tell.
: 조건은 네 개의 수, 두 학교의 성공과 실패가 모두 열 이상인지 확인하고, 두 표본이 서로 독립인지도 보세요. // Check all four counts, successes and failures in both schools, are at least ten, and that the samples are independent.
: 차이 플러스마이너스 임계값 곱하기 분산의 합의 루트, 0이 들어 있는지 본다. // Difference, plus or minus critical value times the root of the added variances. Then look for zero.`;
  W.st3 = `
# 귀무가설과 대립가설
: 재판에서는 죄가 없다고 보고 시작해요. 증거가 충분할 때만 유죄라고 하죠. 가설검정은 숫자로 하는 재판입니다. // A trial starts by assuming innocence, and only strong evidence changes that. A significance test is a trial with numbers.
$ H₀: p = 0.7 :: 귀무가설은 "달라진 것이 없다". 재판의 무죄에 해당해요. 언제나 등호를 씁니다. // The null hypothesis says nothing has changed. It is the "innocent", and always uses an equals sign.
$ Hₐ: p > 0.7 :: 대립가설은 우리가 밝히고 싶은 주장이에요. "합격률이 70퍼센트보다 높아졌다"면 크다를 씁니다. // The alternative is what we hope to show. "The pass rate has risen above 70 percent" means greater than.
? "합격률이 달라졌다"라고만 하면 어떤 기호를 쓸까요? // What if the claim is only that the rate has changed?
$ Hₐ: p ≠ 0.7 :: 커졌는지 작아졌는지 말하지 않았으니 같지 않다. 양쪽을 모두 보는 양측검정이에요. // It does not say which way, so not equal: a two-sided test.
$ H₀: p̂ = 0.7 ✗ :: 가설에 피햇을 쓰면 안 돼요. 표본의 비율은 이미 계산해서 아는 값이죠. 모르는 모집단의 p에 대해 말해야 합니다. // Never put p hat in a hypothesis. We already know the sample's proportion. Hypotheses are about the unknown p.
: 그리고 p가 무엇인지 말로 적으세요. "p는 올해 모든 응시자 중 합격한 비율이다"처럼요. 한 줄이지만 점수가 있습니다. // And define p in words, such as "p is the proportion of all this year's candidates who passed". One line, but worth marks.
: 방향은 자료를 보기 전에 정해야 해요. 결과를 보고 유리한 쪽으로 정하면 반칙입니다. // Choose the direction before seeing the data. Choosing afterwards is cheating.
: 증거가 부족하면 "무죄가 증명되었다"가 아니라 "유죄라고 할 만큼은 아니다"예요. 귀무가설도 똑같습니다. 받아들인다고 하지 않고 기각하지 못한다고 해요. // Too little evidence does not prove innocence; it only fails to prove guilt. Likewise we never "accept" the null, we "fail to reject" it.
: 귀무가설은 그대로다, 대립가설은 밝히고 싶은 것, 늘 모수로. // Null: no change. Alternative: what you want to show. Always about the parameter.
# 검정통계량 z
: 친구가 동전 100번 중 앞면이 58번 나왔대요. 동전이 이상한 걸까요, 그럴 수도 있는 일일까요? 얼마나 드문지 재는 자가 필요합니다. // A friend got 58 heads in 100 tosses. Is the coin odd, or is that normal? We need a ruler for surprise.
$ H₀: p = 0.5,    p̂ = 0.58 :: 공정하다면 0.5인데 0.58이 나왔어요. 0.08만큼 벗어났죠. // Fair means 0.5 and we got 0.58, off by 0.08.
? 0.08은 큰 걸까요 작은 걸까요? // Is 0.08 big or small?
$ √({0.5 × 0.5|100}) = 0.05 :: 보통 흔들리는 폭과 견줘 봐야 알아요. 100번이면 0.05쯤 흔들립니다. // Compare with the usual wobble, which is 0.05 for a hundred tosses.
$ z = {0.58 − 0.5|0.05} = 1.6 :: 0.08은 그것의 1.6배. 이것이 z예요. // So 0.08 is 1.6 times that. That is z.
$ z = {p̂ − p₀|√(p₀(1 − p₀) ÷ n)} :: 공식으로 쓰면 이렇습니다. 벗어난 만큼 나누기 보통의 흔들림. // As a formula: how far off, over the usual wobble.
: 신뢰구간에서는 루트 안에 피햇을 넣었죠. 여기서는 귀무가설이 맞다고 치고 계산하니 0.5를 넣어요. 이 차이를 꼭 기억하세요. // In an interval we used p hat under the root. Here we assume the null is true, so we use 0.5. Remember the difference.
$ n = 400:   z = {0.08|0.025} = 3.2 :: 똑같은 0.58이라도 400번 중이라면 z가 3.2예요. 많이 던질수록 같은 차이가 더 놀라운 일이 됩니다. // The same 0.58 in 400 tosses gives 3.2. The more tosses, the more surprising the same gap.
$ np₀ = 50 ≥ 10,    n(1 − p₀) = 50 ≥ 10 ✓ :: 조건을 확인할 때도 피햇이 아니라 귀무가설의 0.5를 씁니다. // The conditions also use the null's 0.5, not p hat.
: z는 귀무가설에서 표준편차 몇 개만큼 떨어졌는지. // Z counts standard deviations from the null.
# p-값과 판단
: 주사위를 던져 6이 세 번 연속 나오면 "이거 이상한데?" 하는 느낌이 들죠. 그 느낌을 숫자로 만든 것이 p값이에요. // Three sixes in a row makes you suspicious. The p-value turns that feeling into a number.
: p값은 귀무가설이 맞다고 할 때, 이만큼 또는 이보다 더 치우친 결과가 우연히 나올 확률입니다. // The p-value is the probability, if the null is true, of a result at least this extreme.
$ z = 1.6   →   P(Z ≥ 1.6) = 0.055 :: 아까의 동전은 0.055. 공정한 동전도 100번에 5번쯤은 이런 일이 있다는 거예요. // Our coin gives 0.055: a fair coin does this about five times in a hundred.
$ Hₐ: p ≠ 0.5   →   2 × 0.055 = 0.110 :: "같지 않다"면 양쪽 꼬리를 모두 세니 두 배입니다. // For "not equal", count both tails: double it.
$ p-값 ≤ α   →   H₀ 기각 || p-value ≤ α   →   reject H₀ :: 미리 정한 기준 알파, 보통 0.05보다 작거나 같으면 우연이라고 보기 어려우니 귀무가설을 버려요. // If it is at most alpha, usually 0.05, chance is hard to believe, so reject the null.
$ 0.055 > 0.05   →   기각하지 못함 || 0.055 > 0.05   →   fail to reject :: 여기서는 조금 크니 버리지 못합니다. 동전이 이상하다고 할 증거가 부족해요. // Here it is a little larger, so we fail to reject. Not enough evidence that the coin is unfair.
? 그럼 p값 0.03은 귀무가설이 맞을 확률이 3퍼센트라는 뜻일까요? // Does a p-value of 0.03 mean the null has a three percent chance of being true?
: 아니에요! 맞다고 치고 계산한 확률이지, 맞을 확률이 아닙니다. 정말 많은 어른들도 틀리는 부분이에요. // No! It is calculated assuming the null is true; it is not the chance that it is. Many adults get this wrong.
: 결론은 두 문장으로 쓰세요. p값과 알파를 비교하는 문장 하나, 문제의 상황으로 풀어 쓴 문장 하나. // Write two sentences: one comparing the p-value with alpha, and one stating the conclusion in context.
: 우연이라면 얼마나 드문가, 기준보다 작으면 버린다. // How rare if by chance? Below the bar, reject.
# 두 가지 오류와 검정력
: 화재경보기는 두 가지로 틀릴 수 있어요. 불이 없는데 울리거나, 불이 났는데 안 울리거나. 검정도 똑같습니다. // A smoke alarm can fail in two ways: ringing with no fire, or staying silent in one. Tests are the same.
$ H₀: 불이 없다 || H₀: there is no fire :: 귀무가설은 "불이 없다"예요. // The null says no fire.
$ 제1종 오류: 불이 없는데 울림   →   α || Type I: rings with no fire   →   α :: 귀무가설이 맞는데 버리는 것이 제1종 오류, 헛경보. 확률은 알파예요. // Rejecting a true null is Type one, a false alarm, with probability alpha.
$ 제2종 오류: 불이 났는데 조용함   →   β || Type II: silent in a fire   →   β :: 틀린 귀무가설을 버리지 못하는 것이 제2종 오류, 놓침. 확률은 베타입니다. // Keeping a false null is Type two, a miss, with probability beta.
? 헛경보가 싫어서 아주 둔하게 만들면 어떻게 될까요? // If we make the alarm less sensitive to avoid false alarms, what happens?
$ α ↓   →   β ↑ :: 진짜 불도 놓치게 되죠. 하나를 줄이면 다른 하나가 커져요. // It misses real fires. Reducing one raises the other.
$ 검정력 = 1 − β || power = 1 − β :: 진짜 불이 났을 때 제대로 울릴 확률이 검정력이에요. // Power is the chance of ringing when there really is a fire.
$ n ↑   →   검정력 ↑ || n ↑   →   power ↑ :: 검정력을 키우는 가장 좋은 방법은 표본을 늘리는 것. 알파를 키우거나, 진짜 차이가 클 때도 커집니다. // The best way to raise it is a larger sample. It also rises with a larger alpha or a larger true difference.
: 어느 쪽이 더 무서운지는 상황에 따라 달라요. 암 검사라면 놓치는 것이, 죄 없는 사람의 재판이라면 헛경보가 더 무섭죠. 문제에서는 꼭 상황으로 풀어서 답하세요. // Which is worse depends. For cancer screening, a miss; in a criminal trial, a false alarm. Always answer in context.
: 제1종은 헛경보, 제2종은 놓침, 검정력은 잡아낼 확률. // Type one, false alarm; Type two, a miss; power, the chance of catching it.
# 두 비율 비교
: 새 연습 방법을 쓴 반과 쓰지 않은 반. 합격률이 다르게 나왔는데 정말 방법 덕분일까요, 우연일까요? // One class used a new method, one did not, and their pass rates differ. Is it the method or chance?
$ H₀: p₁ = p₂,    Hₐ: p₁ ≠ p₂ :: 귀무가설은 "두 비율이 같다"예요. // The null says the two proportions are equal.
$ p̂₁ = {30|100} = 0.3,    p̂₂ = {50|100} = 0.5 :: 100명 중 30명과 100명 중 50명. // Thirty of a hundred and fifty of a hundred.
? 귀무가설이 맞다면 두 반은 같은 비율인데, 그 비율은 얼마로 볼까요? // If the null is true, both share one proportion. What is our best guess for it?
$ p̂ = {30 + 50|100 + 100} = 0.4 :: 같다고 보았으니 자료를 한데 모아서 구해요. 200명 중 80명, 0.4입니다. 합동 비율이라고 해요. // Since they are assumed equal, pool the data: eighty of two hundred, 0.4.
$ √(0.4 × 0.6 × (1/100 + 1/100)) ≈ 0.069 :: 이것으로 흔들림을 구하면 0.069. // The usual wobble is then 0.069.
$ z = {0.3 − 0.5|0.069} ≈ −2.89 :: z는 빼기 2.89예요. 아주 멀리 떨어졌죠. // Z is negative 2.89, far out.
$ p-값 ≈ 0.004 < 0.05 || p-value ≈ 0.004 < 0.05 :: p값은 0.004. 우연으로 보기 어려우니 두 비율이 다르다고 볼 강한 증거입니다. // The p-value is 0.004: strong evidence that the proportions differ.
: 신뢰구간에서는 자료를 합치지 않았던 것, 기억하죠? 거기에는 "같다"는 가정이 없었으니까요. 검정에서만 합칩니다. // Remember, for the interval we did not pool, because nothing assumed they were equal. Pool only in the test.
$ {0.3 + 0.5|2} ✗ :: 인원이 다를 때 두 비율을 그냥 평균 내면 안 돼요. 사람 수를 더하고 나누세요. // With different group sizes, do not just average the proportions. Add up the people and divide.
: 같다고 했으니 자료를 합쳐 비율을 구하고 z를 만든다. // Assumed equal, so pool the data, then find z.`;
  W.st4 = `
# 이원표
: 우리 반 학생을 한 번은 학년으로, 한 번은 좋아하는 간식으로 나누어 봐요. 두 가지 질문의 답을 한 장에 담은 것이 이원표예요. // Sort students by grade and also by favourite snack. A two-way table holds the answers to both questions at once.
$ A: 36, 14      B: 24, 26 :: A 집단은 찬성 36, 반대 14. B 집단은 찬성 24, 반대 26이라고 해 봅시다. // Group A has 36 for and 14 against; group B has 24 for and 26 against.
$ A: 50,   B: 50,   찬성: 60,   반대: 40,   전체: 100 || A: 50,   B: 50,   for: 60,   against: 40,   total: 100 :: 표를 받으면 가장 먼저 합부터 적어요. 가로 합, 세로 합, 전체. 전체는 두 방향에서 더해도 같아야 합니다. // First write the totals: rows, columns, and overall. The overall total must agree both ways.
$ {36|50} = 0.72 :: "A 중에서 찬성한 비율"은 A의 합 50으로 나눠요. // "Of group A, the proportion in favour" divides by A's total, fifty.
? "찬성한 사람 중에서 A의 비율"도 같을까요? // Is "of those in favour, the proportion in A" the same?
$ {36|60} = 0.6 :: 달라요. 이번에는 찬성의 합 60으로 나눕니다. "중에서" 앞에 있는 말이 분모예요. // No. Now divide by sixty. Whatever follows "of" is the denominator.
$ {36|100} = 0.36 :: 그냥 "A이면서 찬성인 비율"이면 전체 100으로 나누고요. // "In A and in favour" with no condition divides by a hundred.
$ 0.72   ↔   {24|50} = 0.48 :: 두 집단을 비교하려면 개수가 아니라 비율로 봐야 해요. 인원이 다를 수 있으니까요. 0.72와 0.48, 꽤 다르죠? // Compare groups by proportions, not counts, since sizes may differ. Here 0.72 and 0.48: quite different.
: 이 차이가 진짜인지 우연인지 가리는 것이 이 단원의 목표예요. 이 표를 끝까지 가지고 갈게요. // Is that difference real or chance? That is the goal of this unit, and we will carry this table through it.
: 합부터 적고, 무엇 중에서의 합으로 나눈다. // Totals first, then divide by the group you are speaking about.
# 기대도수
: 만약 집단과 의견이 아무 상관이 없다면 표가 어떻게 생겼을까요? 그 상상의 표를 만드는 것이 기대도수예요. // If group and opinion were unrelated, what would the table look like? Expected counts build that imaginary table.
$ {60|100} = 0.6 :: 전체에서 찬성은 60퍼센트였죠. 상관이 없다면 A에서도 B에서도 60퍼센트여야 합니다. // Overall, sixty percent were in favour. If unrelated, it should be sixty percent in A and in B.
$ 50 × 0.6 = 30 :: A가 50명이니 찬성은 30명이 기대돼요. // Group A has fifty people, so we expect thirty.
$ E = {(행의 합) × (열의 합)|전체} = {50 × 60|100} = 30 || E = {(row total) × (column total)|total} = {50 × 60|100} = 30 :: 공식은 이 생각을 한 번에 쓴 것입니다. 줄의 합 곱하기 열의 합 나누기 전체. // The formula does that in one step: row total times column total over the overall total.
$ A: 30, 20      B: 30, 20 :: 네 칸을 모두 채우면 이렇게 돼요. 두 줄의 비율이 똑같죠. // Fill in all four. The two rows have the same proportions.
? 합은 처음 표와 같을까요? // Do the totals match the original?
$ 30 + 20 = 50 ✓,    30 + 30 = 60 ✓ :: 네, 언제나 같아요. 그래서 좋은 검산이 됩니다. // Yes, always, which makes a good check.
$ E = 12.5 ✓ :: 기대도수는 소수여도 괜찮아요. 실제 사람 수가 아니라 평균적으로 기대되는 수니까 반올림하지 마세요. // Expected counts may be decimals. They are averages, not people, so do not round.
$ E ≥ 5 :: 카이제곱 검정을 하려면 모든 기대도수가 5 이상이어야 해요. 관측한 수가 아니라 기대한 수를 확인합니다. 많이 헷갈려요. // For the test, every expected count should be at least five. Check the expected ones, not the observed.
: 관계가 없다면 나왔을 수, 줄의 합 곱하기 열의 합 나누기 전체. // What you would see with no relationship: row times column over total.
# 카이제곱 통계량
: 진짜 표와 상상의 표를 겹쳐 놓고 얼마나 다른지 점수를 매겨요. 그 점수가 카이제곱입니다. // Lay the real table over the imaginary one and score how different they are. That score is chi-square.
$ 36 − 30 = 6,    14 − 20 = −6 :: 칸마다 관측에서 기대를 빼요. 6, 빼기 6. // Observed minus expected in each cell: six, negative six.
? 그냥 모두 더하면 어떻게 될까요? // What if we simply add them?
$ 6 − 6 − 6 + 6 = 0 :: 언제나 0이 돼요. 그래서 제곱합니다. 분산을 구할 때와 같은 꾀예요. // Always zero. So we square them, as we did for variance.
$ {(O − E)^2|E} = {6^2|30} = 1.2 :: 그리고 기대도수로 나눠요. 30명을 기대했는데 6 다른 것과 1000명을 기대했는데 6 다른 것은 놀라움이 다르니까요. // Then divide by the expected count. Being six off from thirty is more surprising than six off from a thousand.
$ {36|30} + {36|20} + {36|30} + {36|20} = 1.2 + 1.8 + 1.2 + 1.8 = 6.0 :: 네 칸을 모두 더하면 6.0. // Add all four: six.
$ χ^2 = Σ {(O − E)^2|E} :: 이것이 카이제곱 공식이에요. 제곱했으니 절대 음수가 될 수 없고, 똑같으면 0입니다. // That is the formula. It is never negative, and zero means a perfect match.
$ {(O − E)^2|O} ✗ :: 분모에 관측한 수를 넣지 마세요. 기준은 언제나 기대입니다. // Do not divide by the observed count. The expected one is the standard.
: 어느 칸의 점수가 큰지도 보세요. 여기서는 반대 쪽 두 칸이 1.8로 더 크게 이바지했어요. AP에서 자주 묻습니다. // See which cells contribute most: here the two "against" cells, 1.8 each. AP often asks.
: 비율이 아니라 꼭 사람 수, 도수로 계산해야 한다는 것도 잊지 마세요. // And always use counts, never proportions.
: 칸마다 차이의 제곱 나누기 기대, 모두 더한다. // In each cell, difference squared over expected; add them all.
# 자유도와 판단
: 스도쿠를 풀 때 한 줄에 하나만 남으면 그 칸은 저절로 정해지죠. 합이 정해진 표도 마찬가지예요. // In sudoku, the last empty cell in a row fills itself. A table with fixed totals is the same.
$ A: 36, ?   →   50 − 36 = 14 :: 우리 표에서는 한 칸만 정하면 나머지 세 칸이 모두 정해져요. 마음대로 할 수 있는 칸은 하나뿐, 자유도가 1입니다. // In our table one cell decides the other three. Only one is free: one degree of freedom.
$ 자유도 = (행 − 1)(열 − 1) || df = (rows − 1)(columns − 1) :: 줄마다 마지막, 열마다 마지막은 자유가 없으니 하나씩 빼서 곱해요. // The last in each row and column has no freedom, so subtract one from each and multiply.
$ 3 × 4:   2 × 3 = 6 :: 3줄 4열이면 6. 합계가 적힌 줄과 열은 세지 않습니다. // Three rows and four columns give six. Do not count the totals.
? 왜 자유도가 필요할까요? // Why do we need it?
: 칸이 많을수록 더하는 것이 많아 카이제곱이 저절로 커지거든요. 그래서 칸의 수에 맞는 기준이 있어야 공평합니다. // More cells mean more to add, so the score grows by itself. A fair cutoff must depend on the number of cells.
$ df = 1,  α = 0.05:   3.84 :: 자유도 1이면 경계값은 3.84예요. // With one degree of freedom the cutoff is 3.84.
$ 6.0 > 3.84   →   H₀ 기각 || 6.0 > 3.84   →   reject H₀ :: 우리는 6.0이라 넘었어요. p값은 0.014쯤. 집단과 의견이 관계있다고 볼 증거가 있습니다. // Ours, 6.0, is beyond it, with a p-value near 0.014. There is evidence that group and opinion are related.
: 카이제곱은 클수록 많이 다르다는 뜻이라 언제나 오른쪽 꼬리만 봐요. 양측이라고 두 배 하지 않습니다. // A larger score always means more different, so use only the right tail. Never double it.
: 관계가 있다고 원인이라고 말할 수는 없어요. 무작위로 나눈 실험일 때만 가능합니다. // Related does not mean caused, unless it was a randomized experiment.
: 행 빼기 1 곱하기 열 빼기 1, 경계값보다 크면 버린다. // Rows minus one times columns minus one; beyond the cutoff, reject.
# 동질성과 독립성
: 계산은 완전히 똑같은데 이름이 두 개예요. 요리법은 같은데 재료를 어디서 샀는지가 다른 셈이죠. // The arithmetic is identical, but there are two names. Same recipe, but the ingredients were bought differently.
$ 여러 표본, 변수 하나   →   동질성 || several samples, one variable   →   homogeneity :: 세 학교에서 100명씩 따로 뽑아 등교 방법을 물었다면 동질성 검정이에요. // Draw a hundred from each of three schools and ask how they travel: homogeneity.
$ H₀: 세 학교의 분포가 같다 || H₀: the three distributions are the same :: 귀무가설은 "세 학교의 등교 방법 분포가 같다"입니다. // The null says all three schools have the same distribution.
$ 표본 하나, 변수 둘   →   독립성 || one sample, two variables   →   independence :: 한 도시에서 300명을 한 번에 뽑아 학교와 등교 방법을 둘 다 물었다면 독립성 검정이에요. // Draw three hundred from one city and ask both school and travel: independence.
$ H₀: 관계가 없다 || H₀: no association :: 귀무가설은 "두 변수 사이에 관계가 없다"고요. // The null says the two variables are not associated.
? 문제를 읽을 때 무엇을 보면 바로 가릴 수 있을까요? // What tells you which one it is?
: 미리 정해진 합이 있는지 보세요. "학교마다 100명씩"처럼 한쪽 합을 조사하는 사람이 정했으면 동질성, 전체 300명만 정했으면 독립성입니다. // See which totals were fixed in advance. "A hundred from each" means homogeneity; only the overall number fixed means independence.
: 실험에서 사람들을 약과 가짜 약으로 나눈 경우도 집단이 미리 정해졌으니 동질성이에요. // An experiment with treatment groups is homogeneity too, since the groups were set in advance.
$ E,   χ^2,   df   :   똑같다 || E,   χ^2,   df   :   the same :: 기대도수도, 카이제곱도, 자유도도 모두 같은 방법으로 구하니 이름만 바르게 쓰면 됩니다. // Expected counts, the statistic and degrees of freedom are all the same. Just use the right name.
: 결론을 쓸 때도 말을 맞추세요. 동질성이면 "분포가 다르다", 독립성이면 "관계가 있다"예요. // Match your conclusion: "the distributions differ" or "there is an association".
: 따로따로 뽑았으면 동질성, 한 번에 뽑아 둘을 물었으면 독립성. // Separate samples, homogeneity; one sample asked twice, independence.`;
  W.st5 = `
# 표본평균의 표준오차
: 한 명의 키로 나라의 평균을 짐작하면 농구 선수를 만날 수도 있어 위험하죠. 25명의 평균이면 훨씬 안전해요. 얼마나 안전할까요? // Guessing a country's average height from one person is risky; you may meet a basketball player. An average of 25 is safer. How much safer?
$ s = 15 :: 한 명 한 명은 평균에서 15쯤 흔들린다고 해 봐요. 이것이 표본의 표준편차입니다. // Say individuals vary by about fifteen. That is the sample standard deviation.
$ {s|√(n)} = {15|√(25)} = 3 :: 25명의 평균은 3쯤만 흔들려요. 루트 25, 5로 나눈 거예요. // The mean of 25 varies by only about three: divide by root twenty-five.
? 왜 25가 아니라 루트 25로 나눌까요? // Why the root, not twenty-five itself?
$ 분산: {s^2|n}   →   표준편차: {s|√(n)} || variance: {s^2|n}   →   SD: {s|√(n)} :: 평균을 내면 분산이 n분의 1로 줄어요. 표준편차는 분산의 루트니까 루트 n으로 나누게 됩니다. // Averaging divides the variance by n. The standard deviation is its root, so it is divided by root n.
$ n = 100:   {15|10} = 1.5 :: 네 배인 100명을 모으면 흔들림이 절반. 정확해지는 데는 많은 사람이 필요해요. // Four times the people, a hundred, halves it. Precision needs many people.
: s와 표준오차를 섞지 마세요. s는 사람들이 서로 얼마나 다른지, 표준오차는 평균이 얼마나 흔들리는지를 말합니다. // Do not confuse them. S says how much people differ; the standard error says how much the mean wobbles.
: 사람을 많이 모아도 s는 줄지 않아요. 키가 제각각인 것은 그대로니까요. 줄어드는 것은 표준오차입니다. // Collecting more people does not shrink s; heights still differ. The standard error shrinks.
$ σ   →   s :: 진짜 표준편차 시그마를 알면 그것을 쓰겠지만, 평균도 모르는데 시그마를 아는 일은 거의 없죠. 그래서 표본의 s를 대신 씁니다. // We would use sigma if we knew it, but we almost never do. So the sample's s stands in.
: 그 대신 치러야 하는 값이 다음 카드의 t분포예요. // The price for that is the t-distribution, on the next card.
: 평균의 흔들림은 s 나누기 루트 n, 많이 모을수록 잔잔하다. // The mean's wobble is s over root n: more people, calmer.
# t-분포
: 약간 고무줄 같은 자로 길이를 재면, 답을 말할 때 여유를 더 두어야겠죠. 시그마 대신 s를 쓰는 것이 바로 그런 자예요. // If your ruler were a little stretchy, you would leave extra room. Using s instead of sigma is such a ruler.
: 아일랜드의 맥주 회사에서 일하던 고셋이라는 사람이 적은 표본으로 품질을 재다가 이것을 알아냈어요. 회사가 이름을 못 쓰게 해서 "스튜던트"라는 이름으로 발표했답니다. // Gosset, who worked at an Irish brewery, found this while testing quality with small samples. The company would not let him use his name, so he published as "Student".
$ z: 1.96      t (df = 8): 2.306 :: 그래서 정규분포보다 꼬리가 두꺼워요. 95퍼센트를 담으려면 1.96이 아니라 더 멀리, 2.306까지 가야 합니다. // So it has thicker tails than the normal. To hold 95 percent you must go farther: 2.306 instead of 1.96.
$ df = n − 1 :: 자유도는 표본의 크기에서 1을 뺀 수예요. // The degrees of freedom are the sample size minus one.
? 왜 1을 뺄까요? // Why subtract one?
$ (x₁ − x̄) + … + (xₙ − x̄) = 0 :: 평균에서 벗어난 값들은 더하면 언제나 0이라, 마지막 하나는 저절로 정해지기 때문이에요. 자유로운 것은 n 빼기 1개입니다. // Deviations from the mean always add to zero, so the last is decided by the rest. Only n minus one are free.
$ n = 18   →   df = 17 :: 18명이면 17. // Eighteen people give seventeen.
$ df = 5: 2.571,    df = 30: 2.042,    df = ∞: 1.96 :: 사람이 많아질수록 s를 믿을 수 있으니 t는 점점 정규분포와 같아져요. // With more people s is more trustworthy, and t approaches the normal.
: 언제 z이고 언제 t일까요? 비율이면 z, 평균인데 시그마를 모르면 t. AP에서는 평균이면 거의 언제나 t입니다. // When z and when t? Proportions use z; means with unknown sigma use t. On AP, means are almost always t.
: 표에 자유도 43이 없으면 작은 쪽인 40을 쓰세요. 조금 더 조심하는 쪽이 안전해요. // If the table lacks 43 degrees, use the smaller one, forty. It is the cautious choice.
: s를 쓴 만큼 조심해서 꼬리가 두꺼운 t를 쓴다. // Because we used s, be careful and use t with its thicker tails.
# 모평균의 신뢰구간
: 과자 아홉 봉지의 무게를 쟀더니 평균 50그램이에요. 공장에서 나오는 모든 과자의 평균은 얼마일까요? 이번에도 그물을 던집니다. // Nine snack bags average fifty grams. What is the average of all bags from the factory? Again we throw a net.
$ x̄ ± t* × {s|√(n)} :: 모양은 똑같아요. 어림값 플러스마이너스 임계값 곱하기 표준오차. z 대신 t가 들어갔을 뿐입니다. // The same shape: estimate, plus or minus critical value times standard error. Only z became t.
$ {6|√(9)} = 2 :: 표준편차가 6이면 표준오차는 2. // With s of six, the standard error is two.
$ df = 8   →   t* = 2.306 :: 아홉 개니까 자유도 8, 95퍼센트의 임계값은 2.306이에요. // Nine bags, eight degrees of freedom, critical value 2.306.
$ 50 ± 2.306 × 2 = 50 ± 4.6   →   (45.4,  54.6) :: 그래서 45.4에서 54.6까지. // So from 45.4 to 54.6.
? 봉지에 55그램이라고 적혀 있다면 믿을 수 있을까요? // The bag says fifty-five grams. Do you believe it?
: 55는 구간 밖이에요. 95퍼센트 신뢰도에서 그럴듯한 값이 아니니 의심할 만하죠. 신뢰구간은 이렇게 주장을 확인하는 데도 쓰입니다. // Fifty-five is outside. It is not plausible at 95 percent confidence. Intervals can check claims too.
: 조건은 무작위로 뽑았는지, 그리고 자료의 모양이에요. 30개 이상이면 대개 괜찮고, 적으면 점그림을 그려서 심하게 기울거나 튀는 값이 없는지 봐야 합니다. // Conditions: random selection, and shape. With thirty or more it is usually fine; with fewer, plot the data and look for strong skew or outliers.
: 과자의 95퍼센트가 45.4에서 54.6 사이라는 뜻이 아니에요. 평균을 잡는 그물이지 과자를 잡는 그물이 아니니까요. // It does not say 95 percent of bags weigh that. The net is for the mean, not for bags.
: 폭을 줄이고 싶다면 더 많이 재거나, 신뢰도를 낮추면 됩니다. // For a narrower interval, weigh more bags or accept less confidence.
: x바 플러스마이너스 t 곱하기 표준오차, 평균을 잡는 그물. // The sample mean, plus or minus t times the standard error: a net for the mean.
# 모평균의 검정
: 상자에 100이라고 적혀 있는데 25개를 재 보니 평균이 103이에요. 진짜로 100이 아닌 걸까요, 우연일까요? // The label says a hundred, but 25 items average 103. Is it really not a hundred, or is it chance?
$ H₀: μ = 100,    Hₐ: μ ≠ 100 :: 귀무가설은 뮤가 100. 엑스바가 아니라 모집단의 평균 뮤로 씁니다. // The null says mu is a hundred: the population's mean, not the sample's.
$ {10|√(25)} = 2 :: s가 10이면 평균의 흔들림은 2예요. // With s of ten, the mean wobbles by about two.
$ t = {103 − 100|2} = 1.5 :: 3만큼 벗어났으니 1.5배. // Three off is 1.5 of those.
? 1.5면 놀라운 일일까요? // Is 1.5 surprising?
$ df = 24,   p-값 ≈ 0.147 || df = 24,   p-value ≈ 0.147 :: 자유도 24에서 양쪽 꼬리를 합치면 0.147. 100번에 15번쯤은 우연히 이럴 수 있어요. // With 24 degrees of freedom, both tails give 0.147: about fifteen times in a hundred by chance.
$ 0.147 > 0.05   →   기각하지 못함 || 0.147 > 0.05   →   fail to reject :: 0.05보다 크니 버리지 못합니다. 평균이 100이 아니라고 할 증거가 부족해요. // Above 0.05, so fail to reject. Not enough evidence that the mean differs from a hundred.
: "평균은 100이다"라고 쓰면 안 돼요. 증거가 부족하다는 것과 맞다는 것은 다릅니다. // Do not write "the mean is a hundred". Lack of evidence is not proof.
$ t = {103 − 100|10} = 0.3 ✗ :: 루트 n으로 나누는 것을 잊고 s로 바로 나누는 실수가 많아요. 한 개가 아니라 평균을 보고 있다는 것을 떠올리세요. // A common slip is dividing by s and forgetting root n. Remember, we are looking at a mean, not one item.
: 순서는 언제나 네 걸음. 가설, 조건, 계산, 결론. 이 틀대로 쓰면 빠뜨리는 것이 없습니다. // Always four steps: hypotheses, conditions, calculation, conclusion. Follow them and nothing is missed.
: 벗어난 만큼 나누기 평균의 흔들림, 자유도 n 빼기 1. // How far off over the mean's wobble, with n minus one degrees of freedom.
# 짝지은 자료
: 다이어트 전과 후의 몸무게를 비교할 때, 사람마다 원래 몸무게가 다른 것은 중요하지 않죠. 각자 얼마나 변했는지만 보면 됩니다. // Comparing weight before and after a diet, it does not matter that people weigh different amounts. Look only at each person's change.
$ 전: 10, 12, 9      후: 13, 13, 11 || before: 10, 12, 9      after: 13, 13, 11 :: 세 사람의 점수예요. // Scores for three people.
$ d = 후 − 전:   3, 1, 2 || d = after − before:   3, 1, 2 :: 사람마다 빼면 3, 1, 2. 두 줄이 한 줄이 되었어요. 이제 앞에서 배운 한 표본 검정과 똑같습니다. // Subtract person by person: three, one, two. Two rows became one, and it is now a one-sample test.
$ H₀: 차이의 평균 = 0 || H₀: mean difference = 0 :: 귀무가설은 "변화가 없다", 차이의 평균이 0이라는 거예요. // The null says no change: the mean difference is zero.
$ d̄ = 2,  s = 1:   t = {2 − 0|1 ÷ √(3)} ≈ 3.46,   df = 2 :: 평균 2, 표준편차 1이면 t는 3.46. 자유도는 사람이 아니라 짝의 수에서 1을 빼서 2입니다. // Mean two and standard deviation one give t of 3.46. Degrees of freedom: pairs minus one, two.
? 두 집단처럼 따로 보면 왜 안 될까요? // Why not treat them as two separate groups?
: 사람마다 원래 실력이 다른 것까지 흔들림에 들어가서, 변화가 묻혀 버려요. 빼기만 하면 그 차이가 깨끗이 사라집니다. 그리고 같은 사람의 두 점수는 서로 독립이 아니에요. // Differences between people would drown the change. Subtracting removes them. Also, two scores from one person are not independent.
: 짝은 꼭 같은 사람이 아니어도 돼요. 쌍둥이, 남편과 아내, 왼쪽 신발과 오른쪽 신발도 짝입니다. // Pairs need not be the same person: twins, couples, or left and right shoes also count.
: 자료의 순서를 섞어도 뜻이 그대로인지 물어보세요. 섞으면 뜻이 깨진다면 짝지은 자료예요. // Ask whether you could shuffle one row without losing meaning. If shuffling ruins it, the data are paired.
: 짝마다 빼서 한 줄로 만든 뒤 한 표본처럼. // Subtract within pairs, then treat it as one sample.
# 두 표본 비교
: 이번에는 서로 아무 상관이 없는 두 집단이에요. 우리 학교 36명과 옆 학교 64명의 평균 점수. 누구와 누구를 짝지을 수가 없죠. // Now two unrelated groups: 36 from our school, 64 from next door. There is no one to pair with whom.
$ H₀: μ₁ = μ₂ :: 귀무가설은 두 모평균이 같다. // The null says the two population means are equal.
$ t = {x̄₁ − x̄₂|√(s₁^2/n₁ + s₂^2/n₂)} :: 평균의 차이를 차이의 흔들림으로 나눠요. 이야기는 늘 같습니다. // The difference in means over the wobble of that difference. Always the same story.
? 흔들림은 빼는 것이 아니라 왜 더할까요? // Why add the wobbles, not subtract?
: 두 평균이 따로따로 흔들리니 차이는 더 많이 흔들려요. 그래서 분산끼리 더합니다. // Both means wobble separately, so the difference wobbles more. We add variances.
$ √({6^2|36} + {8^2|64}) = √(1 + 1) ≈ 1.41 :: s가 6과 8이면 1 더하기 1, 루트 2예요. // With s of six and eight: one plus one, root two.
$ {6|6} + {8|8} = 2 ✗ :: 표준오차끼리 그냥 더하면 2가 되어 틀려요. 제곱해서 더하고 마지막에 루트입니다. // Adding the standard errors directly gives two, which is wrong. Square, add, then root.
$ x̄₁ − x̄₂ = 4   →   t = {4|1.41} ≈ 2.83 :: 평균이 4 차이 난다면 t는 2.83, 꽤 놀라운 차이죠. // If the means differ by four, t is 2.83: quite surprising.
: 자유도는 복잡해서 계산기에 맡겨요. 손으로 할 때는 작은 쪽 표본에서 1을 뺀 수를 쓰면 안전합니다. 두 표본을 합치는 옵션은 "아니오"로 두세요. // Let a calculator find the degrees of freedom. By hand, use the smaller sample minus one. Set "pooled" to no.
: 조건은 두 집단 각각에 대해 확인해야 해요. 무작위인지, 서른이 넘거나 모양이 괜찮은지, 그리고 두 집단이 서로 독립인지. // Check conditions for each group: random, large or well shaped, and independent of each other.
: 따로 뽑은 두 집단은 평균의 차이 나누기 분산의 합의 루트. // For separate groups: difference in means over the root of the added variances.`;
  W.st6 = `
# 산점도 읽기
: 공부 시간과 점수를 점으로 찍으면 두 양이 함께 움직이는 모습이 보여요. 이 그림을 말로 설명하는 순서가 있습니다. // Plot study time against score and you see how they move together. There is an order for describing it.
: 첫째, 방향. 오른쪽으로 갈수록 올라가면 양의 관계, 내려가면 음의 관계예요. // First, direction: rising to the right is positive, falling is negative.
: 둘째, 모양. 직선에 가까운지, 휘어 있는지. // Second, form: straight or curved.
: 셋째, 세기. 점들이 선 가까이에 바짝 모여 있으면 강하고, 구름처럼 퍼져 있으면 약해요. // Third, strength: tight around a line is strong, a loose cloud is weak.
: 넷째, 튀는 점. 다른 점들에서 멀리 떨어진 점이 있는지 봅니다. // Fourth, unusual points far from the rest.
? 이 네 가지만 쓰면 만점일까요? // Are those four enough for full marks?
: 하나가 더 필요해요. 상황입니다. "강한 양의 직선 관계"가 아니라 "공부 시간이 길수록 점수가 높아지는 강한 직선 관계"처럼 써야 해요. // One more: context. Not just "a strong positive linear relationship", but "scores tend to rise with study time".
$ x: 설명변수      y: 반응변수 || x: explanatory      y: response :: 가로에는 설명하는 쪽, 세로에는 따라 변하는 쪽을 놓아요. 공부 시간으로 점수를 예상하니 시간이 가로입니다. // The explaining variable goes across, the responding one goes up. We predict score from time, so time goes across.
: 기울기가 가파르다고 관계가 강한 것은 아니에요. 완만해도 점들이 선에 딱 붙어 있으면 강합니다. // Steep does not mean strong. A gentle slope with points hugging the line is strong.
: 덩어리가 둘로 나뉘어 있으면 그것도 꼭 말하세요. 서로 다른 집단이 섞여 있다는 신호일 수 있어요. // If the points form two clumps, say so. Two different groups may be mixed.
: 방향, 모양, 세기, 튀는 점, 그리고 상황. // Direction, form, strength, unusual points, and context.
# 상관계수 r
: "꽤 강해 보인다"는 사람마다 다르게 느끼죠. 그래서 직선에 얼마나 모여 있는지를 수 하나로 나타낸 것이 상관계수 r이에요. // "Looks fairly strong" depends on who is looking. The correlation r puts it in one number.
$ −1 ≤ r ≤ 1 :: r은 언제나 빼기 1과 1 사이예요. // R always lies between negative one and one.
$ r = 1: ↗ 직선     r = −1: ↘ 직선     r = 0: 직선 관계 없음 || r = 1: ↗ line     r = −1: ↘ line     r = 0: no linear relation :: 1이면 점들이 올라가는 직선 위에 딱, 빼기 1이면 내려가는 직선 위에 딱 놓입니다. // One means exactly on a rising line; negative one, exactly on a falling line.
? 빼기 0.9와 0.6 중 어느 쪽이 더 강할까요? // Which is stronger, negative 0.9 or 0.6?
$ |−0.9| = 0.9 > 0.6 :: 빼기 0.9예요. 부호는 방향일 뿐, 세기는 크기로 봅니다. // Negative 0.9. The sign is only direction; size gives strength.
$ cm → m,    x ↔ y :: 센티미터를 미터로 바꿔도, x와 y를 서로 바꿔도 r은 그대로예요. 표준화한 값으로 계산하기 때문에 단위가 없습니다. // Changing centimetres to metres, or swapping x and y, leaves r alone. It uses standardized values, so it has no units.
$ ∪:   r ≈ 0 :: 조심하세요. r은 직선 관계만 잽니다. 점들이 완벽한 U자를 그려도 r은 0에 가까울 수 있어요. 관계가 없다는 뜻이 아니에요. // Careful: r measures only straight relationships. A perfect U shape can give nearly zero. That does not mean no relationship.
: 그래서 r만 보지 말고 언제나 산점도를 먼저 그려야 합니다. // So always draw the scatterplot first.
: 멀리 떨어진 점 하나가 r을 크게 바꾸기도 해요. 점 하나를 지웠더니 0.9가 0.3이 되는 일도 있습니다. // One far-off point can change r a lot. Removing it may turn 0.9 into 0.3.
: r이 0.8이라는 것은 80퍼센트가 직선 위에 있다는 뜻도, 기울기가 0.8이라는 뜻도 아니에요. // An r of 0.8 does not mean 80 percent of points are on the line, nor that the slope is 0.8.
: 부호는 방향, 크기는 직선에 모인 정도, 단위는 없다. // Sign for direction, size for closeness to a line, no units.
# 최소제곱 회귀직선
: 점들 사이로 가장 알맞은 직선을 그으라고 하면 열 명이 열 가지로 그려요. 모두가 같은 직선을 얻으려면 "가장 알맞다"의 기준이 필요합니다. // Ask ten people to draw the best line and you get ten lines. To agree, we need a rule for "best".
$ Σ (y − ŷ)^2 → 최소 || Σ (y − ŷ)^2 → minimum :: 점마다 직선까지의 세로 거리를 재고, 제곱해서 모두 더해요. 그 합이 가장 작은 직선이 우승입니다. // Measure each point's vertical distance to the line, square, and add. The line with the smallest total wins.
$ ŷ = a + bx :: y 위의 모자는 예상값이라는 표시예요. 답에서 모자를 빼먹으면 감점입니다. // The hat means predicted. Leaving it off costs marks.
$ b = r × {s_y|s_x} = 0.8 × {5|2} = 2 :: 기울기는 r에 세로의 퍼짐 나누기 가로의 퍼짐을 곱해요. 0.8 곱하기 2분의 5, 2입니다. 위아래를 바꾸지 마세요. // The slope is r times the spread of y over the spread of x: two. Do not flip the fraction.
$ a = ȳ − bx̄ :: 절편은 직선이 평균의 점을 꼭 지난다는 것에서 나와요. // The intercept comes from the fact that the line passes through the point of means.
$ x̄ = 10,  ȳ = 50   →   a = 50 − 2 × 10 = 30   →   ŷ = 30 + 2x :: 평균이 10과 50이면 절편은 30. // With means ten and fifty, the intercept is thirty.
? 기울기 2를 말로 어떻게 풀까요? // How do we put the slope of two into words?
: "공부 시간이 1시간 늘 때마다 예상 점수가 평균 2점씩 높아진다." 예상이라는 말과 상황, 단위를 꼭 넣어요. // "For each extra hour of study, the predicted score rises by about two points." Include "predicted", the context and the units.
: 절편은 x가 0일 때의 예상값이에요. 키가 0인 사람처럼 말이 안 되는 경우에는 뜻이 없다고 쓰면 됩니다. // The intercept is the prediction at zero. If zero makes no sense, such as a height of zero, say it has no real meaning.
$ r = 0.5:   x가 2s 위   →   ŷ는 1s 위 || r = 0.5:   x is 2 SD above   →   ŷ is 1 SD above :: 아주 큰 부모의 아이는 크지만 부모만큼은 아닐 때가 많죠. r이 1보다 작아 평균 쪽으로 돌아가는 거예요. 그래서 이름이 회귀입니다. // Very tall parents often have tall children, but not as tall. Because r is below one, predictions move back toward the mean. That is why it is called regression.
: 잔차의 제곱의 합이 가장 작고, 평균의 점을 지나는 직선. // The line with the smallest total of squared residuals, through the point of means.
# 잔차
: 일기예보가 25도라고 했는데 실제로 28도였다면 3도 빗나갔죠. 예상과 실제의 차이가 잔차예요. // The forecast said 25 and it was 28: off by three. That gap is a residual.
$ 잔차 = y − ŷ || residual = y − ŷ :: 언제나 실제 빼기 예상. // Always actual minus predicted.
$ ŷ = 30 + 2 × 8 = 46,    49 − 46 = 3 :: 8시간 공부해 49점을 받은 학생은 예상이 46점, 잔차는 3이에요. // Someone who studied eight hours and scored 49 was predicted 46, so the residual is three.
? 잔차가 양수면 점은 직선의 위일까요 아래일까요? // Positive residual: is the point above or below the line?
: 위예요. 예상보다 잘한 거죠. 음수면 아래, 예상보다 못한 것이고요. // Above: better than predicted. Negative is below.
$ Σ 잔차 = 0 || Σ residuals = 0 :: 최소제곱 직선에서는 잔차를 모두 더하면 언제나 0이에요. 그래서 합으로는 얼마나 잘 맞는지 알 수 없습니다. // For this line the residuals always add to zero, so their sum does not tell how good the fit is.
: 대신 잔차 그림을 그려요. 가로는 그대로, 세로에 잔차를 찍습니다. // Instead, plot the residuals against x.
$ 무늬 없음 ✓      ∪ ✗      ◁ ✗ || no pattern ✓      ∪ ✗      ◁ ✗ :: 아무렇게나 흩어지면 직선이 알맞고, U자면 곡선이 필요해요. 나팔처럼 벌어지면 어떤 곳에서는 예상을 덜 믿어야 합니다. // Random scatter means a line fits. A U needs a curve. A fan shape means predictions are less reliable in some places.
: 산점도가 거의 직선처럼 보여도 잔차 그림에서 숨은 휘어짐이 드러나곤 해요. 돋보기 같은 그림이죠. // A plot that looks straight may reveal a hidden bend here. It works like a magnifying glass.
$ s = √({Σ (y − ŷ)^2|n − 2}) :: 잔차의 표준편차 s는 예상이 보통 얼마나 빗나가는지를 y의 단위로 알려 줍니다. // The standard deviation of residuals tells how far off predictions typically are, in y's units.
: 실제 빼기 예상, 무늬가 없어야 직선이 알맞다. // Actual minus predicted, and no pattern means a line fits.
# 결정계수 r²
: 친구들의 점수가 제각각인 까닭은 여러 가지예요. 공부 시간, 잠, 운. 그중 공부 시간이 설명해 주는 몫이 얼마인지 알려 주는 것이 r 제곱입니다. // Scores differ for many reasons: study time, sleep, luck. R squared says how much of that study time accounts for.
: 먼저 아무것도 모른다면 모두 평균 점수라고 예상하겠죠. 그때 빗나간 정도를 100퍼센트라고 해요. // Knowing nothing, you would predict the mean for everyone. Call those misses 100 percent.
: 회귀직선을 쓰면 빗나간 정도가 줄어들어요. 줄어든 비율이 r 제곱입니다. // The regression line shrinks the misses. The share removed is r squared.
$ r = 0.7   →   r^2 = 0.49 :: r이 0.7이면 0.49, 49퍼센트예요. 0.7이 꽤 커 보여도 절반이 안 되죠. // For r of 0.7 it is 0.49. Even 0.7 explains less than half.
? 이 49퍼센트를 말로 어떻게 풀까요? // How do we say it in words?
: "점수의 변동 가운데 49퍼센트가 공부 시간과의 직선 관계로 설명된다." 이 틀을 외워서 y와 x만 바꾸면 됩니다. // "Forty-nine percent of the variation in scores is explained by the linear relationship with study time." Learn this frame and swap in your variables.
: "49퍼센트가 맞았다"거나 "점의 49퍼센트가 직선 위에 있다"는 말은 틀려요. // "Forty-nine percent are correct" or "on the line" is wrong.
$ r^2 = 0.64,   b < 0   →   r = −0.8 :: 거꾸로 r을 구할 때는 부호를 조심하세요. 기울기가 음수면 r도 음수예요. 루트만 씌워서 0.8이라고 하면 틀립니다. // Going back to r, mind the sign. If the slope is negative, so is r. A bare root would give the wrong sign.
$ 1 − 0.49 = 0.51 :: 나머지 51퍼센트는 잠이나 운처럼 이 직선이 모르는 까닭이에요. // The other 51 percent comes from things the line does not know, like sleep and luck.
: r 제곱이 크다고 직선이 알맞다는 뜻은 아니니, 잔차 그림을 꼭 함께 보세요. // A large value does not prove a line is right. Check the residual plot too.
: y가 제각각인 까닭 가운데 직선이 설명한 몫. // The share of y's variation that the line explains.
# 조심할 점
: 아이스크림이 많이 팔리는 날 물놀이 사고도 많아요. 아이스크림이 사고를 일으킬까요? 아니죠, 더운 날씨가 둘 다 늘린 거예요. // On days with high ice cream sales there are more drownings. Does ice cream cause them? No, hot weather raises both.
$ x ← 더위 → y || x ← heat → y :: 이렇게 뒤에 숨어서 둘을 함께 움직이는 것을 잠재변수라고 해요. 그래서 상관이 있다고 원인은 아닙니다. // Something hidden that moves both is a lurking variable. So correlation is not causation.
: 두 번째 조심할 것은 범위 밖의 예상, 외삽이에요. // Second, beware of predicting outside the range: extrapolation.
? 5세부터 12세까지의 키로 만든 직선으로 30세의 키를 예상하면 어떻게 될까요? // Use a line from ages five to twelve to predict height at thirty. What happens?
$ 77 + 6.5 × 30 = 272 cm ✗ :: 1년에 6.5센티미터씩 계속 큰다고 보면 2미터 72가 나와요! 자료가 없는 곳에서는 직선이 이어진다는 보장이 없습니다. // At 6.5 centimetres a year you get 2.72 metres! Nothing guarantees that the line continues where there is no data.
: 세 번째는 힘센 점이에요. 가로로 멀리 떨어진 점 하나가 직선을 자기 쪽으로 확 끌어당길 수 있어요. 시소 끝에 앉은 사람처럼요. // Third, influential points. One point far out sideways can drag the whole line, like someone at the end of a seesaw.
: 이런 점이 있으면 넣고 한 번, 빼고 한 번 계산해서 얼마나 달라지는지 비교해 보세요. 마음대로 지워 버리면 안 됩니다. // Compute with and without it and compare. Do not simply delete it.
: 평균으로 만든 자료도 조심해야 해요. 도시별 평균끼리의 상관은 한 사람 한 사람의 상관보다 훨씬 강해 보입니다. // Be careful with averages. Correlations between city averages look much stronger than between individuals.
$ ŷ → x ✗ :: y로 x를 예상하고 싶으면 이 식을 뒤집지 말고, 직선을 새로 구해야 해요. // To predict x from y, do not turn the equation around; fit a new line.
: 범위 밖을 믿지 말고, 원인이라 말하지 말고, 힘센 점을 살핀다. // Do not trust it outside the range, do not claim cause, and watch for influential points.`;
})(typeof window !== 'undefined' ? window : globalThis);
