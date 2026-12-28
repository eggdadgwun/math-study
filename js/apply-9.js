/* AP Statistics 응용 카드 (st1~st6). 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.applyText;

  W.st1 = `
# 급식 설문, 누구에게 물을까? // Lunch survey: whom do we ask?
@ hist; 9:320; 10:240; 11:240 :: 학년별 학생 수. 모두 800명 // Students in each grade, 800 in all
k 1,2
~ 학생 800명인 학교에서 급식 만족도를 알아보려고 40명에게만 물어요. 9학년 320명, 10학년 240명, 11학년 240명이에요. // A school of 800 will ask only 40 students about lunch: 320 are in Grade 9, 240 in Grade 10 and 240 in Grade 11.
? 학년마다 의견이 많이 다를 것 같아요. 어떤 방법으로 뽑으면 좋고, 학년마다 몇 명씩 뽑아야 할까요? // Opinions probably differ by grade. Which method is best, and how many should come from each grade?
- 비슷한 사람끼리 층을 나눈다 // Divide into strata of similar people
- 층의 크기에 비례해서 무작위로 뽑는다 // Sample at random in proportion to each stratum
> 층화추출 (층 = 학년) || stratified sample (strata = grades)
> 비율 {40|800} = {1|20} || fraction {40|800} = {1|20}
> 320 ÷ 20 = 16, 240 ÷ 20 = 12, 12 (명) || 320 ÷ 20 = 16, 240 ÷ 20 = 12, 12
^ 16 + 12 + 12 = 40
? 학생 명단으로 계통추출을 하려면 어떻게 할까요? // How would you take a systematic sample from the student list?
> 800 ÷ 40 = 20
> 1~20에서 무작위로 하나 뽑고 20씩 건너뛴다 || pick a random start from 1 to 20, then take every 20th
? 32개 반 가운데 2개 반을 무작위로 골라 그 반 전체에게 물었어요. 이 방법의 이름과 약점은 무엇일까요? // Two of the 32 classes are chosen at random and everyone in them is asked. Name the method and its weakness.
> 집락추출 || cluster sample
> 한 반 학생끼리 비슷하면 학교 전체를 닮지 않는다 || if classmates are alike, they may not reflect the school
! 점심 줄 맨 앞의 40명에게 물으면 된다 :: 급식을 좋아하는 학생만 모인다. 편의추출은 믿을 수 없다 // Ask the first 40 in the lunch line :: They are the ones who like it. A convenience sample cannot be trusted
* 층화는 모든 층에서 조금씩, 집락은 몇 묶음을 통째로. // Strata: some from every group. Clusters: all of a few groups.
---
: 800명 모두에게 물어보기는 힘들어요. 40명만으로 학교 전체의 마음을 알 수 있을까요? // Asking all 800 is hard. Can 40 students speak for the whole school?
: 국을 한 숟갈만 떠서 간을 보는 것과 같아요. 잘 저은 국이라면 한 숟갈이면 충분하죠. // It is like tasting soup. If it is well stirred, one spoon is enough.
? 그런데 점심 줄 맨 앞에 선 40명에게 물으면 어떤 답이 나올까요? // But what if you ask the first 40 in the lunch line?
: 당연히 급식을 좋아하는 사람들이겠죠! 국을 젓지 않고 위에만 뜬 거예요. // Lunch lovers, of course! That is skimming the top without stirring.
$ {40|800} = {1|20} :: 그래서 학년마다 똑같이 20분의 1씩, 제비로 뽑아요. // So take one twentieth of each grade, by lot.
$ 16,  12,  12 :: 9학년 16명, 나머지는 12명씩. 작은 학교 모형이 만들어졌네요. // 16 from Grade 9 and 12 from each of the others: a miniature school.
: 층화추출은 모든 학년에서 조금씩, 집락추출은 몇 반을 통째로. 이 둘을 가장 많이 헷갈려요. // Strata take a little from every grade. Clusters take a few classes whole. These two get mixed up the most.
: 무작위라는 말은 아무렇게나가 아니라, 모두에게 똑같은 기회를 준다는 뜻이에요. // Random does not mean careless. It means everyone gets a fair chance.
# 전화 투표의 함정 // The trap in a call-in poll
@ tb; ,찬성//yes,전체//asked,%/전화//call-in,340,400,85/무작위//random,260,500,52 :: 같은 질문에 대한 두 가지 조사 // Two surveys on the same question
k 3,1
~ 라디오에서 "숙제를 없앨까요?"라고 묻고 전화를 받았더니 400명 가운데 340명이 찬성했어요. 무작위로 뽑은 500명에게 물으니 찬성은 260명이었어요. // A radio show asked listeners to call in: "Should homework be banned?" Of 400 callers, 340 said yes. In a random sample of 500 people, 260 said yes.
? 두 조사의 찬성 비율은 왜 이렇게 다를까요? 어느 쪽을 믿어야 할까요? // Why are the two results so different, and which should we believe?
- 누가 답했는지 살펴본다 // Look at who answered
- 편향이 어느 쪽으로 생기는지 말한다 // Say which way the bias goes
> {340|400} = 85%, {260|500} = 52%
> 전화는 의견이 강한 사람만 건다 || only people with strong opinions call :: 자발적 응답 편향 // Voluntary response bias
> 85%는 참값보다 클 것이다 || 85% is probably too high
> 무작위 조사를 믿는다 || trust the random sample
^ 편향은 방향이 있어요. "크게 나왔다"처럼 방향까지 말해야 해요. // Bias has a direction. Say whether it is too high or too low.
? 라디오에서 4000명의 전화를 받았다면 더 믿을 만할까요? // Would 4000 callers be more trustworthy?
> 아니다. 편향은 사람을 늘려도 사라지지 않는다 || no: a bigger sample does not remove bias
? "건강을 해치는 숙제를 없애야 할까요?"라고 물으면 무엇이 문제일까요? 고쳐 보세요. // What is wrong with "Should we ban homework, which harms our health?" Fix it.
> 답을 이끄는 질문 (응답 편향) || a leading question (response bias)
> "숙제를 없애는 것에 찬성하나요, 반대하나요?" || "Do you support or oppose banning homework?"
! 400명이나 답했으니 믿을 만하다 :: 몇 명인지보다 어떻게 뽑았는지가 먼저다 // 400 is plenty, so trust it :: How they were chosen matters before how many
* 큰 표본도 잘못 뽑으면 크게 틀린다. // A big sample chosen badly is just badly wrong.
---
: 라디오에서 85퍼센트가 찬성했다고 해요. 그런데 이 숫자를 믿어도 될까요? // The radio says 85 percent agree. Should we believe it?
? 여러분은 언제 방송국에 전화를 걸고 싶어질까요? // When would you bother to call a radio station?
: 화가 났거나 정말 간절할 때죠. 별 생각이 없는 사람은 걸지 않아요. // When you are angry or really care. People who do not mind never call.
$ 85%   vs   52% :: 그래서 무작위로 물으면 52퍼센트. 33퍼센트포인트나 부풀려져 있었어요. // Ask at random and you get 52 percent. The poll was inflated by 33 points.
: 그럼 전화를 더 많이 받으면 될까요? 아니에요. 비뚤어진 저울로 백 번을 재도 비뚤어진 값이죠. // Would more calls help? No. Weigh yourself a hundred times on a crooked scale and it is still wrong.
$ 1936:   2 400 000 :: 1936년 미국의 한 잡지는 240만 명에게 물었는데도 대통령 선거를 틀리게 예측했어요. // In 1936 an American magazine asked 2.4 million people and still got the election wrong.
: 자동차와 전화가 있는 부자들의 명단에서 주로 뽑았거든요. 그때는 귀한 물건이었어요. // Its names came mostly from lists of car and phone owners, who were well off in those days.
: 뉴스에서 퍼센트를 보면 먼저 물어보세요. 누구에게, 어떻게 물었나요? // When you see a percentage in the news, ask first: whom did they ask, and how?
# 새 비료는 정말 효과가 있을까? // Does the new fertilizer really work?
@ blocks2 :: 위는 창가, 아래는 그늘. 저마다 무작위로 반(빨강)은 새 비료, 반(초록)은 보통 비료 // Window above, shade below. In each, a random half (red) gets the new fertilizer and half (green) the usual
k 4,5
~ 새 비료의 효과를 알아보려고 토마토 화분 40개를 준비했어요. 20개는 창가에, 20개는 그늘에 있어요. // To test a new fertilizer there are 40 tomato pots: 20 by the window and 20 in the shade.
? 창가의 화분에만 새 비료를 주면 왜 안 될까요? 제대로 된 실험을 설계하세요. // Why not give the new fertilizer just to the window pots? Design a proper experiment.
- 비료 말고 다른 차이가 있는지 본다 // Look for differences other than the fertilizer
- 같은 조건끼리 묶고 그 안에서 무작위로 나눈다 // Block by condition, then randomize inside each block
> 햇빛과 비료의 효과가 섞인다 (교란) || sunlight and fertilizer are mixed up (confounding)
> 창가 20개 → 무작위로 10개씩, 그늘 20개 → 무작위로 10개씩 || window 20 → 10 and 10 at random; shade 20 → 10 and 10 at random :: 블록 설계 // Randomized block design
> 한쪽은 새 비료, 한쪽은 보통 비료를 주고 비교한다 || new fertilizer for one, the usual for the other, and compare
^ 비교, 무작위 배정, 여러 개로 되풀이하기. 세 조건을 모두 갖췄어요. // Comparison, random assignment and replication are all there.
? 새 비료 쪽이 뚜렷하게 더 컸어요. "비료 때문에 컸다"고 말해도 될까요? // The new-fertilizer plants grew clearly taller. May we say the fertilizer caused it?
> 된다. 무작위로 나누었으므로 || yes, because of random assignment
? 1000명을 무작위로 뽑아 물었더니 아침을 먹는 학생의 성적이 높았어요. 무엇까지 말할 수 있을까요? // In a random sample of 1000 students, breakfast eaters had higher marks. What may we conclude?
> 모집단에도 이런 관계가 있다 || the link holds in the population :: 무작위로 뽑았으므로 // Because of random selection
> 아침 때문이라고는 할 수 없다 || but not that breakfast causes it :: 무작위로 나눈 실험이 아니다 // There was no random assignment
! 관찰만으로 원인을 알 수 있다 :: 원인은 무작위로 나눈 실험에서만 말할 수 있다 // Observation shows the cause :: Only a randomized experiment can
* 무작위로 뽑으면 넓게, 무작위로 나누면 원인까지. // Random selection lets you generalize; random assignment lets you claim a cause.
---
: 새 비료를 준 토마토가 쑥쑥 자랐어요. 비료 덕분일까요? // The tomatoes with the new fertilizer shot up. Was it the fertilizer?
? 그런데 그 화분들이 모두 창가에 있었다면요? // But what if all of them were by the window?
: 햇빛 덕분일 수도 있죠! 둘의 효과가 섞여 버려서 아무 말도 할 수 없어요. 이걸 교란이라고 해요. // Then maybe it was the sun! The two effects are tangled. That is confounding.
$ 20 → 10 + 10,    20 → 10 + 10 :: 그래서 창가끼리, 그늘끼리 묶은 다음, 동전을 던져 반씩 나눠요. // So block the window pots and the shade pots, then split each by a coin flip.
: 이제 두 무리는 햇빛도 같고, 우리가 모르는 차이까지도 골고루 섞였어요. 다른 건 비료뿐이죠. // Now both groups get the same sun, and even differences we do not know about are shared out. Only the fertilizer differs.
$ 뽑기 → 넓게,    나누기 → 원인 || select → generalize,    assign → cause :: 이 두 가지 무작위를 구별하는 것이 통계의 핵심이에요. // Telling these two kinds of random apart is the heart of statistics.
: 아침을 먹는 학생이 성적이 좋다? 아침 때문인지, 일찍 자는 습관 때문인지는 아직 몰라요. // Breakfast eaters get better marks? It may be the breakfast, or simply going to bed early.
: 새 약도 반드시 이 방법으로 시험해요. 가짜 약을 받은 무리와 비교해서요. // New medicines are always tested this way, against a group given a dummy pill.
`;

  W.st2 = `
# 여론조사: 정말 과반수일까? // Is it really a majority?
@ conf; 0.501; 0.55; 0.599; 0.5; 0.46; 0.64 :: 95% 신뢰구간. 점선은 과반수의 경계 0.5 // The 95% confidence interval. The dashed line is the majority mark, 0.5
k 3,4,1
~ 무작위로 뽑은 유권자 400명 가운데 220명이 새 공원을 짓는 데 찬성했어요. // In a random sample of 400 voters, 220 support a new park.
? 모비율의 95% 신뢰구간을 구하고, 과반수가 찬성한다고 말해도 되는지 판단하세요. // Find the 95% confidence interval for the population proportion, and decide whether a majority supports it.
- 조건을 확인하고 표본비율을 구한다 // Check conditions and find the sample proportion
- p̂ ± 1.96 × 표준오차 // p̂ ± 1.96 × standard error
> p̂ = {220|400} = 0.55 :: 성공 220, 실패 180이 모두 10 이상 // 220 successes and 180 failures, both at least 10
> SE = √(0.55 × 0.45 ÷ 400) ≈ 0.0249
> 0.55 ± 0.049 → (0.501, 0.599)
> 구간 전체가 0.5보다 크다 → 과반수라고 할 근거가 있다 || the whole interval is above 0.5 → evidence of a majority
^ 아슬아슬해요. 99%로 하면 (0.486, 0.614)라서 0.5가 들어와요. // It is close: at 99% it is (0.486, 0.614), which contains 0.5.
? "참값이 이 구간에 있을 확률이 95%"라고 말하면 왜 틀릴까요? // Why is it wrong to say "there is a 95% chance the true value is in this interval"?
> 참값은 정해져 있다. 변하는 것은 구간이다 || the true value is fixed; the interval is what varies
> 이 방법으로 만든 구간의 약 95%가 참값을 담는다 || about 95% of intervals made this way capture it
? 찬성 비율이 A 도시 200명 중 120명, B 도시 200명 중 90명이에요. 차의 95% 신뢰구간을 구하고 해석하세요. // City A: 120 of 200 in favour. City B: 90 of 200. Find and interpret the 95% interval for the difference.
> 0.60 − 0.45 = 0.15, SE = √(0.24 ÷ 200 + 0.2475 ÷ 200) ≈ 0.0494
> (0.053, 0.247) :: 0이 없으므로 A의 비율이 더 높다고 할 수 있다 // 0 is not inside, so A's proportion is higher
! 55%가 찬성했으니 당연히 과반수다 :: 표본은 늘 조금 흔들린다. 구간이 0.5를 피하는지 본다 // 55% said yes, so of course it is a majority :: Samples wobble. See whether the interval avoids 0.5
* 숫자 하나 대신 구간으로 말한다. // Answer with an interval, not a single number.
---
: 400명에게 물었더니 55퍼센트가 찬성. 그럼 도시 전체에서도 과반수가 찬성할까요? // 55 percent of 400 people agree. So does a majority of the whole city?
? 다른 400명을 뽑았다면 똑같이 55퍼센트가 나왔을까요? // Would another 400 give exactly 55 again?
: 아니겠죠. 53일 수도, 57일 수도 있어요. 표본은 뽑을 때마다 조금씩 흔들려요. // No. Perhaps 53, perhaps 57. Every sample wobbles a little.
$ SE = √(0.55 × 0.45 ÷ 400) ≈ 0.025 :: 그 흔들림의 크기가 표준오차, 여기서는 2.5퍼센트포인트예요. // The size of the wobble is the standard error: here 2.5 points.
$ 1.96 × 0.025 ≈ 0.049 :: 약 두 배를 양쪽으로 벌리면 95퍼센트 신뢰구간이 돼요. // Stretch about twice that each way and you have a 95 percent interval.
$ (0.501,  0.599) :: 구간의 아래 끝이 0.501. 0.5를 아슬아슬하게 넘었네요! 과반수라고 말해도 좋아요. // The low end is 0.501. It just clears one half! You may say majority.
: 고리 던지기와 같아요. 말뚝은 가만히 있고 우리가 고리를 던져요. 백 번 던지면 95번쯤 걸리는 고리죠. // It is ring toss. The peg stands still and we throw rings that land on it about 95 times in 100.
: 그러니 95퍼센트는 이 구간 하나가 아니라, 던지는 방법에 대한 말이에요. // So the 95 percent is about the method of throwing, not about this one ring.
# 몇 명에게 물어야 할까? // How many people should we ask?
@ hist; 100:9.8; 400:4.9; 1068:3; 1600:2.45 :: 표본의 크기와 오차의 한계(%). 4배로 늘려야 반으로 준다 // Sample size and margin of error (%). It takes 4 times as many to halve it
k 5,4
~ 선거 여론조사를 하려고 해요. 95% 신뢰도로 오차의 한계를 3% 이하로 하고 싶어요. // You are planning an election poll and want a margin of error of at most 3% with 95% confidence.
? 적어도 몇 명에게 물어야 할까요? // How many people do you need at least?
- 비율을 모르니 가장 불리한 0.5로 계산한다 // The proportion is unknown, so use the worst case, 0.5
- 오차의 한계의 식을 n으로 푼다 // Solve the margin formula for n
> 1.96√(0.5 × 0.5 ÷ n) ≤ 0.03
> n ≥ ({1.96|0.03})^2 × 0.25 ≈ 1067.1
> 1068명 || 1068 people :: 늘 올림한다 // Always round up
^ 1067명이면 3%를 아주 조금 넘어요. // With 1067 it is just over 3%.
? 오차의 한계를 1.5%로 반으로 줄이려면 몇 명쯤 필요할까요? // About how many are needed to halve the margin to 1.5%?
> 약 4배 → 약 4269명 || about 4 times → about 4269 :: n은 제곱근 안에 있다 // n is inside the square root
? 예전 조사에서 비율이 약 0.1이었어요. 오차의 한계 3%에 필요한 사람 수를 다시 구하세요. // An earlier survey gave about 0.1. Recalculate for a 3% margin.
> ({1.96|0.03})^2 × 0.1 × 0.9 ≈ 384.2 → 385명 || ({1.96|0.03})^2 × 0.1 × 0.9 ≈ 384.2 → 385 people
! 캐나다는 사람이 많으니 더 많이 물어야 한다 :: 모집단의 크기는 식에 없다. 표본의 크기가 정한다 // Canada is big, so ask more people :: Population size is not in the formula. Sample size decides
* 정확도를 2배로 하려면 4배의 사람이 필요하다. // Twice the accuracy takes four times the people.
---
: 뉴스의 여론조사를 보면 거의 언제나 천 명쯤에게 물어요. 왜 하필 천 명일까요? // Polls in the news nearly always ask about a thousand people. Why a thousand?
$ 1.96√({p(1 − p)|n}) :: 오차의 한계예요. 우리가 정할 수 있는 건 n뿐이죠. // This is the margin of error. The only thing we control is n.
? 아직 묻지도 않았는데 p에는 무엇을 넣을까요? // What do we put for p before we have asked anyone?
$ p = 0.5   →   0.25 :: 가장 흔들림이 큰 0.5를 넣어요. 그러면 어떤 결과가 나와도 안심이에요. // Use 0.5, where the wobble is largest. Then you are safe whatever happens.
$ n ≥ 1067.1   →   1068 :: 풀어 보면 1068명. 뉴스의 천 명은 바로 3퍼센트 때문이었어요! // It gives 1068. The thousand in the news comes from that 3 percent!
$ 3% → 1.5%:    × 4 :: 두 배로 정확해지려면 네 배의 사람이 필요해요. 돈도 네 배. 그래서 대부분 3퍼센트에서 멈추죠. // Twice as accurate takes four times the people and the money. So most polls stop at 3.
: 신기하게도 작은 섬이든 큰 나라든 필요한 사람 수는 거의 같아요. // Strangely, a small island and a huge country need about the same number.
: 국이 큰 솥에 있든 작은 냄비에 있든, 잘 저었다면 간을 보는 데는 한 숟갈이면 되니까요. // Big pot or small pan, one spoon is enough if the soup is well stirred.
# 빨간 사탕이 너무 많아! // Too many red candies!
@ be; 2; 3.5; 0:0.20; 2:0.28 :: 표본비율의 분포. 평균 0.2, 표준편차 0.04 // The distribution of the sample proportion: mean 0.2, standard deviation 0.04
k 2,1
~ 사탕 공장은 빨간 사탕이 20%라고 말해요. 무작위로 100개를 꺼냈더니 28개가 빨간색이었어요. // A candy maker says 20% of its candies are red. In a random 100, there were 28 red.
? 공장의 말이 맞다면, 100개 가운데 빨간 사탕이 28% 이상 나올 확률은 얼마일까요? // If the claim is true, what is the chance of 28% or more red in 100?
- 표본비율의 평균과 표준편차를 구한다 // Find the mean and standard deviation of p̂
- 표준화해서 확률을 구한다 // Standardize and find the probability
> 평균 0.2, 표준편차 √(0.2 × 0.8 ÷ 100) = 0.04 || mean 0.2, SD √(0.2 × 0.8 ÷ 100) = 0.04
> z = {0.28 − 0.20|0.04} = 2
> P(Z ≥ 2) ≈ 0.023 :: 약 2.3%, 100번에 두 번쯤 // About 2.3%: twice in 100
^ np = 20, n(1 − p) = 80. 모두 10 이상이라 정규분포로 봐도 돼요. // np = 20 and n(1 − p) = 80 are both at least 10, so the normal model is fine.
? 25개를 꺼내 7개(28%)가 나왔다면 더 놀라울까요, 덜 놀라울까요? // Would 7 red out of 25 (also 28%) be more or less surprising?
> 표준편차 √(0.16 ÷ 25) = 0.08 → z = 1 || SD √(0.16 ÷ 25) = 0.08 → z = 1 :: 덜 놀랍다. 약 16% // Less: about 16%
? 표본비율이 0.12와 0.28 사이에 들어올 확률은 약 몇 %일까요? (100개일 때) // For 100 candies, about how likely is a sample proportion between 0.12 and 0.28?
> 평균 ± 2 표준편차 → 약 95% || mean ± 2 SD → about 95%
! 20%라고 했으니 100개면 늘 20개이다 :: 우연히 흔들린다. 흔들림의 크기를 표준편차로 잰다 // 20% means always 20 in 100 :: Chance makes it vary. The standard deviation measures how much
* 표본이 커질수록 표본비율은 참값 곁에 모인다. // The larger the sample, the closer p̂ stays to the truth.
---
: 사탕을 100개 꺼냈더니 빨간 게 28개. 공장은 20퍼센트라고 했는데, 거짓말일까요? // You draw 100 candies and 28 are red. The factory says 20 percent. Are they lying?
? 공장의 말이 맞아도 우연히 28개가 나올 수 있지 않을까요? // Could 28 happen by chance, even if they are honest?
: 물론이죠. 문제는 얼마나 자주 그런 일이 생기느냐예요. // Of course. The question is how often.
$ √(0.2 × 0.8 ÷ 100) = 0.04 :: 100개씩 꺼내면 비율은 보통 4퍼센트포인트쯤 흔들려요. // With 100 candies, the proportion usually wobbles by about 4 points.
$ z = {0.08|0.04} = 2 :: 8퍼센트포인트 차이는 보통 흔들림의 두 배. // Being 8 points off is twice the usual wobble.
$ P(Z ≥ 2) ≈ 0.023 :: 그런 일은 100번에 두 번쯤. 드물지만 없는 일은 아니에요. // That happens about twice in 100: rare, but not impossible.
: 25개만 꺼냈다면 28퍼센트는 흔한 일이에요. 같은 퍼센트라도 표본의 크기가 놀라움을 정하죠. // In a bag of 25, 28 percent is ordinary. The same percentage can be surprising or not, depending on the size.
: 이렇게 놀라움을 숫자로 재는 것이 다음 단원, 가설검정이에요. // Putting a number on surprise is the next unit: hypothesis tests.
`;

  W.st3 = `
# 콜라 맛을 정말 구별할까? // Can they really taste the difference?
@ be; 1.98; 3.5; 0:0.5; 1.98:0.64 :: 찍기만 했을 때 맞힌 비율의 분포 // The proportion right if they are only guessing
k 1,2,3
~ 친구가 두 회사의 콜라를 맛으로 구별할 수 있대요. 눈을 가리고 50번 시험했더니 32번 맞혔어요. // A friend claims to tell two colas apart by taste. Blindfolded, they got 32 right out of 50.
? 친구는 정말 구별하는 걸까요, 그냥 운이 좋았던 걸까요? 유의수준 5%로 검정하세요. // Is it real skill or just luck? Test at the 5% level.
- 찍었다고 가정하고(p = 0.5) 얼마나 놀라운지 잰다 // Assume guessing (p = 0.5) and measure the surprise
- p-값을 0.05와 비교한다 // Compare the p-value with 0.05
> H₀: p = 0.5, H₁: p > 0.5
> z = {0.64 − 0.50|√(0.25 ÷ 50)} ≈ {0.14|0.0707} ≈ 1.98
> p-값 ≈ 0.024 < 0.05 || p-value ≈ 0.024 < 0.05
> H₀를 버린다. 구별한다고 할 근거가 있다 || reject H₀: there is evidence of real skill
^ 찍는 사람 100명 가운데 두세 명만 이만큼 맞혀요. // Only 2 or 3 guessers in 100 would do this well.
? 50번에 29번 맞혔다면 결론은 어떻게 될까요? // What if they had got 29 right?
> z = {0.58 − 0.5|0.0707} ≈ 1.13, p-값 ≈ 0.13 || z = {0.58 − 0.5|0.0707} ≈ 1.13, p-value ≈ 0.13
> H₀를 버리지 못한다 || do not reject H₀ :: 구별 못 한다고 증명된 것은 아니다 // This does not prove they cannot
? p-값 0.024의 뜻을 한 문장으로 쓰세요. // Write the meaning of the p-value 0.024 in one sentence.
> 찍기만 한다면, 32번 이상 맞힐 확률이 약 2.4%이다 || if they only guess, the chance of 32 or more right is about 2.4%
! p-값은 친구가 찍고 있을 확률이다 :: 찍고 있다고 가정했을 때 이런 결과가 나올 확률이다 // The p-value is the chance that they are guessing :: It is the chance of such a result if they were
* 아무 일도 없다고 가정하고, 그래도 놀라운지 본다. // Assume nothing is going on, then see if you are still surprised.
---
: 친구가 눈을 감고도 콜라 맛을 구별한대요. 50번 중에 32번을 맞혔어요. 진짜일까요? // Your friend says they can tell colas apart blindfolded. 32 out of 50. Is it real?
? 그냥 찍어도 25번은 맞을 텐데, 32번이면 충분히 많은 걸까요? // Guessing gets about 25. Is 32 enough to be convincing?
$ H₀: p = 0.5 :: 재판과 똑같아요. 일단 무죄, 그러니까 그냥 찍었다고 가정해요. // It is like a trial. Start by presuming innocence: they are just guessing.
$ z = {0.14|0.0707} ≈ 1.98 :: 찍는 사람의 보통 흔들림보다 두 배 가까이 멀리 있네요. // That is nearly twice the usual wobble of a guesser.
$ p ≈ 0.024 :: 찍기만 해서 이만큼 맞힐 확률은 2.4퍼센트. 백 명 중 두세 명이에요. // The chance of a guesser doing this well is 2.4 percent.
: 5퍼센트보다 드무니까, 찍었다는 가정을 버려요. 친구의 혀를 믿어 주기로 해요! // Rarer than 5 percent, so drop the guess idea. We believe your friend's tongue!
: 만약 29번이었다면요? 그때는 증거가 부족한 거지, 거짓말이라고 증명된 게 아니에요. // And with 29? Then the evidence is too weak. It does not prove a lie.
: 재판에서 증거 부족이 결백의 증명은 아닌 것과 같답니다. // Just as in court, not enough evidence is not the same as proof of innocence.
# 화재경보기의 두 가지 실수 // Two mistakes a smoke alarm can make
@ tb; ,불이 없다//no fire,불이 났다//fire/울린다//rings,1종//Type I,맞다//right/조용하다//silent,맞다//right,2종//Type II :: 귀무가설은 "불이 없다" // The null hypothesis is "there is no fire"
k 4,1
~ 화재경보기는 늘 "불이 없다"는 가설을 검정하고 있어요. 증거가 충분하면 울려요. // A smoke alarm is always testing the hypothesis "there is no fire". It rings when there is enough evidence.
? 1종 오류와 2종 오류는 각각 어떤 상황일까요? 어느 쪽이 더 위험하고, 유의수준 α를 어떻게 정하는 것이 좋을까요? // What are the Type I and Type II errors here? Which is more dangerous, and how should α be set?
- 1종: 참인 H₀를 버린다 // Type I: rejecting a true H₀
- 2종: 거짓인 H₀를 버리지 못한다 // Type II: failing to reject a false H₀
> 1종: 불이 없는데 울린다 (토스트 연기) || Type I: it rings with no fire (burnt toast)
> 2종: 불이 났는데 조용하다 || Type II: a fire, and silence
> 2종이 훨씬 위험하다 → α를 크게 해 민감하게 만든다 || Type II is far worse → use a larger α, a sensitive alarm
^ α를 키우면 헛울림은 늘지만 놓치는 불은 줄어요. // A larger α means more false alarms but fewer missed fires.
? 표본의 크기를 그대로 두고 α를 0.05에서 0.01로 줄이면 검정력은 어떻게 될까요? // With the same sample size, what happens to the power if α goes from 0.05 to 0.01?
> 작아진다 || it decreases :: H₀를 버리기 어려워져 2종 오류가 늘어난다 // Rejecting is harder, so Type II errors increase
? 새 약 1000가지 가운데 실제로 효과가 있는 것은 100가지예요. α = 0.05, 검정력 0.8로 검정하면 "효과 있음"이 나온 약 가운데 실제로는 효과가 없는 것의 비율은 얼마일까요? // Of 1000 new drugs, only 100 really work. Testing with α = 0.05 and power 0.8, what fraction of the "effective" results are wrong?
> 맞는 발견 100 × 0.8 = 80 || true finds 100 × 0.8 = 80
> 헛발견 900 × 0.05 = 45 || false finds 900 × 0.05 = 45
> {45|80 + 45} = 36% :: 그래서 실험을 되풀이해 확인한다 // That is why results are repeated
! α = 0.05 이면 결론의 95%가 맞다 :: α는 H₀가 참일 때만의 실수 확률이다 // α = 0.05 means 95% of conclusions are right :: α is the error rate only when H₀ is true
* 어떤 실수가 더 아픈지 먼저 생각하고 α를 정한다. // Decide which mistake hurts more, then choose α.
---
: 토스트를 굽다가 화재경보기가 울린 적 있죠? 시끄럽지만, 사실 그건 좋은 경보기라는 증거예요. // Has your smoke alarm ever screamed at toast? Annoying, but it is the sign of a good alarm.
$ H₀: 불이 없다 || H₀: no fire :: 경보기는 평소에 불이 없다고 믿어요. 증거가 쌓이면 그 믿음을 버리고 울리죠. // Normally it believes there is no fire. With enough evidence it drops that belief and rings.
? 경보기가 할 수 있는 실수는 몇 가지일까요? // How many kinds of mistake can it make?
: 두 가지예요. 불이 없는데 울리는 것, 그리고 불이 났는데 조용한 것. // Two. Ringing with no fire, and staying silent in a fire.
$ α ↑   →   β ↓ :: 민감하게 만들면 헛울림이 늘고, 둔하게 만들면 진짜 불을 놓쳐요. 둘은 시소예요. // Make it sensitive and false alarms rise. Make it dull and it misses fires. A seesaw.
: 경보기는 불을 놓치면 안 되니까 민감한 쪽을 골라요. 토스트쯤은 참아야죠. // Missing a fire is unthinkable, so choose sensitive. We can live with the toast.
$ n ↑   →   α, β ↓ :: 두 실수를 함께 줄이는 길은 하나뿐. 정보를 더 모으는 거예요. // Only one thing reduces both: more information.
: 재판도 똑같아요. 죄 없는 사람을 벌주는 실수가 더 무서우니, 증거를 아주 엄격하게 봐요. // Courts face it too. Punishing the innocent is the worse mistake, so they demand very strong evidence.
# 어떤 단추가 더 많이 눌릴까? // Which button gets more clicks?
@ hist; A:15; B:22 :: 두 화면에서 단추를 누른 사람의 비율(%) // Percent who clicked on each screen
k 5,3
~ 앱의 단추를 파란색(A)과 주황색(B)으로 만들어 400명씩 무작위로 보여 주었어요. A는 60명, B는 88명이 눌렀어요. // An app shows a blue button (A) or an orange one (B), each to 400 random users. 60 clicked A and 88 clicked B.
? 두 단추의 효과가 다르다고 말할 수 있을까요? 유의수준 5%로 양쪽 검정을 하세요. // Is there a real difference? Do a two-sided test at the 5% level.
- 차이가 없다고 가정하고 두 자료를 합친다 // Assume no difference and pool the data
- 차를 표준오차로 나눈다 // Divide the difference by its standard error
> p̂_A = 0.15, p̂_B = 0.22, 합친 비율 {148|800} = 0.185 || p̂_A = 0.15, p̂_B = 0.22, pooled {148|800} = 0.185
> SE = √(0.185 × 0.815 × {2|400}) ≈ 0.0275
> z = {0.07|0.0275} ≈ 2.55, p-값 ≈ 0.011 || z = {0.07|0.0275} ≈ 2.55, p-value ≈ 0.011
> H₀를 버린다. B가 더 많이 눌린다 || reject H₀: B gets more clicks
^ 무작위로 나누어 보여 주었으니 색 때문이라고 말해도 돼요. // Users were assigned at random, so the colour is the cause.
? 40명씩만 시험해 6명과 9명이 눌렀다면 어떻게 될까요? // What if only 40 saw each and 6 and 9 clicked?
> SE ≈ √(0.1875 × 0.8125 × {2|40}) ≈ 0.087, z ≈ 0.86
> H₀를 버리지 못한다 || do not reject H₀ :: 비슷한 차이라도 표본이 작으면 증거가 약하다 // A similar gap is weak evidence in a small sample
? 400만 명씩 시험해 15.0%와 15.1%가 나왔고 p-값이 거의 0이에요. 단추를 바꿔야 할까요? // With 4 million each, the rates are 15.0% and 15.1% and the p-value is almost 0. Should you change it?
> 통계적으로는 유의하지만 차이가 아주 작다 || statistically significant, but a tiny difference :: 실제로 쓸모가 있는지는 따로 판단한다 // Whether it matters in practice is another question
! p-값이 작으면 차이가 크다 :: 차이의 크기는 신뢰구간으로 본다 // A small p-value means a big difference :: Use a confidence interval for the size
* 유의하다는 말은 "우연이 아니다"이지 "중요하다"가 아니다. // Significant means "not chance", not "important".
---
: 여러분이 쓰는 앱은 사실 매일 여러분을 시험하고 있어요. 옆 친구의 화면과 단추 색이 다를지도 몰라요! // The apps you use test you every day. Your friend's button may be a different colour from yours!
$ 15%   vs   22% :: 파란 단추는 15퍼센트, 주황 단추는 22퍼센트가 눌렀어요. // 15 percent clicked blue, 22 percent orange.
? 7퍼센트포인트 차이. 색 때문일까요, 우연일까요? // A 7 point gap. Is it the colour or luck?
$ {60 + 88|800} = 0.185 :: 색이 상관없다고 가정하면 두 무리는 같은 무리예요. 그래서 합쳐서 비율을 구해요. // If colour did not matter, it is all one group. So pool them.
$ z = {0.07|0.0275} ≈ 2.55 :: 보통 흔들림의 2.5배가 넘게 차이 나요. // The gap is over 2.5 times the usual wobble.
$ p ≈ 0.011 :: 우연이라면 백 번에 한 번꼴. 주황색이 이겼어요! // By luck it would happen about once in a hundred. Orange wins!
: 하지만 사람을 아주 많이 모으면 0.1퍼센트포인트 차이도 유의하게 나와요. // But with enough people, even a 0.1 point gap comes out significant.
: 그러니 유의하다는 말을 들으면 꼭 되물으세요. 그래서 차이가 얼마나 큰데요? // So when you hear significant, always ask: and how big is the difference?
`;

  W.st4 = `
# 좋아하는 음악은 학년에 따라 다를까? // Does music taste depend on grade?
@ tb; ,팝//pop,힙합//hip hop,합//total/9~10,60,40,100/11~12,40,60,100/합//total,100,100,200 :: 학생 200명이 고른 음악 // The choices of 200 students
k 2,3,4,1
~ 무작위로 뽑은 학생 200명에게 학년과 좋아하는 음악을 물어 표로 만들었어요. // 200 randomly chosen students gave their grade and favourite music.
? 학년과 좋아하는 음악은 관계가 있을까요? 유의수준 5%로 검정하세요. (자유도 1의 기각값 3.84) // Is there a link between grade and music? Test at the 5% level (critical value 3.84 for 1 degree of freedom).
- 관계가 없다면 나올 기대도수를 구한다 // Find the counts expected if there were no link
- 기대와 실제의 차이를 모두 모은다 // Add up all the gaps between expected and observed
> 기대도수 = {100 × 100|200} = 50 (네 칸 모두) || expected = {100 × 100|200} = 50 (every cell)
> χ^2 = 4 × {(60 − 50)^2|50} = 8
> 자유도 (2 − 1)(2 − 1) = 1 || df = (2 − 1)(2 − 1) = 1
> 8 > 3.84 → 관계가 있다 || 8 > 3.84 → there is a link
^ p-값은 약 0.005. 기대도수가 모두 5 이상이라 검정해도 돼요. // The p-value is about 0.005. Every expected count is at least 5, so the test is valid.
? 네 칸이 55, 45, 45, 55였다면 결론은 어떻게 될까요? // What if the counts were 55, 45, 45, 55?
> χ^2 = 4 × {25|50} = 2 < 3.84 → 관계가 있다고 할 수 없다 || χ^2 = 4 × {25|50} = 2 < 3.84 → no evidence of a link
? 사람 수를 10배(600, 400, 400, 600)로 늘리면 χ^2 은 어떻게 될까요? // What happens to χ^2 if every count is 10 times as large (600, 400, 400, 600)?
> 4 × {100^2|500} = 80 :: 비율이 같아도 10배가 된다. 표본이 크면 증거가 세진다 // The same percentages give 10 times as much: more data, more evidence
! 표의 비율(%)로 χ^2 을 계산한다 :: 반드시 사람 수(도수)로 계산한다 // Compute χ^2 from percentages :: Always use the counts
* 기대도수 = 행의 합 × 열의 합 ÷ 전체. // Expected count = row total × column total ÷ grand total.
---
: 고학년이 되면 듣는 음악도 바뀔까요? 200명의 답을 표로 정리했어요. // Does your music change as you get older? Here are 200 answers in a table.
? 학년과 음악이 아무 상관도 없다면, 네 칸은 어떤 숫자여야 할까요? // If grade had nothing to do with it, what would the four cells be?
$ {100 × 100|200} = 50 :: 팝과 힙합이 반반이니, 어느 학년이든 50명씩이겠죠. 이것이 기대도수예요. // Pop and hip hop are half and half, so 50 in every cell. These are the expected counts.
$ 60 − 50 = 10 :: 그런데 실제로는 10명씩 달라요. 이 차이가 우연일까요? // But each cell is off by 10. Is it chance?
$ {10^2|50} = 2,    2 × 4 = 8 :: 차이를 제곱해서 기대로 나누고 네 칸을 더하면 놀라움의 점수, 8점이에요. // Square the gap, divide by the expected, add the four cells: a surprise score of 8.
$ 8 > 3.84 :: 우연이라면 3.84점을 넘는 일이 스무 번에 한 번뿐이에요. 8점이면 우연이 아니죠! // By luck the score passes 3.84 only once in twenty. 8 is no accident!
: 왜 제곱할까요? 그냥 더하면 플러스 10과 마이너스 10이 지워져서 0이 되거든요. // Why square? Otherwise plus 10 and minus 10 cancel to 0.
: 다만 학년이 음악을 바꿨다고는 말할 수 없어요. 관계가 있다는 것까지만이에요. // But do not say that grade changes taste. All we know is that they are linked.
# 두 학교의 등교 방법 // How two schools travel
@ tb; ,걷기//walk,버스//bus,차//car/A,30,50,20/B,50,30,20 :: 학교마다 무작위로 100명씩 // 100 random students from each school
k 5,3,4
~ A, B 두 학교에서 각각 100명을 무작위로 뽑아 학교에 오는 방법을 물었어요. // 100 students were chosen at random from each of schools A and B and asked how they get to school.
? 두 학교의 등교 방법의 분포가 같다고 할 수 있을까요? 유의수준 5%로 검정하세요. (자유도 2의 기각값 5.99) // Do the two schools have the same distribution of travel? Test at 5% (critical value 5.99 for 2 degrees of freedom).
- 표본을 따로 뽑았으므로 동질성 검정이다 // Separate samples: a test of homogeneity
- 열마다 기대도수를 구한다 // Find the expected count for each column
> 기대도수: 걷기 40, 버스 40, 차 20 || expected: walk 40, bus 40, car 20
> χ^2 = 4 × {10^2|40} + 0 = 10
> 자유도 (2 − 1)(3 − 1) = 2 || df = (2 − 1)(3 − 1) = 2
> 10 > 5.99 → 분포가 다르다 || 10 > 5.99 → the distributions differ
^ p-값은 약 0.007이에요. // The p-value is about 0.007.
? 어느 칸이 가장 크게 이바지했을까요? 무엇이 다른지 말로 설명하세요. // Which cells contribute most? Describe the difference in words.
> 걷기와 버스의 네 칸이 각각 2.5, 차는 0 || the four walk and bus cells give 2.5 each, car gives 0
> B는 많이 걷고, A는 버스를 많이 탄다 || B walks more, A takes the bus more
? 한 학교에서 200명을 뽑아 학년과 등교 방법을 함께 물었다면 어떤 검정일까요? // If 200 students from one school were asked both grade and travel, which test is it?
> 독립성 검정 || a test of independence :: 한 표본에서 두 가지를 물었다. 계산은 똑같다 // One sample, two questions. The arithmetic is the same
! 자유도는 200 − 1 이다 :: 사람 수가 아니라 표의 크기로 정한다. (행 − 1)(열 − 1) // df = 200 − 1 :: It comes from the table's size, not the people: (rows − 1)(columns − 1)
* 표본이 여럿이면 동질성, 하나이면 독립성. // Several samples: homogeneity. One sample: independence.
---
: 우리 학교와 옆 학교, 학교에 오는 모습이 다를까요? 100명씩 물어봤어요. // Do students at the two schools travel differently? We asked 100 at each.
$ A: 30, 50, 20      B: 50, 30, 20 :: 걷기와 버스가 뒤바뀐 것 같네요. 차는 똑같고요. // Walking and buses look swapped. Cars are the same.
? 두 학교가 똑같다면 걷는 학생은 몇 명씩이어야 할까요? // If the schools were the same, how many walkers would each have?
$ {80|2} = 40 :: 걷는 학생이 모두 80명이니 40명씩. 버스도 40, 차는 20씩이에요. // 80 walkers in all, so 40 each. Buses 40 too, and cars 20.
$ 2.5 × 4 + 0 × 2 = 10 :: 칸마다 놀라움을 더하면 10점. // Add the surprise of each cell: 10 points.
$ (2 − 1)(3 − 1) = 2 :: 자유도가 2라는 건, 두 칸만 알면 나머지가 저절로 정해진다는 뜻이에요. // Two degrees of freedom means that once you know two cells, the rest are fixed.
: 5.99를 넘었으니 두 학교는 정말 달라요. 여기서 끝내지 말고 어디가 다른지도 꼭 말하세요. // It passes 5.99, so they truly differ. Do not stop there: say where.
: 버스 노선을 정하는 사람에게는 그 한마디가 가장 필요하니까요. // For whoever plans the bus routes, that sentence is the useful one.
# 타이태닉호의 생존자 // Survivors of the Titanic
@ tb; ,1등실//1st,2등실//2nd,3등실//3rd/생존//lived,203,118,178/사망//died,122,167,528 :: 승객 1316명의 기록 // Records of 1316 passengers
k 2,3,1
~ 1912년에 가라앉은 타이태닉호 승객 1316명의 기록이에요. 객실의 등급과 생존은 관계가 있었을까요? // These are the records of 1316 passengers of the Titanic, which sank in 1912. Was survival linked to class?
? 등급마다 생존한 비율을 구하고, 3등실 생존자의 기대도수와 비교하세요. // Find the survival rate in each class, and compare third class with its expected count.
- 등급마다 비율을 구한다 // Find the rate in each class
- 관계가 없었다면 나올 수를 계산한다 // Work out the count if there were no link
> {203|325} ≈ 62%, {118|285} ≈ 41%, {178|706} ≈ 25%
> 전체 생존율 {499|1316} ≈ 38% || overall survival {499|1316} ≈ 38%
> 3등실의 기대도수 {706 × 499|1316} ≈ 268 || expected for 3rd class {706 × 499|1316} ≈ 268
> 실제 178명: 90명이나 적다 || actual 178: 90 fewer
^ χ^2 ≈ 133, 자유도 2의 기각값 5.99를 훨씬 넘어요. // χ^2 ≈ 133, far beyond 5.99 for 2 degrees of freedom.
? 3등실 생존자 칸이 χ^2 에 이바지한 값은 얼마일까요? // How much does the third-class survivor cell contribute to χ^2?
> {(178 − 268)^2|268} ≈ 30
? 이 결과로 "등급 때문에 죽었다"고 말할 수 있을까요? // Can we say that class caused the deaths?
> 관찰 자료이므로 원인은 말할 수 없다 || these are observations, so not by themselves
> 구명정까지의 거리, 여성과 어린이의 비율도 달랐다 || distance to lifeboats and the share of women and children also differed
! 3등실은 178명이나 살아서 2등실보다 안전했다 :: 사람 수가 아니라 비율로 비교한다. 25%와 41% // 178 survived in third class, more than in second, so it was safer :: Compare rates, not counts: 25% and 41%
* 크기가 다른 무리는 비율로 비교하고, χ^2 로 확인한다. // Compare groups of different sizes by rates, then confirm with χ^2.
---
: 1912년 4월, 타이태닉호가 빙산에 부딪혔어요. 살아남는 데 표의 등급이 영향을 주었을까요? // In April 1912 the Titanic struck an iceberg. Did your ticket class matter?
? 3등실에서 178명, 2등실에서 118명이 살았어요. 그럼 3등실이 더 안전했을까요? // 178 survived from third class and 118 from second. Was third class safer?
: 아니에요! 3등실에는 사람이 훨씬 많았거든요. 비율로 봐야 해요. // No! Far more people were in third class. Look at rates.
$ 62%,   41%,   25% :: 1등실은 열 명 중 여섯, 3등실은 네 명 중 한 명만 살았어요. // Six in ten from first class, only one in four from third.
$ 268  →  178 :: 등급이 상관없었다면 3등실에서 268명쯤 살았어야 해요. 90명이 모자라요. // If class had not mattered, about 268 from third class would have lived. 90 are missing.
$ χ^2 ≈ 133 :: 놀라움의 점수가 133. 5.99만 넘어도 우연이 아닌데 말이에요. // The surprise score is 133, when 5.99 would already rule out chance.
: 숫자 뒤에는 한 사람 한 사람의 이야기가 있어요. 이 사고 뒤로 모든 배는 모든 사람이 탈 만큼 구명정을 싣게 되었답니다. // Behind each number is a person. After this disaster, ships had to carry lifeboats for everyone.
: 통계는 차가운 숫자 같지만, 세상을 고치는 증거가 되기도 해요. // Statistics can look cold, but it can be the evidence that changes the world.
`;

  W.st5 = `
# 하루에 화면을 몇 시간이나 볼까? // How many hours of screen time?
@ conf; 3.79; 4.2; 4.61; 4; 3.4; 5 :: 평균 화면 시간의 95% 신뢰구간. 점선은 4시간 // The 95% interval for mean screen time. The dashed line is 4 hours
k 1,2,3
~ 무작위로 뽑은 학생 25명의 하루 화면 시간은 평균 4.2시간, 표준편차 1.0시간이었어요. 자료는 한쪽으로 치우치지 않았어요. // For 25 random students, daily screen time had mean 4.2 hours and standard deviation 1.0. The data are not skewed.
? 모평균의 95% 신뢰구간을 구하세요. (자유도 24의 t* = 2.064) // Find a 95% confidence interval for the population mean (t* = 2.064 for 24 degrees of freedom).
- 모표준편차를 모르니 t-분포를 쓴다 // σ is unknown, so use the t-distribution
- x̄ ± t* × 표준오차 // x̄ ± t* × standard error
> SE = {1.0|√(25)} = 0.2
> 4.2 ± 2.064 × 0.2 = 4.2 ± 0.41
> (3.79, 4.61) (시간) || (3.79, 4.61) hours
^ z* = 1.96을 쓰면 (3.81, 4.59). t를 쓰면 조금 더 넓어요. // With z* = 1.96 it would be (3.81, 4.59). The t-interval is a little wider.
? "학생들은 평균 4시간 화면을 본다"는 말은 이 자료와 맞지 않을까요? // Does this contradict the claim that the mean is 4 hours?
> 4는 구간 안에 있다 → 맞지 않는다고 할 수 없다 || 4 is inside → no contradiction
? 구간의 폭을 반으로 줄이려면 학생을 몇 명쯤 뽑아야 할까요? // About how many students would halve the width?
> 약 4배, 100명쯤 || about 4 times: roughly 100 :: 표준오차는 √(n)에 반비례한다 // The standard error goes with one over √(n)
! 학생의 95%가 3.79~4.61시간을 본다 :: 이 구간은 한 사람이 아니라 평균에 대한 것이다 // 95% of students watch 3.79 to 4.61 hours :: The interval is about the mean, not individuals
* σ를 모르면 s를 쓰고, 그 대가로 t를 쓴다. // If σ is unknown use s, and pay for it with t.
---
: 우리 학교 학생들은 하루에 화면을 평균 몇 시간 볼까요? 25명에게 물어봤어요. // How many hours a day do students look at screens? We asked 25.
$ x̄ = 4.2,    s = 1.0 :: 평균은 4.2시간, 사람마다 1시간쯤 차이가 나요. // The mean is 4.2 hours, and people differ by about an hour.
? 다른 25명에게 물으면 평균이 또 1시간쯤 달라질까요? // With another 25, would the mean differ by an hour too?
$ {1.0|√(25)} = 0.2 :: 아니요. 평균은 사람보다 훨씬 얌전해요. 5분의 1밖에 안 흔들리죠. // No. Averages are much calmer than people: only a fifth of the wobble.
: 그런데 진짜 표준편차는 모르고 25명으로 짐작한 거예요. 짐작이 하나 더 들어갔으니 조금 더 조심해야 해요. // But the true standard deviation is itself a guess from 25 people. One more guess, so be more careful.
$ 1.96  →  2.064 :: 그래서 1.96 대신 t-분포의 2.064. 조심하는 만큼 구간이 넓어져요. // So use 2.064 from the t-distribution instead of 1.96. The interval widens a little.
$ (3.79,  4.61) :: 평균은 3.8시간에서 4.6시간 사이라고 자신 있게 말할 수 있어요. // We can confidently say the mean is between 3.8 and 4.6 hours.
: t-분포는 맥주 회사에서 일하던 사람이 적은 표본 때문에 고민하다가 찾아냈어요. 필요는 발명의 어머니죠! // The t-distribution was found by someone at a brewery who had to work with small samples. Need is the mother of invention!
# 연습하면 정말 빨라질까? // Does practice really make you faster?
@ be; 2.13; 3.5; 0:0; 3:t = 3 :: 연습의 효과가 없을 때의 t. 실제로는 3이 나왔다 // The t-values if practice did nothing. We got 3
k 5,4
~ 학생 16명의 타자 속도를 연습하기 전과 후에 재었어요. 한 사람마다 (후 − 전)을 구했더니 평균 3타, 표준편차 4타였어요. // Typing speeds of 16 students were measured before and after practice. The differences (after − before) had mean 3 words and standard deviation 4.
? 연습이 속도를 바꾸었을까요? 유의수준 5%로 양쪽 검정을 하세요. (자유도 15의 t* = 2.131) // Did practice change the speed? Do a two-sided test at 5% (t* = 2.131 for 15 degrees of freedom).
- 같은 사람의 전과 후이므로 짝지은 자료이다 // Before and after for the same person: paired data
- 차 하나하나를 자료로 보고 t를 구한다 // Treat the differences as one sample
> H₀: 차의 평균 = 0 || H₀: mean difference = 0
> SE = {4|√(16)} = 1, t = {3 − 0|1} = 3
> 3 > 2.131 → H₀를 버린다 || 3 > 2.131 → reject H₀ :: p-값 약 0.009 // p-value about 0.009
> 연습한 뒤 빨라졌다 || they are faster after practice
^ 95% 신뢰구간은 3 ± 2.131 = (0.87, 5.13). 0이 들어 있지 않아요. // The 95% interval is 3 ± 2.131 = (0.87, 5.13), without 0.
? 왜 두 표본 t 검정을 쓰면 안 될까요? // Why not use a two-sample t-test?
> 두 자료가 독립이 아니다 || the two sets are not independent :: 사람마다의 실력 차이가 섞여 효과가 묻힌다 // Differences between people would hide the effect
? 연습하지 않은 무리도 함께 재어야 하는 까닭은 무엇일까요? // Why should a group without practice be measured too?
> 두 번째 재는 것에 익숙해져 빨라졌을 수도 있다 || they may be faster just from taking the test twice :: 비교할 무리가 있어야 원인을 말할 수 있다 // A control group is needed to claim a cause
! 자유도는 16 + 16 − 2 = 30 이다 :: 차가 16개이므로 16 − 1 = 15 // df = 16 + 16 − 2 = 30 :: There are 16 differences, so 16 − 1 = 15
* 같은 대상을 두 번 쟀으면 먼저 빼고 시작한다. // Measured the same thing twice? Subtract first.
---
: 타자 연습을 한 달 했더니 평균 3타 빨라졌대요. 진짜 실력이 늘었을까요? // After a month of practice, typing is 3 words faster on average. Real improvement?
? 원래 빠른 사람도, 느린 사람도 있는데 어떻게 공평하게 비교할까요? // Some were fast and some slow to begin with. How do we compare fairly?
: 다른 사람과 비교하지 말고 어제의 나와 비교해요! 한 사람마다 뒤에서 앞을 빼는 거죠. // Do not compare with others. Compare with your past self! Subtract before from after.
$ d̄ = 3,    s = 4,    n = 16 :: 이제 자료는 차이 16개뿐이에요. 문제가 훨씬 간단해졌어요. // Now the data are just 16 differences. Much simpler.
$ {4|√(16)} = 1 :: 차이의 평균은 보통 1타쯤 흔들려요. // The mean difference usually wobbles by about 1.
$ t = {3|1} = 3 :: 그런데 3이나 나왔으니 흔들림의 세 배! 우연이라고 하기 어렵죠. // We got 3, three times the wobble! Hard to call that luck.
: 사람마다의 실력 차이는 빼는 순간 모두 사라졌어요. 짝짓기의 마법이에요. // The differences between people vanished the moment we subtracted. That is the magic of pairs.
: 쌍둥이 비교, 왼손과 오른손 비교, 약을 먹기 전과 후. 짝이 있으면 꼭 빼세요. // Twins, left and right hands, before and after a medicine: if there are pairs, subtract.
# 어느 건전지가 오래갈까? // Which battery lasts longer?
@ conf; 0.08; 1; 1.92; 0; -0.6; 2.6 :: 수명의 평균의 차(A − B)의 95% 신뢰구간. 점선은 차이 없음 // The 95% interval for the difference in means (A − B). The dashed line is no difference
k 6,3
~ 건전지 A 30개의 수명은 평균 12시간(표준편차 1.5), B 30개는 평균 11시간(표준편차 2.0)이었어요. // 30 batteries of brand A lasted 12 hours on average (standard deviation 1.5), and 30 of brand B 11 hours (2.0).
? 평균의 차의 95% 신뢰구간을 구하고, A가 더 오래간다고 말할 수 있는지 판단하세요. (t* ≈ 2.01) // Find the 95% interval for the difference in means and decide whether A lasts longer (t* ≈ 2.01).
- 두 표본은 서로 독립이다 // The two samples are independent
- 두 분산을 더해 표준오차를 구한다 // Add the variances for the standard error
> 12 − 11 = 1
> SE = √({1.5^2|30} + {2.0^2|30}) = √(0.2083) ≈ 0.456
> 1 ± 2.01 × 0.456 ≈ 1 ± 0.92 → (0.08, 1.92)
> 0이 없다 → A가 더 오래간다 || 0 is not inside → A lasts longer
^ t = 1 ÷ 0.456 ≈ 2.19 > 2.01. 검정으로도 같은 결론이에요. // t = 1 ÷ 0.456 ≈ 2.19 > 2.01: the test agrees.
? 10개씩만 시험했다면 표준오차는 얼마이고, 결론은 어떻게 될까요? (t* ≈ 2.11) // With only 10 of each, what are the standard error and conclusion (t* ≈ 2.11)?
> √({2.25|10} + {4|10}) ≈ 0.79 → 1 ± 1.67
> 0이 들어 있다 → 차이가 있다고 할 수 없다 || 0 is inside → no clear difference
? A가 B보다 30% 비싸요. 어느 것을 사는 것이 이득일까요? // A costs 30% more than B. Which is the better buy?
> {12|11} ≈ 1.09 :: 수명은 9%쯤 길지만 값은 30% 비싸다 → B // It lasts about 9% longer for 30% more money → B
! SE = {1.5|√(30)} + {2.0|√(30)} :: 표준편차가 아니라 분산을 더한 다음 제곱근을 구한다 // SE = {1.5|√(30)} + {2.0|√(30)} :: Add the variances, then take the root
* 두 무리의 차의 구간에 0이 있는지 본다. // See whether the interval for the difference contains 0.
---
: 건전지를 사러 갔는데 A와 B 두 가지가 있어요. 광고는 둘 다 자기가 오래간대요. // Two brands of battery, and both ads say theirs lasts longer.
$ 12   vs   11 :: 30개씩 시험해 보니 평균은 A가 1시간 더 길어요. // Testing 30 of each, A lasts an hour longer on average.
? 이 1시간은 진짜일까요, 우연히 좋은 것만 뽑힌 걸까요? // Is that hour real, or did we happen to pick good ones?
$ √({2.25|30} + {4|30}) ≈ 0.46 :: 두 평균이 모두 흔들리니까 흔들림도 합쳐요. 분산으로 더하는 것, 잊지 마세요. // Both means wobble, so combine the wobbles, by adding variances.
$ (0.08,  1.92) :: 차이는 0.08시간에서 1.92시간 사이. 0이 아슬아슬하게 빠졌어요. A가 정말 더 오래가요! // The difference is between 0.08 and 1.92 hours. It just misses 0, so A really does last longer!
: 하지만 여기서 끝이 아니에요. A가 30퍼센트나 비싸다면요? // But that is not the end. What if A costs 30 percent more?
$ {12|11} ≈ 1.09 :: 9퍼센트 오래가려고 30퍼센트를 더 낼 필요는 없겠죠. // Paying 30 percent more for 9 percent longer is a poor deal.
: 통계는 차이가 있는지를 알려 주고, 무엇을 할지는 우리가 정하는 거예요. // Statistics tells you whether there is a difference. What to do is up to you.
`;

  W.st6 = `
# 더운 날 아이스크림은 몇 개 팔릴까? // Ice cream on a hot day
@ gr; -3,38,-25,270; J14,36|P8,-40; p15,86; p18,98; p20,128; p23,138; p25,172; p28,176; p31,214; p34,226; x20; x30; y200 :: 가로는 기온(°C), 세로는 팔린 개수 // Across: temperature (°C). Up: number sold
k 3,4,5
~ 아이스크림 가게에서 15°C~34°C인 날을 조사했더니 회귀직선이 ŷ = 8x − 40 이었어요. x는 기온(°C), y는 팔린 개수예요. r^2 = 0.98 이에요. // For days between 15°C and 34°C, an ice cream shop found the regression line ŷ = 8x − 40, with x the temperature (°C), y the number sold, and r^2 = 0.98.
? 25°C인 날 몇 개를 팔 것으로 예상되나요? 실제로 172개를 팔았다면 잔차는 얼마일까요? 기울기 8의 뜻도 말하세요. // How many sales do you predict at 25°C? If 172 were sold, what is the residual? What does the slope 8 mean?
- x에 25를 넣는다 // Put in 25 for x
- 잔차 = 실제 − 예측 // Residual = actual − predicted
> ŷ = 8 × 25 − 40 = 160 (개) || ŷ = 8 × 25 − 40 = 160
> 172 − 160 = 12 :: 예측보다 12개 더 팔았다 // 12 more than predicted
> 1°C 오를 때마다 평균 약 8개 더 팔린다 || about 8 more sold, on average, for each extra 1°C
^ 그래프에서 (25, 172)는 직선보다 위에 있어요. // On the graph (25, 172) is above the line.
? r^2 = 0.98 의 뜻을 말하고 r을 구하세요. // Explain r^2 = 0.98 and find r.
> 판매량의 변화의 98%가 기온과의 직선 관계로 설명된다 || 98% of the variation in sales is explained by the line
> r = +√(0.98) ≈ 0.99 :: 기울기가 양수이므로 + // Positive, like the slope
? 0°C인 날의 판매량을 이 식으로 예측하면 어떻게 될까요? // What does the line predict at 0°C?
> −40개 → 말이 안 된다 || −40 → nonsense :: 조사한 15~34°C 밖이다 (외삽) // Outside the 15–34°C studied: extrapolation
! 기온이 1°C 오르면 반드시 8개 더 팔린다 :: "평균적으로 약 8개"이다. 날마다 흔들린다 // 1°C more always means 8 more :: "About 8 more on average". Days vary
* 회귀직선은 평균적인 예측이고, 잔차는 그 예측이 놓친 만큼이다. // The line predicts the average; the residual is what it missed.
---
: 내일은 25도래요. 아이스크림을 몇 개나 준비해야 할까요? // Tomorrow will be 25 degrees. How much ice cream should the shop make?
$ ŷ = 8x − 40 :: 지난날들의 점을 가장 잘 지나는 직선이에요. y 위의 모자는 예측이라는 뜻이고요. // This line fits past days best. The hat on y means predicted.
$ 8 × 25 − 40 = 160 :: 25를 넣으면 160개. // Put in 25 and you get 160.
? 그런데 실제로는 172개가 팔렸어요. 직선이 틀린 걸까요? // But 172 were sold. Was the line wrong?
$ 172 − 160 = +12 :: 틀렸다기보다 놓친 거예요. 이 12가 잔차. 그날 근처에서 축제가 있었을지도 모르죠. // Not wrong, just missing something. That 12 is the residual. Perhaps there was a festival nearby.
$ r^2 = 0.98 :: 많이 팔리고 적게 팔리는 까닭의 98퍼센트를 기온이 설명해 줘요. 아주 좋은 직선이네요. // Temperature explains 98 percent of the ups and downs. A very good line.
$ x = 0:  −40 :: 하지만 0도에서는 마이너스 40개? 조사한 범위를 벗어나면 직선은 엉뚱한 말을 해요. // But minus 40 at 0 degrees? Outside the range studied, the line talks nonsense.
: 가 본 적 없는 곳까지 직선을 믿으면 안 돼요. 이것이 외삽의 함정이에요. // Never trust the line where it has not been. That is the trap of extrapolation.
# 팔 길이로 키 맞히기 // Guessing height from arm span
@ arm :: 가로는 팔을 벌린 길이, 세로는 키 (cm) // Across: arm span. Up: height (cm)
k 2,3,4
~ 학생들의 팔 벌린 길이는 평균 165 cm, 표준편차 8 cm이고 키는 평균 166 cm, 표준편차 9 cm예요. 상관계수는 r = 0.8 이에요. // Students' arm spans have mean 165 cm and standard deviation 8 cm. Heights have mean 166 cm and standard deviation 9 cm. The correlation is r = 0.8.
? 팔 벌린 길이로 키를 예측하는 회귀직선을 구하고, 팔 벌린 길이가 175 cm인 학생의 키를 예측하세요. // Find the regression line for height from arm span, and predict the height for an arm span of 175 cm.
- 기울기 = r × {s_y|s_x} // Slope = r × {s_y|s_x}
- 직선은 (x̄, ȳ)를 지난다 // The line passes through (x̄, ȳ)
> b = 0.8 × {9|8} = 0.9
> a = 166 − 0.9 × 165 = 17.5
> ŷ = 17.5 + 0.9x
> x = 175 → 17.5 + 157.5 = 175 (cm)
^ x = 165 → 166. 평균은 평균으로 가요. // x = 165 → 166: the mean goes to the mean.
? 팔 벌린 길이가 평균보다 표준편차의 2배만큼 긴 학생의 키는 평균보다 표준편차의 몇 배만큼 클 것으로 예측될까요? // For an arm span 2 standard deviations above the mean, how many standard deviations above the mean is the predicted height?
> 2 × 0.8 = 1.6 :: 2보다 작다. 평균 쪽으로 돌아간다 // Less than 2: it moves back towards the mean
? 단위를 cm에서 인치로 바꾸면 r은 어떻게 될까요? // What happens to r if cm are changed to inches?
> 그대로 0.8 || still 0.8 :: r에는 단위가 없다 // r has no units
! r = 0.8 이니 기울기도 0.8이다 :: 표준편차의 비를 곱해야 한다. 0.8 × {9|8} = 0.9 // r = 0.8, so the slope is 0.8 :: Multiply by the ratio of standard deviations: 0.8 × {9|8} = 0.9
* 기울기 = r × (y의 표준편차 ÷ x의 표준편차). // Slope = r × (SD of y ÷ SD of x).
---
: 두 팔을 쫙 벌려 보세요. 그 길이가 키와 거의 같다는 이야기를 들어 봤나요? // Stretch out your arms. Have you heard that the length is about your height?
$ x̄ = 165,    ȳ = 166 :: 평균은 정말 거의 같아요. // The averages really are almost equal.
? 그럼 팔 벌린 길이가 175인 친구의 키는 얼마라고 예측하면 좋을까요? // So what height should we guess for someone with a span of 175?
$ b = 0.8 × {9|8} = 0.9 :: 직선의 기울기는 상관계수에 표준편차의 비를 곱한 것이에요. // The slope is the correlation times the ratio of standard deviations.
$ 166 = a + 0.9 × 165 :: 직선은 언제나 두 평균이 만나는 점을 지나요. 그래서 절편도 금방 나와요. // The line always goes through the point of the two means, so the intercept is quick.
$ 17.5 + 0.9 × 175 = 175 :: 예측은 175센티미터! // The prediction: 175 centimetres!
$ 2 × 0.8 = 1.6 :: 재미있는 건, 아주 긴 팔을 가진 사람도 키는 조금 덜 특별하게 예측된다는 거예요. // Funnily enough, someone with very long arms is predicted to be a little less unusual in height.
: 이걸 평균으로의 회귀라고 해요. 회귀라는 이름이 여기서 나왔답니다. 아주 큰 부모의 아이는 보통 부모보다 조금 작거든요. // This is regression to the mean, where the name comes from. Very tall parents usually have slightly shorter children.
# 황새가 아기를 데려온다? // Do storks bring babies?
@ hist; 2:87; 7:117; 12:147; 30:255 :: 나이에 따라 직선으로 예측한 키(cm). 30살이면 255 cm?! // Heights predicted by a line from age (cm). 255 cm at age 30?!
k 6,1,2
~ 유럽의 여러 나라를 조사했더니 황새가 많은 나라일수록 태어나는 아기도 많았어요. r ≈ 0.6 이었어요. // Across European countries, the more storks there are, the more babies are born, with r ≈ 0.6.
? 황새가 아기를 데려온다고 결론 내려도 될까요? 숨은 까닭을 찾아 설명하세요. // May we conclude that storks bring babies? Find the hidden reason.
- 두 양에 함께 영향을 주는 것이 있는지 찾는다 // Look for something that affects both
- 상관관계와 원인을 구별한다 // Separate correlation from cause
> 숨은 변수: 나라의 크기 || hidden variable: the size of the country
> 큰 나라 → 황새도 많고 사람도 많다 || a big country → more storks and more people
> 상관관계이지 원인이 아니다 || correlation, not causation
^ 넓이가 비슷한 나라끼리만 비교하면 관계가 거의 사라져요. // Compare countries of similar size and the link nearly disappears.
? 2~12살의 키를 조사한 회귀직선이 ŷ = 75 + 6x (cm)예요. 30살의 키를 예측하면 왜 안 될까요? // For ages 2 to 12, heights follow ŷ = 75 + 6x (cm). Why not predict a 30-year-old's height?
> 75 + 180 = 255 (cm) :: 조사한 범위 밖이다. 어른은 더 자라지 않는다 // Outside the range studied. Adults stop growing
? 점 9개는 관계가 전혀 없는데, 멀리 떨어진 점 하나를 넣으니 r = 0.9가 되었어요. 어떻게 해야 할까요? // Nine points show no pattern, but one far-away point makes r = 0.9. What should you do?
> 그 점은 영향점이다 → 넣고, 빼고 모두 구해 함께 보고한다 || it is influential → report results with and without it
> 반드시 산점도를 먼저 그린다 || always draw the scatterplot first
! r이 크면 하나가 다른 하나의 원인이다 :: 숨은 변수나 우연일 수 있다. 원인은 실험으로 확인한다 // A large r means one causes the other :: It may be a hidden variable or chance. Causes need experiments
* 함께 움직인다고 해서 하나가 다른 하나를 움직이는 것은 아니다. // Moving together does not mean one moves the other.
---
: 옛날 이야기에서는 황새가 아기를 물어다 준대요. 그런데 진짜로 황새가 많은 나라에 아기도 많았어요! // In old tales, storks bring babies. And countries with more storks really do have more babies!
? 그럼 황새를 더 데려오면 아기가 많이 태어날까요? // So should we bring in more storks?
: 하하, 아니겠죠. 큰 나라에는 황새도 많고 사람도 많을 뿐이에요. // Ha, no. A big country simply has more storks and more people.
$ 나라의 크기 → 황새,  아기 || size → storks,  babies :: 둘을 함께 움직이는 숨은 변수가 뒤에 있었던 거예요. // A hidden variable was moving both of them.
$ 아이스크림 ↑,   물놀이 사고 ↑ || ice cream ↑,   drownings ↑ :: 아이스크림이 많이 팔리는 날 물놀이 사고도 많아요. 범인은 아이스크림이 아니라 더위죠! // Drownings rise when ice cream sells well. The culprit is not ice cream but the heat!
$ 75 + 6 × 30 = 255 :: 또 하나의 함정. 어린이의 자료로 만든 직선에 30살을 넣으면 거인이 태어나요. // Another trap. Put age 30 into a line made from children and you get a giant.
: 그래서 언제나 그림부터 그려요. 숫자 하나만 보면 이상한 점 하나에 속을 수 있거든요. // So always draw the picture first. A single number can be fooled by a single strange point.
: 함께 움직인다는 말과 때문이라는 말은 달라요. 뉴스를 볼 때 이것 하나만 기억해도 훨씬 똑똑해진답니다. // Moving together and because are different words. Remember just that when you read the news and you will be much wiser.
`;
})(typeof window !== 'undefined' ? window : globalThis);
