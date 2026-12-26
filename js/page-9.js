/* AP Statistics 핵심 정리 페이지 (st1~st6). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.st1 = `
# 모집단과 표본
~ 국이 짠지 알려고 냄비를 다 마시지는 않죠? 잘 저어서 한 숟가락이면 충분! 냄비 전체가 모집단, 숟가락이 표본이에요. // You do not drink the whole pot to test the soup. Stir well and take a spoonful! The pot is the population, the spoonful the sample.
= 전체와 일부 // The whole and a part
% 견주기 ; 모집단 ; 표본 / 뜻 ; 알고 싶은 전체 ; 실제로 조사한 일부 / 수의 이름 ; 모수 ; 통계량 / 비율 ; p ; p̂ / 평균 ; μ ; x̄ / 표준편차 ; σ ; s / 성격 ; 고정되어 있지만 모른다 ; 알지만 뽑을 때마다 다르다 // compare ; population ; sample / meaning ; everyone you want to know about ; those you studied / number is called ; parameter ; statistic / proportion ; p ; p̂ / mean ; μ ; x̄ / standard deviation ; σ ; s / nature ; fixed but unknown ; known but changes with each sample
@ tb; ,모집단//population,표본//sample/사람 수//people,1200,80/비율//share,p = ?,p̂ = 0.65 :: 1200명 가운데 80명에게만 물었다. 표본의 비율은 알지만 전체의 비율은 모른다 // Only 80 of 1200 were asked: we know the sample’s share but not the population’s
= 왜 다 조사하지 않을까 // Why not ask everyone?
- 시간과 돈이 많이 들어요. // It takes time and money.
- 조사하면 없어지는 것도 있어요: 성냥을 모두 켜 보면 팔 성냥이 없죠! // Some tests use things up: strike every match and none are left to sell!
- 잘 뽑은 1000명이면 나라 전체를 꽤 정확히 알 수 있어요. // 1000 well-chosen people describe a country quite well.
= 추론 // Inference
$ 통계량 (아는 것) → 모수 (알고 싶은 것) // statistic (known) → parameter (wanted)
+ 숟가락의 맛으로 냄비의 맛을 말하는 것이 추론이에요. AP 통계의 절반은 "얼마나 믿을 수 있게 말할까"예요. // Judging the pot by the spoon is inference. Half of AP Statistics asks how sure you can be.
? 학생 1200명 중 80명에게 물었습니다. 모집단과 표본은? // 80 of 1200 pupils were asked. What are the population and the sample?
> 알고 싶은 전체: 학생 1200명 → 모집단 || everyone of interest: 1200 pupils → population
> 실제로 물은 80명 → 표본 || the 80 asked → sample
? 위의 80명 중 52명이 아침을 먹었습니다. 표본비율은? // 52 of those 80 ate breakfast. Find the sample proportion.
> {52|80}
> 0.65
? "전국 고등학생의 평균 키 170 cm"와 "우리가 잰 50명의 평균 168 cm" 중 통계량은? // Which is the statistic: the national mean height 170 cm, or 168 cm, the mean of the 50 we measured?
> 표본에서 구한 수가 통계량 || a statistic comes from the sample
> 168 cm
? 호수의 물고기 50마리를 잡아 표시하고 놓아준 뒤, 다시 40마리를 잡으니 표시된 것이 8마리였습니다. 호수의 물고기는 약 몇 마리? // 50 fish are marked and released. Of 40 caught later, 8 are marked. About how many fish are in the lake?
> 표본에서 표시된 비율 {8|40} = 0.2 || marked share in the sample {8|40} = 0.2
> 전체에서도 비슷: {50|N} = 0.2 || about the same overall: {50|N} = 0.2
> N = 250 → 약 250마리 || N = 250 → about 250
! 표본의 평균을 μ라 쓴다 :: x̄ // Writing μ for a sample mean :: x̄
! 모집단은 늘 "모든 사람" :: 알고 싶은 전체. 전구나 물고기일 수도 // A population is always people :: Whatever you study: bulbs or fish too
! 모수는 뽑을 때마다 달라진다 :: 달라지는 것은 통계량 // A parameter changes with each sample :: The statistic does
& 200명 중 30명이 왼손잡이면 p̂은? :: 0.15 // 30 of 200 are left-handed: p̂? :: 0.15
& σ는 모수? 통계량? :: 모수 // Is σ a parameter or a statistic? :: Parameter
& 나라의 모든 사람을 조사하는 것은? :: 전수조사 // Asking every person in a country is a? :: Census
* 표본의 통계량으로 모집단의 모수를 짐작한다. // A sample statistic is used to judge a population parameter.
# 무작위로 뽑는 네 가지 방법
~ 우리 학교에서 급식 의견을 들을 40명을 골라요. 친한 친구만 고르면 안 되겠죠? 공평하게 뽑는 네 가지 비법이 있어요. // You need 40 pupils for a lunch survey. Not just your friends! There are four fair recipes.
= 네 가지 방법 // Four methods
% 이름 ; 하는 일 ; 비유 / 단순무작위 ; 모두에게 번호를 주고 제비뽑기 ; 로또 / 층화 ; 비슷한 사람끼리 층을 나눠 모든 층에서 조금씩 ; 무지개떡을 색마다 한 입 / 군집 ; 작은 덩어리를 몇 개 골라 통째로 ; 귤 상자 몇 개를 다 먹기 / 계통 ; 무작위로 시작해 일정한 간격마다 ; 10번째 손님마다 // name ; what you do ; like / simple random ; number everyone and draw lots ; a lottery / stratified ; split into similar groups, take some from each ; a bite of every cake layer / cluster ; pick a few whole groups ; empty a few boxes of oranges / systematic ; random start, then every kth ; every 10th customer
= 층화와 군집, 헷갈리지 말기 // Stratified or cluster?
$ 층화: 모든 층에서 일부 // stratified: some from every group
$ 군집: 일부 덩어리에서 모두 // cluster: everyone from some groups
- 층 안은 서로 비슷하게, 층끼리는 다르게 나눠요 (학년). // Strata: alike inside, different between, such as grades.
- 군집은 하나하나가 작은 모집단처럼 골고루 섞여 있어야 좋아요 (반). // Clusters: each a small mixed copy of the population, such as classes.
= 층마다 몇 명씩? // How many from each stratum?
@ bar; 300:1학년 300//Gr 1: 300; 200:2학년 200//Gr 2: 200 :: 50명을 뽑는다면 30명과 20명. 층의 크기와 같은 비율로 // For a sample of 50 take 30 and 20, in proportion
? 학년마다 20명씩 무작위로 뽑으면? // Take 20 at random from every grade. Which method?
> 모든 학년에서 조금씩 || some from every grade
> 층화추출 || stratified
? 30개 반 중 4개 반을 무작위로 골라 모두 조사하면? // Pick 4 of 30 classes at random and ask everyone in them. Which method?
> 일부 덩어리에서 모두 || everyone from some groups
> 군집추출 || cluster
? 명단 600명에서 30명을 계통추출하려면 몇 번째마다? // For a systematic sample of 30 from a list of 600, take every how many?
> 600 ÷ 30
> 20번째마다 (첫 사람은 1~20에서 무작위로) || every 20th, starting at random in 1–20
? 남학생 480명, 여학생 720명인 학교에서 비례 층화추출로 60명을 뽑으면 각각 몇 명? // A school has 480 boys and 720 girls. A proportional stratified sample of 60 has how many of each?
> 비율 {60|1200} = {1|20} || fraction {60|1200} = {1|20}
> 480 ÷ 20 = 24,  720 ÷ 20 = 36
> 남 24명, 여 36명 || 24 boys, 36 girls
! 아무나 붙잡고 묻는 것이 무작위 :: 모두에게 정해진 기회가 있어야 무작위 // Asking whoever passes is random :: Random gives everyone a known chance
! 군집은 덩어리마다 몇 명씩 :: 고른 덩어리는 모두 // Cluster takes a few from each group :: Everyone in the chosen groups
! 층화는 무작위가 아니다 :: 층 안에서는 무작위로 뽑는다 // Stratified is not random :: It is random within each stratum
& 상자에서 이름표 10장을 뽑으면? :: 단순무작위 // Draw 10 names from a box? :: Simple random
& 공장에서 100번째 제품마다 검사하면? :: 계통 // Check every 100th product? :: Systematic
& 층화추출의 좋은 점은? :: 모든 층이 빠짐없이 들어간다 // Benefit of stratifying? :: Every group is represented
* 층화는 모두에서 조금, 군집은 조금에서 모두. // Stratified: some from all. Cluster: all from some.
# 편향
~ 늘 2 kg 무겁게 나오는 체중계! 백 번 재어 평균을 내도 여전히 2 kg 무거워요. 편향도 이래서, 많이 조사한다고 고쳐지지 않아요. // A scale that always reads 2 kg heavy! Average a hundred weighings and it is still 2 kg heavy. Bias is like that: a bigger sample does not cure it.
= 치우침과 흔들림 // Bias and wobble
% 견주기 ; 편향 ; 우연한 흔들림 / 과녁에 비유하면 ; 한쪽으로 몰려 빗나간다 ; 가운데 둘레로 흩어진다 / 까닭 ; 잘못된 방법 ; 뽑기의 운 / 고치는 법 ; 방법을 바꾼다 ; 표본을 늘린다 // compare ; bias ; chance wobble / on a target ; all off to one side ; scattered round the centre / cause ; a bad method ; luck of the draw / cure ; change the method ; a bigger sample
@ nl; 40; 60; 5; t50:p; c56; c57; c58; c55 :: 편향: 표본비율이 모두 진짜 p의 오른쪽에 몰려 있다 (단위 %) // Bias: every sample proportion lands to the right of the true p, in %
= 다섯 가지 함정 // Five traps
- 자발적 응답: 할 말이 많은 사람만 답한다. // Voluntary response: only those with strong feelings answer.
- 편의추출: 가까이 있는 사람만 묻는다. // Convenience: asking only who is near.
- 빠진 사람들: 명단에 아예 없는 사람 // Undercoverage: some are never on the list.
- 무응답: 뽑혔는데 답하지 않는다. // Nonresponse: chosen but silent.
- 질문의 말투: 한쪽 답으로 이끈다. // Wording: the question pushes one answer.
= 어느 쪽으로 치우칠까 // Which way does it lean?
+ AP 시험에서는 "편향이 있다"만 쓰면 점수가 모자라요. "누가 더 많이 들어가서, 결과가 실제보다 크게(작게) 나온다"까지 써야 해요! // On the AP exam “it is biased” is not enough. Say who is over-represented and that the result is therefore too high or too low!
? 방송에서 "전화 주세요"로 받은 의견 5000개는 믿을 만할까요? // A TV show gets 5000 call-in opinions. Can you trust them?
> 스스로 전화한 사람들 = 자발적 응답 || people chose to call = voluntary response
> 5000개라도 치우쳐 있다 || even 5000 are one-sided
> 믿기 어렵다 || not reliable
? 도서관 앞에서만 "하루 독서 시간"을 물으면 어느 쪽으로 치우칠까요? // Asking about daily reading time only outside a library: which way does it lean?
> 책을 좋아하는 사람이 더 많이 들어간다 || readers are over-represented
> 실제보다 크게 나온다 || too high
? "건강에 해로운 탄산음료를 줄여야 할까요?"의 문제는? // What is wrong with “Should we cut down on unhealthy soft drinks?”
> "해로운"이라는 말이 이끈다 || the word “unhealthy” pushes
> 질문의 말투에 의한 편향 || wording bias
? 학생 500명에게 설문지를 보내 120명이 답했고, 그중 90명이 "숙제가 너무 많다"고 했습니다. 75%라고 말해도 될까요? // 500 pupils got a form, 120 replied and 90 of them said there is too much homework. May we say 75%?
> 답한 비율 {120|500} = 24%, 380명은 무응답 || response rate {120|500} = 24%; 380 did not reply
> 불만이 큰 학생이 더 많이 답했을 수 있다 || unhappy pupils may reply more
> 75%는 실제보다 클 수 있다 || 75% may be too high
! 표본이 크면 편향이 없다 :: 크기는 흔들림만 줄인다 // A large sample has no bias :: Size cuts only the wobble
! 무응답은 빼고 계산하면 된다 :: 답하지 않은 까닭이 결과와 얽힐 수 있다 // Just drop nonresponse :: The reason for silence may matter
! 편향이란 사람들이 거짓말하는 것 :: 뽑는 방법이나 질문 때문에도 생긴다 // Bias means people lie :: It also comes from sampling and wording
& 인터넷 투표는 어떤 편향? :: 자발적 응답 // Bias in an online poll? :: Voluntary response
& 집 전화로만 조사하면 빠지는 사람은? :: 집 전화가 없는 사람 // Who is missed by landline surveys? :: Those without one
& 편향을 고치려면? :: 방법을 바꾼다 // Cure for bias? :: Change the method
* 편향은 방법의 잘못, 표본을 키워도 사라지지 않는다. // Bias is a fault in the method; a bigger sample does not remove it.
# 좋은 실험의 조건
~ "이 비료를 주니 토마토가 잘 자랐어!" 정말 비료 덕분일까요, 햇볕 덕분일까요? 진짜 범인을 가려내는 탐정의 방법이 실험이에요. // “My tomatoes grew with this fertilizer!” Was it the fertilizer or the sunshine? An experiment is how a detective finds the real cause.
= 네 기둥 // Four pillars
$ 비교 + 무작위 배정 + 반복 + 통제 // comparison + random assignment + replication + control
- 비교: 처리를 받지 않는 집단(대조군)도 둬요. // Comparison: keep a group without the treatment, a control group.
- 무작위 배정: 누가 어느 집단인지 제비로 정해요. // Random assignment: draw lots for who goes where.
- 반복: 집단마다 충분히 여러 명 // Replication: enough people in each group.
- 통제: 물, 햇볕처럼 다른 조건은 똑같이 // Control: keep water, sun and the rest the same.
= 왜 무작위로 나눌까 // Why assign at random?
@ tb; 집단//group,나이//age,운동//sport,건강//health/새 약//new drug,섞임//mixed,섞임//mixed,섞임//mixed/가짜 약//placebo,섞임//mixed,섞임//mixed,섞임//mixed :: 우리가 모르는 차이까지 두 집단에 고르게 섞인다 // Even differences nobody thought of are mixed evenly
= 더 좋은 실험 // Even better
% 방법 ; 까닭 / 가짜 약 (위약) ; "약을 먹었다"는 기대만으로도 나아질 수 있어서 / 눈가림 ; 누가 진짜인지 알면 행동이 달라져서 / 구획 (블록) ; 나이처럼 결과에 영향을 주는 것끼리 먼저 나누고 그 안에서 무작위로 / 짝짓기 ; 비슷한 둘 또는 같은 사람의 두 번을 비교 // method ; why / placebo ; expecting a cure can itself help / blinding ; knowing who has the real one changes behaviour / blocking ; first group by something that matters, such as age, then randomize inside / matched pairs ; compare two alike, or one person twice
? 원하는 사람에게만 새 약을 주고 나머지와 비교했습니다. 무엇이 잘못일까요? // Only volunteers got the new drug and were compared with the rest. What is wrong?
> 원한 사람은 처음부터 다를 수 있다 (더 아프거나 더 열심히) || volunteers may differ from the start
> 무작위 배정이 없다 || no random assignment
? 40명을 두 집단으로 무작위 배정하는 방법은? // How do you assign 40 people to two groups at random?
> 이름표 40장을 섞는다 || shuffle 40 name cards
> 처음 20장은 새 약, 나머지 20장은 가짜 약 || the first 20 get the drug, the other 20 the placebo
? 나이에 따라 효과가 다를 것 같으면? // What if the effect may depend on age?
> 나이대로 먼저 나눈다 (구획) || block by age first
> 구획마다 무작위로 배정한다 || randomize inside each block
? 핸드크림 A와 B를 30명에게 시험합니다. 사람마다 피부가 아주 다를 때 가장 좋은 설계는? // Test hand creams A and B on 30 people whose skin varies a lot. What is the best design?
> 한 사람의 두 손에 A와 B를 바른다 = 짝짓기 || A on one hand and B on the other = matched pairs
> 어느 손에 A인지는 동전으로 정한다 || a coin decides which hand gets A
> 사람마다 두 손의 차이를 비교한다 || compare the two hands of each person
! 대조군은 필요 없다 :: 비교할 것이 없으면 효과를 모른다 // No control group needed :: Without comparison you cannot see an effect
! 무작위 추출과 무작위 배정은 같다 :: 추출은 뽑기, 배정은 나누기 // Random sampling is random assignment :: One picks people, the other splits them
! 구획도 제비로 정한다 :: 구획은 나이처럼 이미 있는 특징으로 // Blocks are drawn by lot :: Blocks use existing traits such as age
& 가짜 약을 뭐라고 부를까? :: 위약 // What is a fake drug called? :: A placebo
& 참가자도 의사도 모르게 하면? :: 이중 눈가림 // Neither patient nor doctor knows? :: Double-blind
& 실험을 여러 명에게 하는 것은? :: 반복 // Using many people is called? :: Replication
* 비교하고, 제비로 나누고, 여럿에게, 다른 조건은 똑같이. // Compare, assign by lot, use many, keep the rest the same.
# 무엇을 결론 내릴 수 있을까
~ 뉴스에 "초콜릿을 먹는 나라에 노벨상이 많다!" 그럼 초콜릿이 상을 줄까요? 숫자가 맞아도 결론은 틀릴 수 있어요. 어디까지 말해도 되는지 배워요. // News: countries that eat more chocolate win more Nobel Prizes! Does chocolate win prizes? Right numbers can give wrong conclusions. Learn how far you may go.
= 두 개의 열쇠 // Two keys
$ 무작위 추출 → 모집단으로 넓힐 수 있다 // random sampling → speak for the population
$ 무작위 배정 → 원인이라고 말할 수 있다 // random assignment → speak of a cause
% 견주기 ; 무작위 배정 O ; 무작위 배정 X / 무작위 추출 O ; 원인 O, 전체로 넓히기 O ; 관계만, 전체로 넓히기 O / 무작위 추출 X ; 원인 O, 참가자와 비슷한 사람까지만 ; 관계만, 조사한 사람들에게만 // compare ; assigned at random ; not assigned / sampled at random ; cause yes, population yes ; link only, population yes / not sampled at random ; cause yes, only people like these ; link only, only these people
= 숨은 범인: 교란변수 // The hidden culprit: confounding
@ ex; 아이스크림 판매↑//ice cream sales up; 더위//hot weather; 물놀이 사고↑//swimming accidents up :: 더위가 둘을 모두 늘린다. 아이스크림은 범인이 아니다! // Heat raises both. Ice cream is innocent!
- 관찰만 했다면 "관계가 있다"까지만! // From observation alone say only “they are linked”!
- 원인을 말하려면 무작위로 나눈 실험이 필요해요. // To claim a cause you need a randomized experiment.
= 결론 문장 쓰기 // Writing the conclusion
- 누구에게: 모집단 전체? 참가자와 비슷한 사람? // Whom does it cover: the population, or people like the volunteers?
- 무엇을: 원인? 관계? // What does it claim: a cause or a link?
? 무작위로 뽑은 500명을 조사했더니 운동하는 사람이 더 행복했습니다. 운동 때문일까요? // In a random sample of 500, people who exercise were happier. Is exercise the cause?
> 배정하지 않은 관찰 || observation, nobody was assigned
> 관계는 모집단까지 말할 수 있지만 원인은 모른다 || the link holds for the population, but no cause is shown
? 지원자 60명을 무작위로 나눈 실험에서 약의 효과가 뚜렷했습니다. 무엇을 말할 수 있을까요? // 60 volunteers were split at random and the drug clearly worked. What may we say?
> 무작위 배정 → 약이 원인이다 || random assignment → the drug is the cause
> 지원자와 비슷한 사람에게까지만 || only for people like the volunteers
? 두 결론을 모두 말하려면? // What is needed for both conclusions?
> 무작위로 뽑고 || sample at random
> 무작위로 나눈다 || and assign at random
? "아침을 먹는 학생의 성적이 높다"는 조사에서 생각할 수 있는 교란변수와, 원인인지 알아볼 실험을 말하세요. // A survey finds that pupils who eat breakfast score higher. Name a possible confounder, and an experiment to test the cause.
> 교란변수: 일찍 자고 일찍 일어나는 습관 등 || confounder: for example regular sleep
> 학생을 제비로 두 집단으로 나눈다 || split pupils by lot
> 한쪽만 아침을 주고 다른 조건은 같게 한 뒤 성적을 비교한다 || give one group breakfast, keep the rest the same, compare scores
! 관계가 강하면 원인이다 :: 숨은 변수가 있을 수 있다 // A strong link is a cause :: There may be a hidden variable
! 실험이면 온 국민에게 맞다 :: 무작위로 뽑지 않았으면 비슷한 사람까지만 // An experiment covers everybody :: Without random sampling, only similar people
! 교란변수 = 아무 다른 변수 :: 두 변수 모두와 얽힌 변수라야 한다 // Any other variable confounds :: It must be tied to both variables
& 원인을 말하게 해 주는 것은? :: 무작위 배정 // What allows a causal claim? :: Random assignment
& 모집단으로 넓히게 해 주는 것은? :: 무작위 추출 // What allows generalizing? :: Random sampling
& 관찰 연구로 원인을 증명할 수 있나? :: 없다 // Can observation prove a cause? :: No
* 뽑기가 무작위면 넓게, 나누기가 무작위면 원인까지. // Random picking lets you generalize; random splitting lets you say “because”.`;

  W.st2 = `
# 표본비율
~ 동전 10번을 던지면 앞면이 꼭 5번 나올까요? 4번, 6번, 어쩌다 8번도 나와요. 조사도 똑같이 뽑을 때마다 조금씩 달라져요. // Toss a coin 10 times: exactly 5 heads? You may see 4, 6, even 8. Surveys wobble in just the same way.
= "그렇다"의 비율 // The share of yes
$ p̂ = {x|n}
% 기호 ; 읽기 ; 뜻 / p ; 피 ; 모집단의 진짜 비율 (모른다) / p̂ ; 피 햇 (모자 쓴 피) ; 표본에서 구한 비율 (안다) / x ; 엑스 ; "그렇다"의 수 / n ; 엔 ; 표본의 크기 // symbol ; read ; meaning / p ; p ; the true share, unknown / p̂ ; p-hat, p in a hat ; the share in the sample, known / x ; x ; the number of yes / n ; n ; the sample size
= 뽑을 때마다 달라진다 // Different every time
@ nl; 0.2; 0.8; 0.1; c0.44; c0.48; c0.52; c0.56; c0.5; c0.38; t0.5:p :: p = 0.5 인 모집단에서 여섯 번 뽑은 p̂. 모두 다르지만 p 둘레에 모인다 // Six samples from a population with p = 0.5: all different, all near p
+ 이 흔들림은 실수가 아니에요. 전체 대신 일부를 보기 때문에 생기는 자연스러운 일이에요. // This wobble is no mistake. It is the natural price of looking at a part.
= 합칠 때는 사람 수로 // Combine by counts
- 비율끼리 평균 내지 말고, "그렇다"의 수를 모두 더해 전체 사람 수로 나눠요. // Do not average the shares: add all the yes answers and divide by everybody.
? 250명 중 90명이 찬성했습니다. p̂ 은? // 90 of 250 said yes. Find p̂.
> {90|250}
> 0.36
? p̂ = 0.45, n = 400 일 때 찬성한 사람은? // p̂ = 0.45 and n = 400. How many said yes?
> 0.45 × 400
> 180명 || 180
? 60명 중 21명, 80명 중 28명을 합친 표본비율은? // Combine 21 of 60 and 28 of 80.
> {21 + 28|60 + 80} = {49|140}
> 0.35
? 100명 중 60명이 찬성한 조사와 400명 중 180명이 찬성한 조사를 합친 p̂ 은 두 비율의 평균보다 클까요, 작을까요? // Combine 60 of 100 and 180 of 400. Is p̂ above or below the mean of the two shares?
> 합친 비율 {240|500} = 0.48 || combined {240|500} = 0.48
> 두 비율의 평균 {0.6 + 0.45|2} = 0.525 || mean of shares {0.6 + 0.45|2} = 0.525
> 작다. 사람이 많은 조사 쪽으로 끌려간다 || below; the larger survey pulls harder
! p̂ 과 p를 같게 쓴다 :: p̂ 은 표본, p는 모집단 // Treating p̂ and p as one :: p̂ is the sample, p the population
! 비율끼리 평균을 낸다 :: 사람 수를 더해 나눈다 // Averaging proportions :: Add the counts, then divide
! p̂ 이 p와 다르면 조사가 잘못되었다 :: 흔들리는 것이 정상 // p̂ ≠ p means a bad survey :: Some wobble is normal
& 50명 중 10명이면 p̂은? :: 0.2 // 10 of 50: p̂? :: 0.2
& p̂의 범위는? :: 0부터 1까지 // Range of p̂? :: 0 to 1
& 새로 뽑으면 변하는 것은 p? p̂? :: p̂ // A new sample changes p or p̂? :: p̂
* p̂ 은 표본의 비율, 뽑을 때마다 p 둘레에서 흔들린다. // p̂ is the sample share, wobbling around p.
# 표본비율의 분포
~ 전국에서 똑같은 조사를 1만 번 한다면? 1만 개의 p̂ 을 쌓으면 아름다운 종 모양 산이 솟아요. 산꼭대기는 바로 진짜 p! // Run the same survey 10,000 times and pile up the p̂s. A lovely bell-shaped hill appears, with its peak right at the true p!
= 산의 가운데와 너비 // Centre and width
$ 평균 p,  표준편차 √({p(1 − p)|n}) // mean p,  standard deviation √({p(1 − p)|n})
@ be; -2; 2; -2:0.4; -1:0.45; 0:0.5; 1:0.55; 2:0.6 :: p = 0.5, n = 100. 표준편차 0.05라 약 95%가 0.4와 0.6 사이 // p = 0.5, n = 100: sd 0.05, so about 95% lie between 0.4 and 0.6
- 가운데는 p: 치우치지 않았다! // Centred at p: no bias!
- n이 4배면 너비는 절반 (√ 때문에) // 4 times n halves the width, because of the √.
@ tb; n,25,100,400,1600/표준편차//sd,0.1,0.05,0.025,0.0125 :: p = 0.5 일 때. n이 4배씩 커지면 절반씩 // For p = 0.5: four times n, half the sd
= 종 모양인지 확인 // Is it bell-shaped?
$ np ≥ 10,  n(1 − p) ≥ 10
% 조건 ; 까닭 / 무작위로 뽑았다 ; 치우치지 않게 / 표본이 모집단의 10% 이하 ; 하나하나 독립처럼 볼 수 있게 / np와 n(1 − p)가 10 이상 ; 종 모양이 되게 // condition ; why / random sample ; no bias / sample at most 10% of the population ; draws act as if independent / np and n(1 − p) at least 10 ; bell shape
= 확률 구하기 // Finding probabilities
- z = {p̂ − p|표준편차} 로 바꾸어 정규분포표를 봐요. // Turn it into z = {p̂ − p|sd} and use the normal table.
? p = 0.5, n = 100 일 때 표준편차는? // p = 0.5, n = 100. Find the standard deviation.
> √({0.5 × 0.5|100}) = √(0.0025)
> 0.05
? 위에서 p̂ 이 0.4와 0.6 사이일 확률은 약? // About how likely is it that p̂ is between 0.4 and 0.6?
> 0.5 ± 0.1 = 평균 ± 2 × 표준편차 || 0.5 ± 0.1 = mean ± 2 sd
> 약 95% || about 95%
? p = 0.03, n = 200 이면 종 모양으로 보아도 될까요? // p = 0.03, n = 200. May we treat it as bell-shaped?
> np = 6 < 10
> 안 된다 || no
? 어느 학교 학생의 40%가 안경을 씁니다. 150명을 무작위로 뽑을 때 p̂ 이 0.5보다 클 확률은? (P(0 ≤ Z ≤ 2.5) = 0.4938) // 40% of pupils wear glasses. For a random 150, find the chance that p̂ exceeds 0.5, given P(0 ≤ Z ≤ 2.5) = 0.4938.
> np = 60, n(1 − p) = 90 → 종 모양 || np = 60, n(1 − p) = 90 → bell-shaped
> 표준편차 √({0.24|150}) = 0.04,  z = {0.1|0.04} = 2.5 || sd √({0.24|150}) = 0.04,  z = {0.1|0.04} = 2.5
> 0.5 − 0.4938 = 0.0062
! n이 4배면 너비는 {1|4} :: √ 때문에 {1|2} // 4 times n gives {1|4} of the width :: The √ makes it {1|2}
! n만 크면 늘 종 모양 :: np 와 n(1 − p)를 모두 본다 // Large n is always enough :: Check np and n(1 − p)
! p̂ 의 표준편차 = √(np(1 − p)) :: 그것은 사람 수의 표준편차 // The sd of p̂ is √(np(1 − p)) :: That is for the count
& p = 0.2, n = 400의 표준편차는? :: 0.02 // sd for p = 0.2, n = 400? :: 0.02
& p = 0.1, n = 50이면 종 모양? :: 아니다 (np = 5) // Bell-shaped for p = 0.1, n = 50? :: No, np = 5
& 분포의 가운데는? :: p // Centre of the distribution? :: p
* p̂ 들은 p를 가운데로 종 모양, 너비는 √({p(1 − p)|n}). // The p̂s form a bell at p with width √({p(1 − p)|n}).
# 신뢰구간 만들기
~ 물고기를 작살로 한 점만 찌르면 놓치기 쉬워요. 그물을 던지면? 훨씬 잘 잡히죠! "0.6"이라는 점 대신 "0.52에서 0.68"이라는 그물이 신뢰구간이에요. // Spear at one point and you miss the fish. Cast a net! Instead of the point 0.6, the net “0.52 to 0.68” is a confidence interval.
= 점에서 그물로 // From point to net
$ p̂ ± z* × √({p̂(1 − p̂)|n})
@ nl; 0.45; 0.75; 0.05; s0.5216,0.6784; c0.6; t0.6:p̂ :: 가운데 p̂ = 0.6, 양쪽으로 오차한계 0.078 // Centre p̂ = 0.6 with a margin of 0.078 each side
% 이름 ; 식 ; 보기 / 표준오차 SE ; √({p̂(1 − p̂)|n}) ; 0.04 / 임계값 z* ; 신뢰도가 정한다 ; 1.96 / 오차한계 ; z* × SE ; 0.0784 // name ; formula ; example / standard error SE ; √({p̂(1 − p̂)|n}) ; 0.04 / critical value z* ; set by the level ; 1.96 / margin of error ; z* × SE ; 0.0784
= z* 는 어디서 왔나 // Where z* comes from
@ be; -1.96; 1.96; -1.96:−1.96; 0:0; 1.96:1.96 :: 가운데 95%를 담으려면 표준편차 1.96개만큼 // To hold the middle 95% go 1.96 sd each way
$ 90%: 1.645,  95%: 1.96,  99%: 2.576
= 네 걸음으로 쓰기 // Write it in four steps
- 무엇을: "모비율 p의 95% 신뢰구간" // Say what: a 95% interval for the proportion p.
- 조건: 무작위, 10%, 성공과 실패가 10 이상 // Conditions: random, 10%, at least 10 successes and failures.
- 계산: p̂ ± z* × SE // Calculate p̂ ± z* × SE.
- 말로: "95% 신뢰도로 …의 비율은 ○와 ○ 사이" // In words: “We are 95% confident that the proportion of … is between … and …”.
? p̂ = 0.6, n = 150 일 때 표준오차는? // p̂ = 0.6, n = 150. Find the standard error.
> √({0.6 × 0.4|150}) = √(0.0016)
> 0.04
? 위의 95% 신뢰구간은? // Find its 95% interval.
> 오차한계 1.96 × 0.04 = 0.0784 || margin 1.96 × 0.04 = 0.0784
> 0.6 ± 0.0784
> 0.5216부터 0.6784까지 || 0.5216 to 0.6784
? 신뢰구간이 0.31부터 0.39까지일 때 p̂ 과 오차한계는? // An interval runs from 0.31 to 0.39. Find p̂ and the margin of error.
> p̂ = 가운데 = {0.31 + 0.39|2} = 0.35 || p̂ = middle = {0.31 + 0.39|2} = 0.35
> 오차한계 = 너비의 절반 = 0.04 || margin = half the width = 0.04
? 학생 400명 중 80명이 자전거로 등교합니다. 비율의 90% 신뢰구간을 구하고 말로 풀어 쓰세요. // 80 of 400 pupils cycle to school. Find a 90% interval and put it in words.
> p̂ = 0.2, 성공 80, 실패 320 → 조건 맞음 || p̂ = 0.2, 80 successes, 320 failures → conditions hold
> SE = √({0.16|400}) = 0.02,  1.645 × 0.02 = 0.0329
> 0.167부터 0.233까지 || 0.167 to 0.233
> 90% 신뢰도로, 전체 학생 중 자전거로 오는 비율은 16.7%와 23.3% 사이 || we are 90% confident that 16.7% to 23.3% of all pupils cycle
! 오차한계 = 너비 전체 :: 너비의 절반 // Margin = full width :: Half of it
! n으로 나누고 √를 잊는다 :: √({p̂(1 − p̂)|n}) // Forgetting the √ :: √({p̂(1 − p̂)|n})
! "표본의 95%가 이 안에 있다" :: 모비율에 대한 이야기 // “95% of the sample is in here” :: It is about the population proportion
& p̂ = 0.5, n = 100의 SE는? :: 0.05 // SE for p̂ = 0.5, n = 100? :: 0.05
& 구간이 0.4부터 0.5까지면 p̂은? :: 0.45 // Interval 0.4 to 0.5: p̂? :: 0.45
& 99%의 z*는? :: 2.576 // z* for 99%? :: 2.576
* 어림값 ± 임계값 × 표준오차. // Estimate ± critical value × standard error.
# 신뢰도의 뜻
~ 고리 던지기를 100번 하면 95번쯤 말뚝에 걸리는 선수! 이미 던진 고리 하나는 걸렸거나 안 걸렸거나 둘 중 하나예요. 95%는 "선수의 실력"이에요. // A ring-toss player hits 95 times in 100. One ring already thrown is either on the peg or not. The 95% describes the player’s skill.
= 95%는 방법의 실력 // 95% is the skill of the method
@ nl; 0.3; 0.7; 0.1; s0.42,0.56; t0.5:p; o0.5 :: 말뚝 p는 가만히 있고, 표본마다 그물(구간)의 자리가 달라진다. 이 그물은 p를 잡았다 // The peg p stays still; each sample throws the net somewhere else. This one caught p
% 말 ; 맞을까 / "이 방법으로 구간을 많이 만들면 약 95%가 p를 담는다" ; 맞다 / "95% 신뢰도로 p는 이 구간에 있다" ; 맞다 (약속된 말투) / "p가 이 구간에 있을 확률이 95%" ; 틀리다. p는 움직이지 않는다 / "사람들의 95%가 이 구간에 있다" ; 틀리다 // statement ; right? / “of many intervals made this way about 95% contain p” ; yes / “we are 95% confident p is in this interval” ; yes, the agreed wording / “the probability that p is in here is 95%” ; no, p does not move / “95% of people are in here” ; no
= 넓이를 바꾸는 것 // What changes the width
@ tb; 바꾸기//change,구간의 너비//width/신뢰도 ↑//level up,넓어진다//wider/n ↑//n up,좁아진다//narrower/n × 4,절반//half :: 더 확실하게 잡으려면 더 큰 그물, 더 정확하게 말하려면 더 많은 자료 // Surer means a bigger net; sharper means more data
= 구간으로 판단하기 // Judge with an interval
- 어떤 값이 구간 안에 있으면 "그럴 수 있다", 밖에 있으면 "그 값은 믿기 어렵다" // A value inside is plausible; one outside is hard to believe.
? 95% 신뢰구간을 60개 만들면 참값을 놓치는 것은 약 몇 개? // Of 60 intervals at 95%, about how many miss?
> 60 × 0.05
> 약 3개 || about 3
? 신뢰도를 95%에서 99%로 올리면 구간은? // The level goes from 95% to 99%. What happens to the interval?
> z*: 1.96 → 2.576
> 넓어진다 || it gets wider
? 구간이 0.52부터 0.60까지입니다. "과반이 찬성한다"고 할 만할까요? // An interval runs from 0.52 to 0.60. May we say a majority agrees?
> 구간 전체가 0.5보다 위 || all of it is above 0.5
> 그렇다 || yes
? 같은 자료로 만든 90%, 95%, 99% 구간이 (0.41, 0.55), (0.388, 0.572), (0.421, 0.539) 중 하나씩입니다. 어느 것이 99%이고, p̂ 은? // The 90%, 95% and 99% intervals of one data set are, in some order, (0.41, 0.55), (0.388, 0.572), (0.421, 0.539). Which is 99%, and what is p̂?
> 너비: 0.14, 0.184, 0.118 || widths: 0.14, 0.184, 0.118
> 가장 넓은 (0.388, 0.572)가 99% || the widest, (0.388, 0.572), is 99%
> 모두 가운데가 같다: p̂ = 0.48 || all share a middle: p̂ = 0.48
! p가 구간에 들어올 확률이 95% :: 95%는 방법이 성공하는 비율 // p has a 95% chance of being in it :: 95% is how often the method works
! 신뢰도가 높을수록 늘 좋다 :: 너무 넓으면 쓸모가 없다 // Higher level is always better :: Too wide is useless
! n이 2배면 너비가 절반 :: 4배라야 절반 // Double n halves the width :: It takes four times n
& 90% 구간 100개 중 참값을 담는 것은 약? :: 90개 // Of 100 intervals at 90%, about how many catch p? :: 90
& n을 늘리면 구간은? :: 좁아진다 // Larger n makes the interval? :: Narrower
& 구간 (0.48, 0.55)로 과반이라 할 수 있나? :: 없다 // Does (0.48, 0.55) show a majority? :: No
* 신뢰도는 그물 하나의 확률이 아니라 그물 던지기의 실력. // The level is the skill of the throw, not the chance for one net.
# 표본의 크기 정하기
~ 생일 파티 초대장을 몇 장 찍을까? 너무 많으면 돈이 아깝고 적으면 모자라죠. 조사도 "몇 명이면 충분할까"를 미리 계산해요. // How many invitations to print? Too many wastes money, too few falls short. Surveys work out in advance how many people are enough.
= 오차한계에서 거꾸로 // Backwards from the margin
$ n ≥ ({z*|E})^2 × p(1 − p)
- 원하는 오차한계 E를 정해요. // Decide the margin E you want.
- 신뢰도에서 z*를 골라요. // Get z* from the level.
- p의 짐작이 있으면 그 값을, 없으면 0.5를 넣어요. // Use a guess for p, or 0.5 if you have none.
- 나온 수는 무조건 올림! 384.16이면 385명 // Always round up! 384.16 means 385.
= 왜 0.5가 안전할까 // Why 0.5 is safe
@ gr; -0.15,1.15,-0.05,0.32; P-1,1,0; V0.5; p0.5,0.25 :: p(1 − p)는 p = 0.5 에서 가장 크다. 가장 큰 n을 준비하면 어떤 p라도 괜찮다 // p(1 − p) is largest at 0.5, so that n is enough whatever p is
= 오차를 줄이는 값 // The price of accuracy
@ tb; E,0.1,0.05,0.03,0.01/n (95%),97,385,1068,9604 :: 오차를 절반으로 줄이려면 사람은 4배! // Halve the margin, four times the people!
+ 여론조사가 보통 1000명쯤 묻는 까닭이에요. 오차가 약 3%포인트면 쓸 만하고, 1%로 줄이려면 거의 만 명이 필요하니까요. // That is why polls ask about 1000 people: 3 points is good enough, while 1 point needs almost ten thousand.
? 95% 신뢰도로 오차한계 0.05 이하, p를 모를 때 n은? // 95% level, margin at most 0.05, p unknown. Find n.
> ({1.96|0.05})^2 × 0.25 = 1536.64 × 0.25
> 384.16 → 385
? 오차한계를 절반으로 줄이려면 표본은 몇 배? // To halve the margin, how many times the sample?
> E가 {1|2} 배 → ({1|E})^2 은 4배 || E × {1|2} → ({1|E})^2 × 4
> 4배 || 4 times
? p가 0.2쯤이라고 알 때 95%, 오차한계 0.04의 n은? // p is about 0.2. Find n for 95% and margin 0.04.
> ({1.96|0.04})^2 × 0.16 = 2401 × 0.16
> 384.16 → 385
? 예산이 600명까지입니다. p를 모를 때 95% 신뢰도에서 얻을 수 있는 오차한계는 약? // The budget allows 600 people. With p unknown, about what margin can you get at 95%?
> E = 1.96 × √({0.25|600})
> √(0.000417) ≈ 0.0204
> 약 0.04 (4%포인트) || about 0.04, 4 points
! 384.16 → 384 :: 올려서 385 // 384.16 → 384 :: Round up to 385
! 모집단이 크면 n도 크게 :: 모집단이 충분히 크면 n은 거의 그대로 // A larger population needs a larger n :: Hardly, once it is large
! p를 모르면 0을 넣는다 :: 0.5를 넣는다 // Unknown p: use 0 :: Use 0.5
& n = 150.2면 몇 명? :: 151 // n = 150.2 means? :: 151
& 오차를 {1|3}로 줄이려면 n은? :: 9배 // Margin × {1|3}: n? :: 9 times
& p(1 − p)의 최댓값은? :: 0.25 // Largest p(1 − p)? :: 0.25
* 모르면 0.5, 나온 수는 올림, 오차 절반이면 사람은 4배. // Unknown: 0.5. Round up. Half the margin costs four times the people.
# 두 비율의 차이
~ 우리 반과 옆 반 중 어느 반이 고양이를 더 좋아할까? 60%와 45%, 15%포인트 차이가 진짜일까요 우연일까요? 차이에도 그물을 던져 봐요. // Which class likes cats more, 60% or 45%? Is the 15-point gap real or luck? Cast a net over the difference too.
= 차이의 신뢰구간 // Interval for a difference
$ (p̂₁ − p̂₂) ± z* × √({p̂₁(1 − p̂₁)|n₁} + {p̂₂(1 − p̂₂)|n₂})
- 가운데는 두 표본비율의 차이 // The centre is the difference of the two sample shares.
- 두 표본의 흔들림은 "분산"으로 더해요. 빼기인데도 더해요! // The wobbles add as variances, even though we subtract!
@ rt; SE₁; SE₂; SE :: 서로 독립인 두 흔들림은 직각삼각형의 두 변처럼 합쳐진다 // Two independent wobbles combine like the legs of a right triangle
= 0이 들어 있나? // Is 0 inside?
@ nl; -0.1; 0.3; 0.1; s0.032,0.268; c0.15 :: 구간에 0이 없다 → 차이가 있다고 볼 만하다 // 0 is outside → good evidence of a difference
% 구간 ; 결론 / 모두 양수 ; 첫째가 더 크다고 볼 만하다 / 모두 음수 ; 둘째가 더 크다고 볼 만하다 / 0을 포함한다 ; 차이가 있다고 말할 근거가 부족하다 // interval ; conclusion / all positive ; the first seems larger / all negative ; the second seems larger / contains 0 ; not enough evidence of a difference
= 조건 // Conditions
- 두 표본이 서로 독립이고 무작위 // Two independent random samples.
- 두 표본 모두 "그렇다"와 "아니다"가 10 이상 // At least 10 yes and 10 no in each.
? 100명 중 60명, 200명 중 90명일 때 비율의 차이는? // 60 of 100 and 90 of 200. Find the difference.
> 0.6 − 0.45
> 0.15
? 위의 표준오차는? // Find its standard error.
> √({0.24|100} + {0.2475|200}) = √(0.0024 + 0.0012)
> 약 0.06 || about 0.06
? 차이의 95% 구간이 −0.02부터 0.11까지이면? // The 95% interval for a difference is −0.02 to 0.11. What does it say?
> 0을 포함한다 || it contains 0
> 차이가 있다고 말하기 어렵다 || no clear difference
? 첫째와 둘째 물음의 95% 신뢰구간을 구하고, 두 집단이 다르다고 할 수 있는지 말하세요. // Find the 95% interval for the first two questions and say whether the groups differ.
> 1.96 × 0.0603 = 0.118
> 0.15 ± 0.118 → 0.032부터 0.268까지 || 0.15 ± 0.118 → 0.032 to 0.268
> 0이 없다 → 첫째 집단의 비율이 더 높다고 볼 만하다 || no 0 → the first group’s proportion seems higher
! 표준오차를 뺀다 :: 분산을 더한 뒤 √ // Subtracting standard errors :: Add variances, then √
! SE₁ + SE₂ :: √(SE₁² + SE₂²)
! 0을 포함하면 두 비율이 같다 :: 다르다는 근거가 부족할 뿐 // Containing 0 proves equality :: It only means weak evidence
& SE가 0.03과 0.04이면 차이의 SE는? :: 0.05 // SEs 0.03 and 0.04: SE of the difference? :: 0.05
& 구간 (0.01, 0.09)는 차이가 있다? :: 그렇다 // Does (0.01, 0.09) show a difference? :: Yes
& p̂₁ = 0.7, p̂₂ = 0.5면 가운데는? :: 0.2 // Centre for 0.7 and 0.5? :: 0.2
* 차이 ± z* × √(분산의 합), 0이 들어 있는지 본다. // Difference ± z* × √(sum of variances); then look for 0.`;

  W.st3 = `
# 귀무가설과 대립가설
~ 재판은 "이 사람은 죄가 없다"고 보고 시작해요. 증거가 아주 강해야 뒤집죠. 가설검정도 "아무 일도 없었다"에서 시작하는 재판이에요! // A trial begins with “innocent”. Only strong evidence overturns it. A hypothesis test is a trial that begins with “nothing happened”!
= 두 주장 // Two claims
$ H₀: p = p₀,   Hₐ: p > p₀ (또는 <, ≠) // H₀: p = p₀,   Hₐ: p > p₀ (or <, ≠)
% 견주기 ; 귀무가설 H₀ ; 대립가설 Hₐ / 뜻 ; 달라진 것이 없다 ; 밝히고 싶은 주장 / 기호 ; = ; >, <, ≠ / 재판 ; 무죄 ; 유죄 / 처음 태도 ; 참이라고 놓고 시작 ; 증거가 있어야 인정 // compare ; null H₀ ; alternative Hₐ / meaning ; nothing has changed ; the claim to show / sign ; = ; >, <, ≠ / trial ; innocent ; guilty / at the start ; assumed true ; needs evidence
= 말에서 기호로 // From words to signs
@ tb; 말//words,Hₐ/높아졌다//has risen,p > p₀/낮아졌다//has fallen,p < p₀/달라졌다//has changed,p ≠ p₀ :: 방향이 있으면 한쪽, 없으면 양쪽 검정 // A direction gives a one-sided test, no direction a two-sided one
= 세 가지 약속 // Three rules
- 가설은 모수 p로 써요. 표본의 p̂ 은 이미 아는 수라 가설이 필요 없어요. // Write hypotheses about p. The sample’s p̂ is already known.
- H₀에는 꼭 = 가 들어가요. // H₀ always contains =.
- 자료를 보기 전에 정해요. 보고 나서 방향을 고르면 반칙! // Decide before seeing the data. Choosing a direction afterwards is cheating!
? "합격률이 70%보다 높아졌다"를 검정할 때 가설은? // State hypotheses for “the pass rate has risen above 70%”.
> H₀: p = 0.7
> Hₐ: p > 0.7
? "동전이 공정하지 않다"의 가설은? // State hypotheses for “the coin is not fair”.
> H₀: p = 0.5
> Hₐ: p ≠ 0.5 :: 어느 쪽으로 치우쳤는지는 말하지 않았다 // It does not say which way
? "H₀: p̂ = 0.3"은 왜 틀렸을까요? // What is wrong with “H₀: p̂ = 0.3”?
> p̂ 은 표본에서 이미 구한 수 || p̂ is already known from the sample
> 모수로 써야 한다: H₀: p = 0.3 || use the parameter: H₀: p = 0.3
? 과자 회사는 불량률이 2% 이하라고 합니다. 소비자 단체는 더 많다고 의심해 500개를 조사하니 불량이 2.8%였습니다. 가설과 p의 뜻을 쓰세요. // A snack maker says at most 2% are faulty. A consumer group suspects more and finds 2.8% faulty among 500. State the hypotheses and define p.
> p = 이 회사가 만드는 모든 과자의 불량률 || p = the share of faulty items among all this company makes
> H₀: p = 0.02,  Hₐ: p > 0.02 :: 0.028은 가설에 쓰지 않는다 // 0.028 does not appear
! 밝히고 싶은 것을 H₀에 쓴다 :: Hₐ에 쓴다 // Putting your claim in H₀ :: It goes in Hₐ
! p의 뜻을 쓰지 않는다 :: "p = 무엇의 비율"을 꼭 쓴다 // Not saying what p is :: Always define it
! Hₐ에 표본에서 나온 수를 쓴다 :: H₀와 같은 p₀를 쓴다 // Using the sample value in Hₐ :: Use the same p₀ as H₀
& H₀에 꼭 들어가는 기호는? :: = // Sign always in H₀? :: =
& "줄었다"의 Hₐ는? :: p < p₀ // Hₐ for “has fallen”? :: p < p₀
& Hₐ: p ≠ 0.4는 한쪽? 양쪽? :: 양쪽 // Is Hₐ: p ≠ 0.4 one- or two-sided? :: Two-sided
* H₀는 "그대로다", Hₐ는 밝히고 싶은 것. 늘 모수로 쓴다. // H₀ says no change, Hₐ is the claim; always about the parameter.
# 검정통계량 z
~ 키가 185 cm면 큰 걸까요? 농구팀에서는 보통, 초등학교에서는 거인! 얼마나 놀라운지는 "보통의 흔들림"에 견주어야 알 수 있어요. // Is 185 cm tall? Ordinary on a basketball team, a giant in primary school! Surprise is measured against the usual wobble.
= 표준편차 몇 개만큼? // How many standard deviations?
$ z = {p̂ − p₀|√(p₀(1 − p₀) ÷ n)}
@ be; 1.6; 3.5; 0:0; 1.6:1.6 :: H₀가 참일 때 z의 분포. 우리의 z = 1.6 은 가운데에서 꽤 오른쪽 // The z values if H₀ is true; ours, 1.6, is well to the right
- 위: 기대에서 벗어난 만큼 // Top: how far off we are.
- 아래: H₀가 참일 때 보통 벗어나는 만큼 // Bottom: the usual miss if H₀ is true.
= 분모에는 왜 p₀? // Why p₀ below?
% 견주기 ; 신뢰구간 ; 검정 / 분모에 넣는 비율 ; p̂ ; p₀ / 까닭 ; p를 모르니 가장 좋은 짐작 ; H₀가 참이라고 놓았으니 // compare ; interval ; test / share used below ; p̂ ; p₀ / why ; p is unknown, so the best guess ; we assume H₀ is true
= z의 크기 읽기 // Reading the size of z
@ tb; z의 크기//size of z,0~1,1~2,2~3,3↑/느낌//feels,흔함//common,가끔//some,드묾//rare,놀람!//wow! :: 클수록 H₀를 믿기 어렵다 // The larger, the harder to believe H₀
? p₀ = 0.5, n = 100, p̂ = 0.58 일 때 z는? // p₀ = 0.5, n = 100, p̂ = 0.58. Find z.
> 표준편차 √({0.25|100}) = 0.05 || sd √({0.25|100}) = 0.05
> {0.08|0.05} = 1.6
? p₀ = 0.2, n = 400, p̂ = 0.17 일 때 z는? // p₀ = 0.2, n = 400, p̂ = 0.17. Find z.
> √({0.16|400}) = 0.02
> {−0.03|0.02} = −1.5
? p̂ 은 그대로인데 n이 4배가 되면 z는? // p̂ stays the same but n is 4 times as large. What happens to z?
> 분모가 절반이 된다 || the bottom halves
> z는 2배 || z doubles
? 동전을 400번 던져 앞면이 220번 나왔습니다. 공정한 동전의 z를 구하고, 100번 던져 55번일 때와 비교하세요. // A coin gives 220 heads in 400. Find z for a fair coin and compare with 55 heads in 100.
> 400번: √({0.25|400}) = 0.025,  z = {0.05|0.025} = 2 || 400 tosses: √({0.25|400}) = 0.025,  z = {0.05|0.025} = 2
> 100번: z = {0.05|0.05} = 1 || 100 tosses: z = {0.05|0.05} = 1
> 같은 55%라도 많이 던질수록 더 놀랍다 || the same 55% is more surprising with more tosses
! 분모에 p̂ 을 쓴다 :: 검정에서는 p₀ // Using p̂ below :: Tests use p₀
! z = {p₀ − p̂|…} :: p̂ − p₀ 의 순서 // z = {p₀ − p̂|…} :: The order is p̂ − p₀
! 앞면의 수 58을 p̂ 에 넣는다 :: 비율 0.58을 넣는다 // Using the count 58 as p̂ :: Use the share 0.58
& p̂ = p₀이면 z는? :: 0 // p̂ = p₀: z? :: 0
& 차이 0.06, 표준편차 0.02면 z는? :: 3 // Gap 0.06, sd 0.02: z? :: 3
& z = −2의 뜻은? :: 표준편차 2개만큼 아래 // Meaning of z = −2? :: 2 sd below
* z는 H₀에서 표준편차 몇 개만큼 떨어졌는지. // z counts the standard deviations away from H₀.
# p-값과 판단
~ 친구가 동전을 10번 던져 10번 다 앞면! "우연이야"라고 하네요. 공정한 동전이라면 그럴 확률은 {1|1024}. 믿을 수 있나요? 그 확률이 바로 p-값이에요. // A friend tosses 10 heads in a row and says it was luck. For a fair coin the chance is {1|1024}. Do you believe it? That chance is the p-value.
= p-값이란 // What the p-value is
$ H₀가 참일 때, 이만큼 또는 더 치우친 결과가 나올 확률 // the chance, if H₀ is true, of a result at least this extreme
@ be; 2; 3.5; 0:0; 2:2 :: z = 2, Hₐ: p > p₀ 일 때 p-값은 오른쪽 꼬리 0.0228 // For z = 2 and Hₐ: p > p₀ the p-value is the right tail, 0.0228
% Hₐ ; p-값 / p > p₀ ; z의 오른쪽 넓이 / p < p₀ ; z의 왼쪽 넓이 / p ≠ p₀ ; 한쪽 꼬리의 2배 // Hₐ ; p-value / p > p₀ ; area right of z / p < p₀ ; area left of z / p ≠ p₀ ; twice one tail
= 판단하기 // Deciding
@ ex; p-값 ≤ α → H₀ 기각//p-value ≤ α → reject H₀; p-값 > α → 기각하지 못함//p-value > α → fail to reject :: α는 미리 정한 기준, 보통 0.05 // α is a line fixed in advance, often 0.05
- 작으면 "우연이라기엔 너무 드물다" → H₀를 버려요. // Small: too rare for luck → reject H₀.
- 크면 "우연일 수도 있다" → 버릴 근거가 부족해요. // Large: could be luck → not enough evidence.
= 결론 문장 // The conclusion sentence
+ "p-값 0.03이 0.05보다 작으므로 H₀를 기각한다. 합격률이 70%보다 높아졌다는 설득력 있는 증거가 있다." 비교, 판단, 상황. 이 세 가지를 꼭 넣어요! // “As the p-value 0.03 is below 0.05 we reject H₀. There is convincing evidence that the pass rate is above 70%.” Comparison, decision, context: always all three!
? p-값 0.03, α = 0.05 일 때 판단은? // p-value 0.03, α = 0.05. What is the decision?
> 0.03 ≤ 0.05
> H₀를 기각한다 || reject H₀
? z = 2, Hₐ: p > p₀ 일 때 p-값은? (0부터 2까지 0.4772) // z = 2, Hₐ: p > p₀. Find the p-value, given 0.4772 from 0 to 2.
> 0.5 − 0.4772
> 0.0228
? 위에서 Hₐ: p ≠ p₀ 이면? // And if Hₐ: p ≠ p₀?
> 양쪽 꼬리: 2 × 0.0228 || both tails: 2 × 0.0228
> 0.0456
? 합격률이 55%이던 시험을 새 방법으로 공부한 400명 중 240명이 붙었습니다. α = 0.05로 합격률이 높아졌는지 검정하세요. (0부터 2.01까지 0.4778) // The pass rate used to be 55%. With a new method 240 of 400 pass. Test at α = 0.05 whether it has risen, given 0.4778 from 0 to 2.01.
> H₀: p = 0.55,  Hₐ: p > 0.55,  p̂ = 0.6
> √({0.55 × 0.45|400}) = 0.0249,  z = {0.05|0.0249} = 2.01
> p-값 = 0.5 − 0.4778 = 0.0222 ≤ 0.05 || p-value = 0.5 − 0.4778 = 0.0222 ≤ 0.05
> H₀ 기각: 높아졌다는 증거가 있다 || reject H₀: there is evidence of a rise
! p-값 = H₀가 참일 확률 :: H₀가 참일 때 이런 자료가 나올 확률 // The p-value is the chance H₀ is true :: It is the chance of such data if H₀ is true
! p-값이 크면 H₀가 참 :: 버릴 근거가 부족할 뿐 // A large p-value proves H₀ :: It only fails to reject it
! p-값이 작을수록 효과가 크다 :: 표본이 크면 작은 효과에도 작아진다 // A smaller p-value is a bigger effect :: A big sample makes it small even for tiny effects
& p-값 0.08, α = 0.05면? :: 기각하지 못함 // p-value 0.08, α = 0.05? :: Fail to reject
& 한쪽 꼬리가 0.01이면 양쪽 p-값은? :: 0.02 // One tail 0.01: two-sided p-value? :: 0.02
& z = 0이고 Hₐ: p > p₀면 p-값은? :: 0.5 // z = 0, Hₐ: p > p₀: p-value? :: 0.5
* p-값은 "우연이라면 얼마나 드문가". 기준보다 작으면 H₀를 버린다. // The p-value says how rare it is by luck. Below the line, reject H₀.
# 두 가지 오류와 검정력
~ 화재경보기의 두 가지 실수! 토스트만 태웠는데 삐삐삐(헛경보), 진짜 불인데 조용(놓침). 둘 다 0으로 만들 수는 없어요. 어느 쪽이 더 무서울까요? // Two mistakes of a fire alarm: beeping at burnt toast, or silence in a real fire. You cannot make both zero. Which is scarier?
= 네 가지 결과 // Four outcomes
% 견주기 ; H₀가 참 (불 없음) ; H₀가 거짓 (불!) / H₀ 기각 (울린다) ; 제1종 오류, 확률 α ; 맞았다! 확률 1 − β (검정력) / 기각 못 함 (조용) ; 맞았다! 확률 1 − α ; 제2종 오류, 확률 β // compare ; H₀ true, no fire ; H₀ false, fire! / reject H₀, it rings ; Type I error, chance α ; right! chance 1 − β, the power / fail to reject, silent ; right! chance 1 − α ; Type II error, chance β
$ 검정력 = 1 − β // power = 1 − β
= 시소 관계 // A seesaw
@ sc; α↓; β↑ :: 헛경보를 줄이려고 둔하게 만들면 진짜 불을 더 놓친다 // Dull the alarm to cut false alarms and you miss more real fires
@ tb; 바꾸기//change,검정력//power/n ↑,커진다//up/α ↑,커진다//up/진짜 차이 ↑//true gap ↑,커진다//up :: 둘 다 줄이는 길은 표본을 늘리는 것 // The way to cut both errors is a bigger sample
= 상황에 맞게 말하기 // Say it in context
- 제1종: "실제로는 …인데, …라고 결론 내린다" // Type I: “it is really …, but we conclude …”.
- 그 결과 무슨 일이 생기는지까지 써요. // Add what would happen as a result.
? 화재경보기에서 H₀: "불이 없다"일 때 제1종 오류는? // For an alarm with H₀: no fire, what is a Type I error?
> 맞는 H₀를 버린다 || rejecting a true H₀
> 불이 없는데 울린다 || it rings with no fire
? 같은 경보기의 제2종 오류는? // And a Type II error?
> 틀린 H₀를 버리지 못한다 || failing to reject a false H₀
> 불이 났는데 울리지 않는다 || a fire but no alarm
? β = 0.15 일 때 검정력은? // β = 0.15. Find the power.
> 1 − 0.15
> 0.85
? 새 약의 H₀: "효과가 없다". 부작용이 심한 약이면 α를 0.05와 0.01 중 무엇으로 하는 것이 좋을까요? // For a new drug, H₀: no effect. If the side effects are severe, is α = 0.05 or 0.01 better?
> 제1종 오류: 효과 없는 약을 쓰게 된다 || Type I: people take a useless drug
> 부작용만 겪으니 더 무섭다 → 줄인다 || they get only side effects, so make it rarer
> α = 0.01 (대신 표본을 늘려 검정력을 지킨다) || α = 0.01, with a larger sample to keep the power
! α와 β의 합은 1 :: 서로 다른 상황의 확률이라 합은 정해져 있지 않다 // α + β = 1 :: They belong to different situations
! H₀를 기각하면 제2종 오류를 할 수 있다 :: 기각했으면 제1종만 가능 // Rejecting risks a Type II error :: Only a Type I
! 검정력 = β :: 1 − β // Power = β :: 1 − β
& α = 0.05면 제1종 오류의 확률은? :: 0.05 // Chance of a Type I error at α = 0.05? :: 0.05
& 검정력 0.9면 β는? :: 0.1 // Power 0.9: β? :: 0.1
& 죄 없는 사람을 유죄라 하면? (H₀: 무죄) :: 제1종 오류 // Convicting the innocent, with H₀: innocent? :: Type I
* 제1종은 헛경보(α), 제2종은 놓침(β), 검정력은 잡아낼 확률. // Type I: false alarm, α. Type II: a miss, β. Power: the chance to catch it.
# 두 비율 비교
~ 웹사이트의 버튼을 빨강과 초록으로 만들어 어느 쪽을 더 누르는지 시험해요. 인터넷 회사들이 날마다 하는 A/B 시험이 바로 두 비율 비교예요. // Make a button red for some visitors and green for others: which gets more clicks? Such A/B tests, run daily by web companies, compare two proportions.
= 같다고 놓고 합친다 // Suppose equal, so pool
$ H₀: p₁ = p₂
$ p̂ = {x₁ + x₂|n₁ + n₂}
@ tb; ,그렇다//yes,전체//all/A,30,100/B,50,100/합//both,80,200 :: H₀가 참이면 두 집단은 하나나 마찬가지 → 합친 비율 0.4 // If H₀ is true the groups are as one → pooled share 0.4
= 검정통계량 // The test statistic
$ z = {p̂₁ − p̂₂|√(p̂(1 − p̂)(1/n₁ + 1/n₂))}
- 합친 비율 p̂ 을 구해요. // Find the pooled p̂.
- 표준오차를 구해요. // Find the standard error.
- 차이를 표준오차로 나눠요. // Divide the difference by it.
- p-값으로 판단! // Decide by the p-value!
= 구간과 검정 // Interval and test
% 견주기 ; 신뢰구간 ; 검정 / 표준오차 ; 두 비율을 따로 ; 합친 비율로 / 까닭 ; 같다고 놓지 않았다 ; H₀에서 같다고 놓았다 // compare ; interval ; test / standard error ; two separate shares ; the pooled share / why ; equality is not assumed ; H₀ says they are equal
@ be; -3.5; -1.96; -2.89:z; -1.96:−1.96; 0:0; 1.96:1.96 :: z = −2.89 는 경계 −1.96 보다 바깥. 색칠한 꼬리와 반대쪽 꼬리가 기각하는 곳 // z = −2.89 lies beyond −1.96; reject in the shaded tail and its mirror image
? 100명 중 30명, 100명 중 50명을 합친 비율은? // Pool 30 of 100 and 50 of 100.
> {30 + 50|200}
> 0.4
? 위에서 표준오차와 z는? // Find the standard error and z.
> √(0.4 × 0.6 × (1/100 + 1/100)) = √(0.0048) ≈ 0.069
> z = {0.3 − 0.5|0.0693} ≈ −2.89
? z = −2.89 이고 α = 0.05 (양쪽)일 때 결론은? // z = −2.89, two-sided α = 0.05. What do you conclude?
> ∣−2.89∣ > 1.96
> H₀ 기각: 두 비율이 다르다 || reject H₀: the proportions differ
? 빨강 버튼은 200명 중 40명, 초록 버튼은 300명 중 75명이 눌렀습니다. α = 0.05로 두 버튼이 다르다고 할 수 있을까요? // 40 of 200 clicked a red button, 75 of 300 a green one. At α = 0.05, do the buttons differ?
> p̂₁ = 0.2, p̂₂ = 0.25, 합친 비율 {115|500} = 0.23 || p̂₁ = 0.2, p̂₂ = 0.25, pooled {115|500} = 0.23
> √(0.23 × 0.77 × (1/200 + 1/300)) = 0.0384
> z = {−0.05|0.0384} = −1.30 → ∣z∣ < 1.96
> 기각하지 못함: 다르다는 증거가 부족하다 || fail to reject: not enough evidence of a difference
! 합친 비율 = 두 비율의 평균 :: 사람 수가 다르면 다르다 // Pooled = mean of the two shares :: Not if the sizes differ
! 신뢰구간에도 합친 비율을 쓴다 :: 구간에서는 따로 // Pooling in the interval too :: Keep them separate there
! 가설을 p̂₁ = p̂₂ 로 :: p₁ = p₂ // H₀: p̂₁ = p̂₂ :: p₁ = p₂
& 10/50과 30/50을 합치면? :: 0.4 // Pool 10/50 and 30/50? :: 0.4
& H₀: p₁ = p₂에서 차이의 기댓값은? :: 0 // Expected difference under H₀: p₁ = p₂? :: 0
& z = 1.5, 양쪽 5%면? :: 기각하지 못함 // z = 1.5, two-sided 5%? :: Fail to reject
* H₀가 "같다"이니 자료를 합쳐 비율을 구한 뒤 z를 만든다. // H₀ says equal, so pool the data, then build z.`;

  W.st4 = `
# 이원표
~ 빨강 파랑 사탕이 크고 작은 두 크기로 섞여 있어요. "색"과 "크기"로 한꺼번에 세려면? 가로세로로 나눈 표 하나면 깔끔하게 정리돼요. // Red and blue sweets come large and small. To count by colour and size at once, one table with rows and columns does it neatly.
= 두 기준으로 세기 // Count by two things
@ tb; ,1,2,합//total/A,20,30,50/B,40,10,50/합//total,60,40,100 :: 가운데 네 칸이 자료, 바깥은 합. 오른쪽 아래가 전체 // The four inner cells are data, the rest totals; the grand total is at the bottom right
- 가로 합, 세로 합, 전체를 먼저 적어요. // Write the row, column and grand totals first.
- 가로 합끼리 더해도, 세로 합끼리 더해도 전체가 나와야 해요. // Row totals and column totals must both add to the grand total.
= 세 가지 비율 // Three kinds of share
% 묻는 말 ; 나누는 수 ; 보기 / A이면서 1인 비율 ; 전체 ; {20|100} = 0.2 / A의 비율 ; 전체 ; {50|100} = 0.5 / A 중에서 1의 비율 ; A의 합 ; {20|50} = 0.4 // question ; divide by ; example / share in both A and 1 ; everyone ; {20|100} = 0.2 / share in A ; everyone ; {50|100} = 0.5 / share of A that is in 1 ; total of A ; {20|50} = 0.4
+ "~ 중에서"라는 말이 나오면 바로 그것의 합으로 나눠요. 이 한 단어가 분모를 정해요! // The word “of” decides: of A means divide by the total of A!
= 관계가 있을까 // Is there a link?
- A 중 1은 40%, B 중 1은 80%. 크게 다르니 관계가 있어 보여요. // 1 makes up 40% of A but 80% of B: they seem linked.
- 두 비율이 같으면 관계가 없는 것(독립)이에요. // Equal shares would mean no link, independence.
? 표에서 A 줄의 합과 1열의 합은? // Find the total of row A and of column 1.
@ tb; ,1,2/A,20,30/B,40,10
> A: 20 + 30 = 50
> 1열: 20 + 40 = 60 || column 1: 20 + 40 = 60
? 위 표에서 A 중 1의 비율은? // In that table, what share of A is in column 1?
> A의 합 50으로 나눈다 || divide by the total of A, 50
> {20|50} = 0.4
? 위 표에서 1 중 B의 비율은? // What share of column 1 is B?
> 1열의 합 60으로 나눈다 || divide by the total of column 1, 60
> {40|60} = {2|3}
? 학생 200명 중 안경 쓴 학생이 90명, 여학생이 110명, 안경 쓴 여학생이 55명입니다. 안경을 안 쓴 남학생은 몇 명이고, 안경과 성별은 관계가 있어 보이나요? // Of 200 pupils 90 wear glasses, 110 are girls and 55 are girls with glasses. How many boys have no glasses, and do glasses and sex seem linked?
> 남학생 90명, 안경 쓴 남학생 90 − 55 = 35명 || 90 boys, 90 − 55 = 35 of them with glasses
> 안경 안 쓴 남학생 90 − 35 = 55명 || boys without: 90 − 35 = 55
> 여 {55|110} = 50%, 남 {35|90} ≈ 39% → 조금 달라 보인다. 우연인지는 검정으로 || girls {55|110} = 50%, boys {35|90} ≈ 39% → a little different; a test tells whether it is luck
! 늘 전체로 나눈다 :: "~ 중"이면 그 합으로 // Always divide by the grand total :: “Of” means its own total
! A 중 1과 1 중 A는 같다 :: 0.4와 {1|3}, 분모가 다르다 // Share of A in 1 = share of 1 in A :: 0.4 and {1|3}: different totals
! 개수가 다르면 관계가 있다 :: 비율을 비교한다 // Different counts mean a link :: Compare shares
& 합이 50, 한 칸이 18이면 다른 칸은? (2열) :: 32 // Row total 50, one cell 18 of two: other? :: 32
& 전체 80명 중 A이면서 1이 20명이면? :: 0.25 // 20 of 80 are in both: share? :: 0.25
& 줄마다 비율이 모두 같으면? :: 관계없음 (독립) // Same shares in every row? :: No link, independent
* 합부터 적고, "~ 중에서"의 합으로 나눈다. // Totals first; divide by the total of the group after “of”.
# 기대도수
~ 색깔과 크기가 아무 상관없다면 표의 칸마다 몇 개쯤 있어야 할까요? "아무 일도 없는 세계"의 표를 미리 그려 두고 진짜 표와 비교해요. // If colour and size had nothing to do with each other, how many should each cell hold? Draw the table of that boring world, then compare it with the real one.
= 아무 관계 없는 세계 // The world with no link
$ E = {(행의 합) × (열의 합)|전체} // E = {(row total) × (column total)|grand total}
@ tb; ,1,2,합//total/A,30,20,50/B,30,20,50/합//total,60,40,100 :: 기대도수의 표. 합은 진짜 표와 똑같고, 줄마다 비율이 60 : 40 으로 같다 // Expected counts: same totals as the real table, and the same 60 : 40 split in each row
= 왜 이 식일까 // Why this formula
- 전체의 60%가 1열이에요. // 60% of all are in column 1.
- 관계가 없다면 A 50명 중에서도 60%가 1열 → 30명 // With no link 60% of the 50 in A are too → 30.
- 50 × {60|100} = {50 × 60|100}. 공식과 똑같죠! // 50 × {60|100} = {50 × 60|100}: the formula!
= 조건 확인 // Checking the condition
% 확인할 것 ; 조건 / 기대도수 ; 모든 칸이 5 이상 / 자료 ; 비율이 아니라 개수 / 뽑기 ; 무작위 // check ; condition / expected counts ; at least 5 in every cell / data ; counts, not percentages / sampling ; random
+ 기대도수는 소수여도 돼요. 7.5명이라는 사람은 없지만 "평균 그쯤"이라는 뜻이에요. 반올림하지 마세요! // Expected counts may be decimals. There is no 7.5 of a person, but it means about that on average. Do not round!
? 줄의 합 50, 열의 합 60, 전체 100일 때 기대도수는? // Row total 50, column total 60, grand total 100. Find the expected count.
> {50 × 60|100}
> 30
? 줄의 합 40, 열의 합 35, 전체 200이면? // Row total 40, column total 35, grand total 200?
> {40 × 35|200} = {1400|200}
> 7
? 줄의 합 12, 열의 합 30, 전체 120인 칸은 조건에 맞을까요? // Row 12, column 30, total 120. Does the cell meet the condition?
> {12 × 30|120} = 3
> 5보다 작다 → 안 맞는다 || below 5 → no
? 2줄 3열 표에서 줄의 합이 60, 40, 열의 합이 50, 30, 20입니다. 기대도수를 모두 구하세요. // A 2 by 3 table has row totals 60, 40 and column totals 50, 30, 20. Find all expected counts.
> 첫 줄: 30, 18, 12 || first row: 30, 18, 12 :: 전체 100의 60%씩 // 60% of each column
> 둘째 줄: 20, 12, 8 || second row: 20, 12, 8
> 합 확인: 60과 40 || check: 60 and 40
! 기대도수 = 전체 ÷ 칸의 수 :: 합의 비율을 따라야 한다 // Expected = total ÷ number of cells :: Follow the totals
! 7.5를 8로 반올림 :: 소수 그대로 // Rounding 7.5 to 8 :: Keep the decimal
! 관측도수가 5 이상인지 본다 :: 기대도수를 본다 // Checking observed counts for 5 :: Check expected ones
& 줄 20, 열 50, 전체 100이면? :: 10 // Row 20, column 50, total 100? :: 10
& 한 줄의 기대도수의 합은? :: 그 줄의 합 // Expected counts in a row add to? :: The row total
& 기대도수 4.8은 조건에? :: 안 맞는다 // Does 4.8 meet the condition? :: No
* 관계가 없다면 나왔을 수: 줄의 합 × 열의 합 ÷ 전체. // What no link would give: row total × column total ÷ grand total.
# 카이제곱 통계량
~ 진짜 표와 "아무 일도 없는 세계"의 표, 얼마나 다를까요? 칸마다 놀라움 점수를 매겨 모두 더하면 χ²(카이제곱)이라는 놀라움 총점! // How different are the real table and the boring one? Give each cell a surprise score and add them: the total surprise is χ², chi-square!
= 칸마다 놀라움 점수 // A score for each cell
$ χ^2 = Σ {(O − E)^2|E}
- O: 관측(실제), E: 기대 // O: observed, E: expected.
- 뺀 뒤 제곱: 더 많아도 더 적어도 놀라움은 + // Subtract and square: too many or too few, both count as +.
- E로 나누기: 10명 예상에서 5명 차이는 크지만, 1000명 예상에서 5명은 아무것도 아니에요. // Divide by E: 5 off from 10 is a lot, 5 off from 1000 is nothing.
= 표로 계산하기 // Work in a table
@ tb; 칸//cell,A1,A2,B1,B2/O,20,30,40,10/E,30,20,30,20/점수//score,3.33,5,3.33,5 :: 모두 더하면 16.67 // Added up: 16.67
= 크기의 뜻 // What the size means
% χ^2 ; 뜻 / 0 ; 기대와 딱 맞다 / 작다 ; 이 정도 차이는 우연히도 난다 / 크다 ; 우연이라기엔 너무 다르다 // χ^2 ; meaning / 0 ; exactly as expected / small ; luck alone could do it / large ; too different for luck
+ 점수가 가장 큰 칸을 찾아보세요. 바로 그 칸이 "무엇이 기대와 달랐는지"를 말해 줘요. // Look for the cell with the top score: it tells you what was different.
? 관측 26, 기대 20인 칸의 값은? // Observed 26, expected 20. Find the cell’s value.
> {(26 − 20)^2|20} = {36|20}
> 1.8
? 기대가 모두 25이고 관측이 30, 20, 20, 30일 때 통계량은? // All expected 25, observed 30, 20, 20, 30. Find the statistic.
> 칸마다 {25|25} = 1 || each cell {25|25} = 1
> 4
? 표의 수가 20, 30, 40, 10일 때 통계량은? // Find it for the table 20, 30, 40, 10.
@ tb; ,1,2/A,20,30/B,40,10
> 기대: 30, 20, 30, 20 || expected: 30, 20, 30, 20
> {100|30} + {100|20} + {100|30} + {100|20} = {50|3}
> 약 16.67 || about 16.67
? 주사위를 60번 던져 1부터 6까지 8, 12, 9, 11, 6, 14번 나왔습니다. 공정한 주사위에 대한 χ^2 은? // 60 rolls give 8, 12, 9, 11, 6, 14 for 1 to 6. Find χ^2 for a fair die.
> 기대: 모두 10 || expected: all 10
> 차이의 제곱: 4, 4, 1, 1, 16, 16 → 합 42 || squared gaps: 4, 4, 1, 1, 16, 16 → total 42
> {42|10} = 4.2
! O로 나눈다 :: E로 나눈다 // Dividing by O :: Divide by E
! 비율(%)로 계산한다 :: 꼭 개수로 // Working with percentages :: Use counts
! χ^2 이 음수가 나왔다 :: 제곱이라 음수가 될 수 없다. 다시 계산! // χ^2 came out negative :: It cannot; check again!
& O = E이면 점수는? :: 0 // Score when O = E? :: 0
& O = 15, E = 10이면? :: 2.5 // O = 15, E = 10? :: 2.5
& χ²이 크면 기대와? :: 많이 다르다 // A large χ² means? :: Far from expected
* 칸마다 (차이의 제곱 ÷ 기대)를 구해 모두 더한다. // Add (squared gap ÷ expected) over all cells.
# 자유도와 판단
~ 친구 셋이 과자 10개를 나눠요. 첫째가 4개, 둘째가 3개를 고르면 셋째는? 고를 자유가 없이 3개! 마음대로 고를 수 있는 사람의 수가 자유도예요. // Three friends share 10 biscuits. If one takes 4 and another 3, the third has no choice: 3! The number who can choose freely is the degrees of freedom.
= 마음대로 채울 수 있는 칸 // Cells you can fill freely
$ 자유도 = (행 − 1)(열 − 1) // df = (rows − 1)(columns − 1)
@ tb; ,1,2,3,합//total/A,?,?,×,50/B,×,×,×,50/합//total,30,40,30,100 :: 합이 정해져 있으면 ? 두 칸만 정해도 × 칸은 저절로 정해진다. 자유도 (2 − 1)(3 − 1) = 2 // With totals fixed, choose the two ? cells and every × follows: df = (2 − 1)(3 − 1) = 2
= 경계값과 견주기 // Compare with a critical value
@ tb; 자유도//df,1,2,3,4,5,6/5%,3.84,5.99,7.81,9.49,11.07,12.59 :: α = 0.05 의 경계값. 이 값보다 크면 H₀를 버린다 // Critical values for α = 0.05: above this, reject H₀
- χ^2 이 경계값보다 크다 → p-값이 α보다 작다 → H₀ 기각 // χ^2 above the cut → p-value below α → reject H₀.
- 늘 오른쪽 꼬리만 봐요. 놀라움은 클 때만 문제니까요. // Only the right tail: surprise matters only when large.
= 자유도가 크면 경계값도 크다 // More df, higher cut
+ 칸이 많으면 우연한 차이도 여러 개가 쌓여요. 그래서 경계값도 함께 커져요. // With more cells, more chance gaps pile up, so the cut rises too.
? 3줄 4열 표의 자유도는? // Find the degrees of freedom of a 3 by 4 table.
> (3 − 1)(4 − 1)
> 6
? 2 × 2 표에서 통계량 5.2, 경계값 3.84 (5%)일 때? // A 2 by 2 table has statistic 5.2, critical value 3.84 at 5%. What do you decide?
> 5.2 > 3.84
> H₀ 기각: 관계가 있다고 볼 만하다 || reject H₀: evidence of a link
? 2 × 3 표에서 통계량 4.7, 경계값 5.99 (5%)일 때? // A 2 by 3 table has statistic 4.7, critical value 5.99 at 5%?
> 4.7 < 5.99
> 기각하지 못함 || fail to reject
? 남학생 60명은 축구 30, 농구 20, 배구 10명, 여학생 40명은 20, 10, 10명이 골랐습니다. α = 0.05로 성별과 좋아하는 운동이 관계있는지 검정하세요. // 60 boys chose football 30, basketball 20, volleyball 10; 40 girls 20, 10, 10. Test at α = 0.05 for a link between sex and sport.
> 기대: 30, 18, 12 / 20, 12, 8 → 모두 5 이상 || expected: 30, 18, 12 / 20, 12, 8 → all at least 5
> χ^2 = 0 + {4|18} + {4|12} + 0 + {4|12} + {4|8} ≈ 1.39
> 자유도 2, 경계값 5.99 → 1.39 < 5.99 || df 2, cut 5.99 → 1.39 < 5.99
> 기각하지 못함: 관계있다는 증거가 부족하다 || fail to reject: not enough evidence of a link
! 자유도 = 행 × 열 − 1 :: (행 − 1)(열 − 1) // df = rows × columns − 1 :: (rows − 1)(columns − 1)
! 합의 줄도 행으로 센다 :: 합은 빼고 센다 // Counting the total row :: Leave totals out
! 양쪽 꼬리를 본다 :: 카이제곱은 오른쪽만 // Using two tails :: Chi-square uses the right one
& 2 × 2 표의 자유도는? :: 1 // df of a 2 by 2 table? :: 1
& 4 × 5 표의 자유도는? :: 12 // df of a 4 by 5 table? :: 12
& χ² = 10, 경계값 7.81이면? :: H₀ 기각 // χ² = 10, cut 7.81? :: Reject H₀
* 자유도 (행 − 1)(열 − 1), 경계값보다 크면 H₀를 버린다. // df = (rows − 1)(columns − 1); above the cut, reject H₀.
# 동질성과 독립성
~ 세 식당에서 100명씩 묻는 것과, 거리에서 300명에게 "어느 식당 단골이에요?"까지 묻는 것. 표는 똑같아 보여도 이야기의 시작이 달라요! // Ask 100 people at each of three restaurants, or ask 300 in the street which restaurant they use. The tables look alike, but the stories begin differently!
= 자료를 어떻게 모았나 // How was the data gathered?
$ 여러 표본, 변수 하나 → 동질성 // several samples, one variable → homogeneity
$ 표본 하나, 변수 둘 → 독립성 // one sample, two variables → independence
% 견주기 ; 동질성 ; 독립성 / 표본 ; 집단마다 따로 뽑는다 ; 한 번에 뽑는다 / 미리 정해진 것 ; 집단마다의 사람 수 ; 전체 사람 수만 / H₀ ; 모든 집단의 분포가 같다 ; 두 변수는 관계가 없다 / 계산 ; 똑같다 ; 똑같다 // compare ; homogeneity ; independence / samples ; one from each group ; just one / fixed beforehand ; the size of each group ; only the grand total / H₀ ; the distribution is the same in all groups ; the two variables are independent / arithmetic ; the same ; the same
= 알아보는 요령 // How to tell
- "A에서 100명, B에서 100명" → 줄의 합을 미리 정했다 → 동질성 // “100 from A, 100 from B” → row totals fixed → homogeneity.
- "500명을 뽑아 두 가지를 물었다" → 독립성 // “500 people were asked two things” → independence.
= 또 하나의 친구: 적합도 // A third friend: goodness of fit
+ 변수 하나가 정해진 비율과 맞는지 보는 것은 적합도 검정이에요. "주사위가 공정할까?"처럼요. 이때 자유도는 (종류의 수) − 1 이에요. // Testing one variable against stated shares is goodness of fit, as in “is the die fair?”. There df = (number of categories) − 1.
? 세 학교에서 100명씩 뽑아 등교 방법을 비교하면? // Take 100 pupils from each of three schools and compare how they travel. Which test?
> 학교마다 따로 뽑은 표본 셋 || three separate samples
> 동질성 검정 || homogeneity
? 시민 500명을 뽑아 나이대와 좋아하는 음악을 물으면? // Ask 500 citizens their age group and favourite music. Which test?
> 표본 하나, 변수 둘 || one sample, two variables
> 독립성 검정 || independence
? 독립성 검정의 H₀는? // What is H₀ in a test of independence?
> 귀무가설은 늘 "아무 일도 없다" 쪽 || a null hypothesis always says nothing is going on
> 두 변수는 서로 관계가 없다(독립이다) || the two variables are independent
? 주사위를 60번 던진 χ^2 이 4.2였습니다. 어떤 검정이고, α = 0.05에서 결론은? (자유도 5의 경계값 11.07) // 60 rolls of a die gave χ^2 = 4.2. Which test is it and what do you conclude at α = 0.05? The cut for df 5 is 11.07.
> 변수 하나와 정해진 비율 → 적합도 검정 || one variable and stated shares → goodness of fit
> 자유도 6 − 1 = 5,  4.2 < 11.07 || df 6 − 1 = 5,  4.2 < 11.07
> 기각하지 못함: 공정하지 않다는 증거가 부족하다 || fail to reject: no good evidence that it is unfair
! 표 모양을 보고 정한다 :: 자료를 모은 방법을 본다 // Deciding by the look of the table :: See how the data were gathered
! H₀: 두 변수는 관계가 있다 :: H₀는 늘 "관계가 없다" // H₀: the variables are linked :: H₀ always says no link
! 관계가 있다 = 한쪽이 원인 :: 원인은 무작위 배정이 있어야 // A link means a cause :: That needs random assignment
& 약과 위약에 50명씩 배정해 나았는지 보면? :: 동질성 // 50 each on drug and placebo, cured or not? :: Homogeneity
& 적합도 검정에서 종류가 4개면 자유도는? :: 3 // Goodness of fit with 4 categories: df? :: 3
& 두 검정의 계산은 다른가? :: 같다 // Is the arithmetic different? :: No, the same
* 따로따로 뽑았으면 동질성, 한 번에 뽑아 둘을 물었으면 독립성. // Separate samples: homogeneity. One sample, two questions: independence.`;

  W.st5 = `
# 표본평균의 표준오차
~ 한 사람의 키는 들쭉날쭉하지만 100명의 평균 키는 어느 반에서 재도 비슷해요. 여럿이 모이면 튀는 것이 서로 지워지거든요. // One person’s height varies a lot, but the mean of 100 is much the same anywhere. In a crowd the extremes cancel out.
= 하나의 흩어짐, 평균의 흩어짐 // Spread of one, spread of a mean
$ 표준오차 = {s|√(n)} // standard error = {s|√(n)}
% 견주기 ; s ; {s|√(n)} / 무엇의 흩어짐? ; 자료 하나하나 ; 표본평균 x̄ / n이 커지면 ; σ 근처에 머문다 ; 0으로 줄어든다 / 이름 ; 표본표준편차 ; 표준오차 // compare ; s ; {s|√(n)} / spread of what? ; single values ; the sample mean x̄ / as n grows ; stays near σ ; shrinks to 0 / name ; sample standard deviation ; standard error
@ tb; n,1,4,25,100/표준오차//SE,10,5,2,1 :: s = 10 일 때. n이 100이면 {1|10} // With s = 10: at n = 100 it is {1|10}
= 왜 s를 쓸까 // Why s?
- 원래 식은 {σ|√(n)} 이지만 σ는 모집단을 다 알아야 알 수 있어요. // The true formula is {σ|√(n)}, but σ needs the whole population.
- 그래서 표본에서 구한 s를 대신 넣어요. 대신 넣었으니 "표준편차"가 아니라 "표준오차"! // So put in s from the sample. Being an estimate, it is called a standard error!
= 거꾸로 n 구하기 // Finding n
$ n = ({s|표준오차})^2 // n = ({s|SE})^2
? s = 15, n = 25 일 때 표준오차는? // s = 15, n = 25. Find the standard error.
> {15|√(25)} = {15|5}
> 3
? 표준오차를 1.5로 줄이려면 n은? // To cut it to 1.5, what n is needed?
> √(n) = {15|1.5} = 10
> n = 100 :: 절반으로 줄이려면 4배 // Half the error, 4 times n
? s = 8, 표준오차 2일 때 n은? // s = 8 and the standard error is 2. Find n.
> √(n) = {8|2} = 4
> 16
? 사과 36개의 무게가 평균 250 g, s = 18 g입니다. 다시 36개를 뽑으면 평균은 보통 얼마쯤 달라지고, 평균이 256 g이면 놀랄 일일까요? // 36 apples have mean 250 g and s = 18 g. How much would the mean of another 36 usually vary, and would 256 g be surprising?
> 표준오차 {18|6} = 3 g || standard error {18|6} = 3 g
> 256은 표준오차 2개만큼 위 || 256 is 2 standard errors above
> 꽤 드문 편 (약 20번에 한 번쯤 이만큼 벗어난다) || fairly unusual, off by this much about 1 time in 20
! {s|n} :: √(n)으로 나눈다 // {s|n} :: Divide by √(n)
! n이 커지면 s도 0이 된다 :: 줄어드는 것은 표준오차 // As n grows s goes to 0 :: Only the standard error does
! 표준오차 = 계산 실수의 크기 :: 표본마다 평균이 흔들리는 정도 // Standard error is how badly you calculated :: It is how much means wobble
& s = 12, n = 36이면? :: 2 // s = 12, n = 36? :: 2
& n이 9배면 표준오차는? :: {1|3} // n × 9: standard error? :: {1|3}
& s = 20, n = 100이면? :: 2 // s = 20, n = 100? :: 2
* 평균의 흔들림은 {s|√(n)}, 많이 모을수록 잔잔하다. // A mean wobbles by {s|√(n)}: the more data, the calmer.
# t-분포
~ 맥주 회사 기네스의 연구원 고셋은 보리 몇 알만으로 판단해야 했어요. 자료가 적으면 더 조심해야 한다는 생각에서 "꼬리가 두꺼운 종"이 태어났어요. // Gosset, at the Guinness brewery, had to judge from just a few samples of barley. Fewer data call for more caution, and so the bell with fatter tails was born.
= 종 모양이지만 꼬리가 두껍다 // A bell with fatter tails
@ tb; 자유도//df,5,10,30,∞ (z)/95% t*,2.571,2.228,2.042,1.96 :: 자료가 적을수록 더 큰 수를 곱해 조심한다. 끝없이 많으면 정규분포와 같다 // Fewer data, larger multiplier; with endless data it is the normal curve
% 견주기 ; 정규분포 z ; t-분포 / 언제 ; σ를 안다 ; σ를 몰라 s를 쓴다 / 꼬리 ; 얇다 ; 두껍다 / 모양 ; 하나뿐 ; 자유도마다 다르다 // compare ; normal z ; t / when ; σ is known ; σ unknown, s used / tails ; thin ; fat / shape ; just one ; one for each df
= 자유도 n − 1 // Degrees of freedom n − 1
+ 편차(자료 − 평균)를 모두 더하면 언제나 0이에요. 그래서 n − 1 개를 알면 마지막 하나는 저절로 정해져요. 자유로운 정보는 n − 1 개! // Deviations from the mean always add to 0. Know n − 1 of them and the last is forced: only n − 1 are free!
@ ex; 자료 4, 7, 10//data 4, 7, 10; 평균 7//mean 7; 편차 −3, 0, ?//deviations −3, 0, ?; ? = +3 :: 둘을 알면 셋째는 정해진다 → 자유도 2 // Two fix the third → df 2
= 표 읽는 법 // Reading the table
- 줄에서 자유도 n − 1 을 찾아요. // Find the row for df n − 1.
- 신뢰도나 α에 맞는 칸을 골라요. // Take the column for your level or α.
- 자유도가 표에 없으면 바로 아래(더 작은) 수를 써요. 안전하니까요! // If your df is missing use the next smaller one: the safe side!
? n = 18 일 때 자유도는? // Find the degrees of freedom for n = 18.
> 18 − 1
> 17
? 95%일 때 t*는 1.96보다 클까요, 작을까요? // At 95%, is t* larger or smaller than 1.96?
> 꼬리가 두꺼워 더 멀리 가야 95%를 담는다 || fatter tails: go further to hold 95%
> 크다 || larger
? n = 10과 n = 50 중 t*가 큰 쪽은? // Which has the larger t*, n = 10 or n = 50?
> 자유도 9와 49 || df 9 and 49
> 자유도가 작은 n = 10 || n = 10, with fewer df
? s = 6, n = 11 인 표본으로 95% 구간을 만들 때, t* = 2.228 대신 실수로 1.96을 쓰면 오차한계가 얼마나 작아질까요? // s = 6, n = 11. If you use 1.96 instead of t* = 2.228 for a 95% interval, how much too small is the margin?
> 표준오차 {6|√(11)} ≈ 1.809 || standard error {6|√(11)} ≈ 1.809
> 2.228 × 1.809 = 4.03,  1.96 × 1.809 = 3.55
> 약 0.48 작다. 실제로는 95%보다 덜 잡는다 || about 0.48; it would catch less than 95%
! 자유도 = n :: n − 1 // df = n :: n − 1
! n이 30보다 크면 t를 쓰면 안 된다 :: 언제든 t가 맞다. 값이 z에 가까울 뿐 // Above n = 30 t is wrong :: t is always right, just close to z
! 비율에도 t를 쓴다 :: 비율은 z, 평균은 t // Using t for proportions :: Proportions z, means t
& n = 6의 자유도는? :: 5 // df for n = 6? :: 5
& 자유도가 커지면 t*는? :: 1.96에 가까워진다 // As df grows, t*? :: Nears 1.96
& σ를 알면 t? z? :: z // σ known: t or z? :: z
* σ 대신 s를 쓴 만큼 조심해서, 꼬리가 두꺼운 t를 쓴다. // Using s for σ calls for caution: the fat-tailed t.
# 모평균의 신뢰구간
~ "우리 반 평균 통학 시간은 20분!"보다 "17분과 23분 사이라고 95% 자신해요"가 훨씬 믿음직하죠. 평균에도 그물을 던져요. // “We are 95% confident it is between 17 and 23 minutes” beats a bare “20 minutes”. Cast a net for the mean too.
= 비율 때와 똑같은 틀 // The same pattern as before
$ x̄ ± t* × {s|√(n)}
@ nl; 40; 60; 5; s45.4,54.6; c50; t50:x̄ :: x̄ = 50, 오차한계 4.6 // x̄ = 50 with a margin of 4.6
% 견주기 ; 비율 ; 평균 / 가운데 ; p̂ ; x̄ / 곱하는 수 ; z* ; t* (자유도 n − 1) / 표준오차 ; √({p̂(1 − p̂)|n}) ; {s|√(n)} // compare ; proportion ; mean / centre ; p̂ ; x̄ / multiplier ; z* ; t*, df n − 1 / standard error ; √({p̂(1 − p̂)|n}) ; {s|√(n)}
= 조건 // Conditions
- 무작위로 뽑았거나 무작위로 배정했다. // Random sample or random assignment.
- 표본이 모집단의 10% 이하 // At most 10% of the population.
- n ≥ 30 이거나, 자료의 그림이 심하게 치우치지 않고 튀는 값이 없다. // n ≥ 30, or a plot with no strong skew or outliers.
@ bx; 38,46,50,53,61 :: n이 작을 때는 상자그림을 꼭 그려 본다. 이 정도면 고르다 // For small n draw a box plot first; this one is fine
= 말로 풀기 // In words
+ "95% 신뢰도로, (모집단)의 평균 (무엇)은 ○와 ○ 사이이다." 개인이 아니라 평균에 대한 말이에요! // “We are 95% confident that the mean … of all … is between … and ….” It is about the mean, not about individuals!
? x̄ = 50, s = 6, n = 9, t* = 2.306 일 때 95% 구간은? // x̄ = 50, s = 6, n = 9, t* = 2.306. Find the 95% interval.
> 표준오차 {6|3} = 2 || standard error {6|3} = 2
> 2.306 × 2 = 4.612
> 45.388부터 54.612까지 || 45.388 to 54.612
? 구간이 12.4부터 15.6까지일 때 x̄와 오차한계는? // An interval runs from 12.4 to 15.6. Find x̄ and the margin of error.
> x̄ = {12.4 + 15.6|2} = 14
> 오차한계 = 1.6 || margin = 1.6
? 광고가 "평균 60분"인데 95% 구간이 52부터 58까지이면? // An advert says “60 minutes on average” but the 95% interval is 52 to 58. What do you think?
> 60은 구간 밖 || 60 is outside
> 광고를 믿기 어렵다 || the advert is doubtful
? 배터리 16개의 수명이 평균 40시간, s = 5입니다. 95% 구간(t* = 2.131)을 구하고, "배터리의 95%가 이 안에 있다"는 말이 맞는지 답하세요. // 16 batteries last 40 hours on average with s = 5. Find the 95% interval, t* = 2.131, and say whether “95% of batteries are in it” is right.
> {5|4} = 1.25,  2.131 × 1.25 = 2.66
> 37.34시간부터 42.66시간까지 || 37.34 to 42.66 hours
> 틀리다. 배터리 하나하나가 아니라 평균 수명에 대한 구간 || wrong: it is about the mean life, not single batteries
! 자료의 95%가 구간 안에 있다 :: 평균에 대한 구간 // 95% of the data are in it :: It is about the mean
! z* = 1.96 을 쓴다 :: σ를 모르면 t* // Using z* = 1.96 :: With σ unknown use t*
! 튀는 값을 보지 않는다 :: n이 작으면 꼭 그림부터 // Ignoring outliers :: For small n, plot first
& x̄ = 20, 오차한계 3이면 구간은? :: 17부터 23까지 // x̄ = 20, margin 3: interval? :: 17 to 23
& 신뢰도를 올리면 구간은? :: 넓어진다 // Raising the level makes it? :: Wider
& n = 25의 자유도는? :: 24 // df for n = 25? :: 24
* x̄ ± t* × {s|√(n)}, 평균을 잡는 그물. // x̄ ± t* × {s|√(n)}: a net for the mean.
# 모평균의 검정
~ 500 mL라고 적힌 음료수, 정말 500 mL일까요? 한 병이 494 mL라고 화낼 일은 아니지만, 16병의 평균이 494라면? 탐정이 나설 때예요! // A bottle says 500 mL. One bottle at 494 is no scandal, but a mean of 494 over 16 bottles? Call the detective!
= 비율의 z와 같은 생각 // The same idea as z
$ H₀: μ = μ₀,   t = {x̄ − μ₀|s/√(n)}
@ be; -3.5; -1.753; -3:−3; -1.753:−1.75; 0:0 :: t = −3 은 경계 −1.753 (자유도 15, 5%, 왼쪽)보다 훨씬 바깥 // t = −3 is far beyond the cut −1.753, for df 15 at 5% on the left
- 위: 평균이 μ₀에서 벗어난 만큼 // Top: how far the mean is from μ₀.
- 아래: 평균이 보통 흔들리는 만큼 // Bottom: how much means usually wobble.
= 네 걸음 // Four steps
- 가설: H₀: μ = 500, Hₐ: μ < 500 (μ는 모든 병의 평균 양) // Hypotheses: H₀: μ = 500, Hₐ: μ < 500, with μ the mean of all bottles.
- 조건: 무작위, 10%, n ≥ 30 또는 고른 모양 // Conditions: random, 10%, n ≥ 30 or a reasonable shape.
- 계산: t와 자유도, p-값 // Calculate t, df and the p-value.
- 결론: α와 비교해 상황에 맞게 말하기 // Conclude in context, comparing with α.
= 구간과의 관계 // Link with intervals
+ 양쪽 5% 검정에서 H₀: μ = μ₀ 를 버리는 것은 95% 신뢰구간 밖에 μ₀가 있는 것과 똑같아요! // Rejecting H₀: μ = μ₀ in a two-sided 5% test is exactly the same as μ₀ lying outside the 95% interval!
? x̄ = 103, μ₀ = 100, s = 10, n = 25 일 때 t는? // x̄ = 103, μ₀ = 100, s = 10, n = 25. Find t.
> 표준오차 {10|5} = 2 || standard error {10|5} = 2
> {3|2} = 1.5
? t = 1.5 이고 경계값이 1.711 (5%, 오른쪽)일 때? // t = 1.5 and the critical value is 1.711 at 5% on the right. What do you decide?
> 1.5 < 1.711
> 기각하지 못함 || fail to reject
? 평균 500 mL라는 음료 16병의 평균이 494, s = 8 입니다. t는? // 16 bottles labelled 500 mL average 494 with s = 8. Find t.
> 표준오차 {8|4} = 2 || standard error {8|4} = 2
> {494 − 500|2} = −3
? 위 음료 회사를 α = 0.05로 검정하고 결론을 쓰세요. (자유도 15, 왼쪽 5%의 경계값 −1.753) // Test the drinks company at α = 0.05 and write the conclusion. For df 15 the left 5% cut is −1.753.
> H₀: μ = 500,  Hₐ: μ < 500
> t = −3 < −1.753 → H₀ 기각 || t = −3 < −1.753 → reject H₀
> 병에 든 평균 양이 500 mL보다 적다는 설득력 있는 증거가 있다 || there is convincing evidence that the mean amount is below 500 mL
! s로 나눈다 :: {s|√(n)} 으로 나눈다 // Dividing by s :: Divide by {s|√(n)}
! H₀: x̄ = 500 :: μ로 쓴다 // H₀: x̄ = 500 :: Use μ
! 기각하지 못했으니 μ = 100 이 맞다 :: 다르다는 증거가 부족할 뿐 // Not rejected, so μ = 100 is true :: There is just not enough evidence
& x̄ = 52, μ₀ = 50, 표준오차 0.5면 t는? :: 4 // x̄ = 52, μ₀ = 50, SE 0.5: t? :: 4
& n = 12의 자유도는? :: 11 // df for n = 12? :: 11
& 95% 구간 (3, 8)이면 H₀: μ = 2는? (양쪽 5%) :: 기각 // 95% interval (3, 8): H₀: μ = 2 at 5%? :: Reject
* t = (벗어난 만큼) ÷ (평균의 흔들림), 자유도 n − 1. // t = how far off ÷ how much a mean wobbles, with df n − 1.
# 짝지은 자료
~ 새 운동화가 정말 빠를까? 빠른 친구가 새 신발, 느린 친구가 헌 신발을 신으면 불공평해요. 같은 친구가 둘 다 신고 뛰면 되죠! 그것이 짝지은 자료예요. // Are the new shoes faster? It is unfair if quick friends wear the new ones. Let each friend run in both! That is paired data.
= 먼저 빼고, 차이만 본다 // Subtract first, then look only at differences
$ d = (뒤) − (전),   H₀: 차이의 평균 μ_d = 0 // d = after − before,   H₀: mean difference μ_d = 0
@ tb; 사람//person,1,2,3/전//before,10,12,9/후//after,13,13,11/차이 d//diff. d,3,1,2 :: 세 줄을 차이 한 줄로. 이제 표본은 하나! // Three rows become one row of differences: now a single sample!
- 짝마다 차이를 구해요. // Find each pair’s difference.
- 차이들의 평균과 표준편차를 구해요. // Find the mean and sd of the differences.
- 한 표본의 t를 써요: t = {d의 평균|s_d ÷ √(n)} , n은 짝의 수 // Use a one-sample t = {mean of d|s_d ÷ √(n)}, with n the number of pairs.
= 왜 더 예민할까 // Why it is sharper
+ 사람마다 원래 다른 점(빠른 사람, 느린 사람)이 빼기로 지워져요. 잡음이 사라지니 작은 효과도 잘 들려요! // Differences between people, quick or slow, vanish in the subtraction. With the noise gone, even a small effect is heard!
= 짝인지 알아보기 // Is it paired?
% 상황 ; 종류 / 같은 사람의 전과 후 ; 짝 / 쌍둥이, 부부 ; 짝 / 같은 사람의 왼손과 오른손 ; 짝 / 다른 두 반의 학생들 ; 두 표본 // situation ; type / one person before and after ; paired / twins, couples ; paired / left and right hand of one person ; paired / pupils of two different classes ; two samples
? 전 10, 12, 9, 후 13, 13, 11일 때 차이(후 − 전)는? // Before 10, 12, 9; after 13, 13, 11. Find after − before.
> 13 − 10, 13 − 12, 11 − 9
> 3, 1, 2
? 위 차이의 평균은? // Find the mean of those differences.
> {3 + 1 + 2|3}
> 2
? 차이의 평균 2, s = 1, n = 9 일 때 t는? // The differences have mean 2, s = 1, n = 9. Find t.
> 표준오차 {1|3} || standard error {1|3}
> 2 ÷ {1|3} = 6
? 학생 4명의 시험 점수가 수업 전 60, 70, 75, 85, 수업 후 66, 74, 83, 91입니다. t를 구하고, 경계값 2.353 (자유도 3, 5%, 오른쪽)으로 판단하세요. // Four pupils score 60, 70, 75, 85 before lessons and 66, 74, 83, 91 after. Find t and decide with the cut 2.353, for df 3 at 5% on the right.
> 차이 6, 4, 8, 6 → 평균 6 || differences 6, 4, 8, 6 → mean 6
> s = √({0 + 4 + 4 + 0|3}) = 1.63,  표준오차 {1.63|2} = 0.816 || s = √({0 + 4 + 4 + 0|3}) = 1.63,  standard error {1.63|2} = 0.816
> t = {6|0.816} = 7.35 > 2.353
> 기각: 점수가 올랐다는 증거가 있다 || reject: evidence that scores rose
! 짝지은 자료를 두 표본으로 계산한다 :: 차이를 먼저 구한다 // Treating pairs as two samples :: Find differences first
! n = 전체 자료의 수 :: 짝의 수 // n is the number of values :: It is the number of pairs
! 빼는 순서를 섞는다 :: 모두 후 − 전 // Mixing the order :: Always after − before
& 짝이 20쌍이면 자유도는? :: 19 // 20 pairs: df? :: 19
& 차이가 모두 0이면 효과는? :: 없다 // All differences 0: effect? :: None
& 아침과 저녁에 잰 같은 사람의 키는? :: 짝지은 자료 // Same people’s height, morning and night? :: Paired
* 짝마다 빼서 차이 한 줄로 만든 뒤 한 표본처럼. // Subtract within pairs, then treat the differences as one sample.
# 두 표본 비교
~ 강아지파 36명과 고양이파 64명, 누가 하루에 더 오래 걸을까? 서로 다른 두 무리라 짝을 지을 수 없어요. 그럴 땐 평균끼리 비교해요. // 36 dog people and 64 cat people: who walks more each day? They are different people and cannot be paired, so compare the means.
= 두 평균의 차이 // The difference of two means
$ t = {x̄₁ − x̄₂|√(s₁^2/n₁ + s₂^2/n₂)}
@ rt; SE₁; SE₂; SE :: SE₁ = {s₁|√(n₁)}, SE₂ = {s₂|√(n₂)}. 두 흔들림이 피타고라스처럼 합쳐진다 // SE₁ = {s₁|√(n₁)}, SE₂ = {s₂|√(n₂)}: the two wobbles combine as in Pythagoras
- 표준오차: 각각 (s^2 ÷ n)을 구해 더한 뒤 √ // Standard error: find s^2 ÷ n for each, add, then √.
- 구간은 (x̄₁ − x̄₂) ± t* × SE, 0이 들어 있는지 봐요. // The interval is (x̄₁ − x̄₂) ± t* × SE: look for 0.
= 어느 검정을 쓸까 // Which test?
% 자료 ; 방법 / 평균 하나 ; 한 표본 t / 짝이 있다 ; 차이를 구해 한 표본 t / 따로 뽑은 두 집단 ; 두 표본 t / 비율 하나, 둘 ; z // data ; method / one mean ; one-sample t / pairs ; one-sample t on differences / two separate groups ; two-sample t / one or two proportions ; z
= 자유도는? // Degrees of freedom?
+ 정확한 자유도의 식은 아주 복잡해서 계산기가 구해 줘요. 손으로 할 때는 n₁ − 1 과 n₂ − 1 가운데 작은 쪽을 쓰면 안전해요. // The exact formula is messy, so calculators do it. By hand use the smaller of n₁ − 1 and n₂ − 1, which is safe.
? s₁ = 6, n₁ = 36, s₂ = 8, n₂ = 64 일 때 표준오차는? // s₁ = 6, n₁ = 36, s₂ = 8, n₂ = 64. Find the standard error.
> √({36|36} + {64|64}) = √(1 + 1)
> √(2) ≈ 1.41
? 두 평균이 75와 70, 표준오차가 2일 때 t는? // The means are 75 and 70 and the standard error is 2. Find t.
> {75 − 70|2}
> 2.5
? 쌍둥이 20쌍에게 서로 다른 신발을 신긴 실험은 어느 쪽? // 20 pairs of twins wear different shoes. Paired or two samples?
> 쌍둥이끼리 짝이 있다 || each twin has a partner
> 짝지은 자료 || paired
? 방법 A로 배운 25명의 평균은 82, s = 10, 방법 B로 배운 25명은 76, s = 10입니다. 양쪽 5%의 경계값을 2.064(자유도 24)로 할 때 두 방법은 다를까요? // 25 pupils taught by method A average 82, s = 10; 25 by method B average 76, s = 10. With the two-sided 5% cut 2.064, for df 24, do the methods differ?
> SE = √({100|25} + {100|25}) = √(8) ≈ 2.83
> t = {82 − 76|2.83} ≈ 2.12 > 2.064
> H₀ 기각: 평균이 다르다는 증거가 있다 || reject H₀: evidence that the means differ
! SE = {s₁|√(n₁)} + {s₂|√(n₂)} :: 제곱해서 더한 뒤 √ // Adding standard errors :: Square, add, then √
! s를 제곱하지 않고 n으로 나눈다 :: s^2 ÷ n // Forgetting to square s :: s^2 ÷ n
! 두 집단의 크기가 같으면 짝이다 :: 하나하나 짝이 있어야 짝 // Equal sizes mean paired :: Only if individuals are matched
& SE₁ = 3, SE₂ = 4면 차이의 SE는? :: 5 // SEs 3 and 4: SE of the difference? :: 5
& n₁ = 10, n₂ = 15의 안전한 자유도는? :: 9 // Safe df for n₁ = 10, n₂ = 15? :: 9
& H₀: μ₁ = μ₂에서 차이는? :: 0 // Difference under H₀: μ₁ = μ₂? :: 0
* 따로 뽑은 두 집단은 평균의 차이 ÷ √(분산의 합). // For separate groups: difference of means ÷ √(sum of variances).`;

  W.st6 = `
# 산점도 읽기
~ 밤하늘의 별을 이어 별자리를 찾듯, 점들이 흩어진 그림에서 모양을 찾아요. 네 가지만 말하면 누구나 별자리 박사! // As you find constellations among stars, find the shape in a cloud of dots. Four things to say and you are an expert!
= 네 가지를 말하기 // Say four things
@ sp; 1,2/2,3/3,3.5/4,5/5,5.5/6,7/7,7.5 :: 양의 방향, 직선 모양, 강하고, 튀는 점 없음 // Positive, straight, strong, no unusual points
% 무엇 ; 어떻게 말할까 / 방향 ; 양 (오른쪽 위로) 또는 음 (오른쪽 아래로) / 모양 ; 직선 또는 곡선 / 세기 ; 점들이 모인 정도: 강하다, 보통, 약하다 / 튀는 점 ; 무리에서 벗어난 점이 있나 // what ; how to say it / direction ; positive, up to the right, or negative / form ; straight or curved / strength ; how tightly they gather: strong, moderate, weak / unusual ; any point off the pattern
= 양과 음 // Positive and negative
@ sp; 1,7.5/2,7/3,5.5/4,5/5,3.5/6,3/7,1.5 :: 음의 방향: 한쪽이 커지면 다른 쪽은 작아진다 // Negative: as one grows the other shrinks
- 양: 공부 시간과 점수, 키와 발 크기 // Positive: study time and score, height and foot size.
- 음: 게임 시간과 잠자는 시간, 차의 나이와 값 // Negative: gaming and sleep, a car’s age and price.
= 상황을 꼭 붙이기 // Always add the context
+ "양의 강한 직선 관계"만 쓰지 말고 "공부 시간과 점수 사이에 양의 강한 직선 관계가 있다"고 써요. AP 채점에서 상황이 빠지면 점수가 깎여요! // Not just “strong, positive, linear”, but “there is a strong, positive, linear relationship between study time and score”. AP graders take marks off without context!
? 그림을 설명하세요. // Describe the picture.
@ sp; 1,2/2,3/3,3.5/4,5/5,5.5/6,7/7,7.5
> 양의 방향, 직선 모양, 강하다 || positive, straight and strong
> 튀는 점은 없다 || no unusual points
? 이 그림에서 튀는 점은? // Which point is unusual here?
@ sp; 1,1.5/2,2.5/3,3/4,4.5/5,5/6,1/7,7
> 다른 점은 오른쪽 위로 간다 || the others rise to the right
> x = 6 인 점 || the point at x = 6
? 이 그림은 직선 모양일까요? // Is this a straight-line pattern?
@ sp; 1,6.5/2,4/3,2.5/4,2/5,2.5/6,4/7,6.5
> 내려갔다 올라온다 || it falls, then rises
> 곡선 모양 || curved
? 자동차 8대의 나이(년)와 값(백만 원)이 (1, 20), (2, 17), (3, 15), (4, 12), (5, 11), (6, 8), (7, 6), (8, 25)입니다. 관계를 설명하고, 마지막 차는 왜 튈지 짐작해 보세요. // Eight cars have (age in years, price in million won): (1, 20), (2, 17), (3, 15), (4, 12), (5, 11), (6, 8), (7, 6), (8, 25). Describe the relationship and guess why the last stands out.
@ sp; 1,20/2,17/3,15/4,12/5,11/6,8/7,6/8,25
> 처음 7대: 나이와 값 사이에 강한 음의 직선 관계 || first seven: a strong, negative, linear relationship between age and price
> (8, 25)는 무리에서 멀리 벗어난 점 || (8, 25) is far off the pattern
> 오래될수록 귀한 수집용 차일 수도 있다 || perhaps a collector’s car that gains value
! "올라간다"고만 쓴다 :: 네 가지와 상황을 모두 쓴다 // Writing only “it goes up” :: Give all four, with context
! 가파르면 강하다 :: 세기는 모인 정도, 기울기와 다르다 // Steep means strong :: Strength is tightness, not slope
! 튀는 점은 지운다 :: 먼저 까닭을 찾는다 // Delete unusual points :: First find out why
& 키와 몸무게의 방향은? :: 양 // Direction for height and weight? :: Positive
& 점들이 한 직선 위에 딱 있으면 세기는? :: 완벽하게 강하다 // All dots exactly on a line: strength? :: Perfect
& 결과로 보는 변수는 어느 축? :: y축 // Which axis for the response? :: The y-axis
* 방향, 모양, 세기, 튀는 점 + 상황. // Direction, form, strength, unusual points, plus context.
# 상관계수 r
~ 두 친구가 춤을 얼마나 맞춰 추는지 점수로 매긴다면? 완벽하게 같이 움직이면 1, 완벽하게 반대로 움직이면 −1, 제멋대로면 0. 그 점수가 r이에요. // Score how well two dancers move together: 1 if perfectly alike, −1 if perfectly opposite, 0 if at random. That score is r.
= −1에서 1까지 // From −1 to 1
$ −1 ≤ r ≤ 1
@ nl; -1; 1; 0.5; c-0.9; c0.6; t-0.9:강한 음//strong −; t0.6:보통 양//moderate + :: 부호는 방향, 0에서 먼 정도는 세기 // The sign is direction, the distance from 0 strength
% r ; 점들의 모습 / 1 ; 오른쪽 위로 가는 직선 위에 딱 / 0.8쯤 ; 직선 둘레에 꽤 모인다 / 0쯤 ; 직선 관계가 없다 / −1 ; 오른쪽 아래로 가는 직선 위에 딱 // r ; the dots / 1 ; exactly on a rising line / about 0.8 ; quite close to a line / about 0 ; no straight-line relation / −1 ; exactly on a falling line
= r의 성질 // Properties of r
- 단위가 없어요. cm를 m로 바꿔도 그대로! // It has no unit: cm or m, no change!
- x와 y를 바꾸어도 그대로 // Swap x and y: no change.
- 직선 관계만 재요. ∪ 모양은 못 알아봐요. // It measures only straight-line relations; a ∪ escapes it.
- 튀는 점 하나에 크게 흔들려요. // One unusual point can change it a lot.
= r = 0 의 함정 // The trap of r = 0
@ sp; 1,6.5/2,4/3,2.5/4,2/5,2.5/6,4/7,6.5 :: r = 0 이지만 관계는 아주 뚜렷하다. 꼭 그림을 먼저! // r = 0, yet the relation is perfectly clear. Always look at the picture first!
? r = −0.9 와 r = 0.6 중 더 강한 관계는? // Which is stronger, r = −0.9 or r = 0.6?
> 0에서 떨어진 거리: 0.9 > 0.6 || distance from 0: 0.9 > 0.6
> −0.9
? 키를 cm에서 m로 바꾸면 r은? // Heights change from cm to m. What happens to r?
> r은 단위가 없다 || r has no unit
> 그대로 || no change
? 점들이 완벽한 ∪ 모양일 때 r = 0 이 나왔습니다. 관계가 없을까요? // The dots make a perfect ∪ and r = 0. Is there no relationship?
> r은 직선 관계만 잰다 || r measures only straight lines
> 있다. 곡선 관계 || there is, a curved one
? 자료 (1, 2), (2, 4), (3, 3) 의 r을 구하세요. 표준화한 값의 곱을 더해 n − 1 로 나눕니다. // Find r for (1, 2), (2, 4), (3, 3): add the products of standardized values and divide by n − 1.
> x̄ = 2, s_x = 1,  ȳ = 3, s_y = 1
> 표준화: (−1, −1), (0, 1), (1, 0) || standardized: (−1, −1), (0, 1), (1, 0)
> 곱의 합 1 + 0 + 0 = 1 → r = {1|2} = 0.5 || products add to 1 + 0 + 0 = 1 → r = {1|2} = 0.5
! r = 0.8 이면 80%가 맞는다 :: 퍼센트가 아니다 // r = 0.8 means 80% are right :: It is not a percentage
! r은 기울기 :: 모인 정도이지 가파른 정도가 아니다 // r is the slope :: It is tightness, not steepness
! r이 1에 가까우면 원인이다 :: 상관은 원인이 아니다 // r near 1 proves a cause :: Correlation is not causation
& r = 1.2는? :: 잘못 계산했다 // r = 1.2? :: A mistake
& 모든 점이 y = −3x + 1 위에 있으면 r은? :: −1 // All dots on y = −3x + 1: r? :: −1
& x와 y를 바꾸면 r은? :: 그대로 // Swap x and y: r? :: Same
* 부호는 방향, 크기는 직선에 모인 정도, 단위는 없다. // Sign: direction. Size: closeness to a line. No unit.
# 최소제곱 회귀직선
~ 점들 사이에 고무줄로 팽팽하게 자를 매달아요. 모든 점이 조금씩 당기다가 가장 편안한 자리에 멈추죠. 그 자리가 회귀직선이에요. // Hang a ruler among the dots on rubber bands. All pull a little and it settles where the strain is least. That is the regression line.
= 제곱의 합이 가장 작은 직선 // Least sum of squares
$ ŷ = a + bx
@ sp; 1,2/2,4/3,5/4,4/5,6; 1.8,0.8 :: 점에서 직선까지 세로 거리의 제곱을 모두 더한 값이 가장 작은 직선 // The line with the smallest total of squared vertical gaps
$ b = r × {s_y|s_x},  a = ȳ − bx̄
- 기울기 b를 먼저 구해요. // Find the slope b first.
- 직선은 언제나 평균의 점 (x̄, ȳ)를 지나요. 그래서 a = ȳ − bx̄! // The line always passes the point of means (x̄, ȳ), so a = ȳ − bx̄!
= 말로 풀기 // Put it in words
% 견주기 ; ŷ = 30 + 2x (x: 공부 시간, y: 점수) / 기울기 2 ; 공부를 1시간 더 하면 예상 점수가 평균 2점 높다 / 절편 30 ; 공부를 0시간 하면 예상 점수가 30점 // compare ; ŷ = 30 + 2x, x study hours, y score / slope 2 ; one more hour goes with 2 more points on average in the prediction / intercept 30 ; 0 hours predicts 30 points
+ "예상"이라는 말을 꼭 넣어요. ŷ의 모자는 "예상한 값"이라는 표시예요! // Always say “predicted”. The hat on ŷ means a predicted value!
= 평균으로의 회귀 // Regression to the mean
+ x가 평균보다 표준편차 1개만큼 크면 ŷ은 표준편차 r개만큼만 커요. r이 1보다 작으니 예상은 늘 평균 쪽으로 조금 끌려와요. // If x is 1 sd above its mean, ŷ is only r sd above its own. As r is below 1, predictions are pulled towards the mean.
? r = 0.8, s_x = 2, s_y = 5 일 때 기울기는? // r = 0.8, s_x = 2, s_y = 5. Find the slope.
> 0.8 × {5|2}
> 2
? 위에서 x̄ = 10, ȳ = 50 이면 절편은? // With x̄ = 10 and ȳ = 50, find the intercept.
> 50 − 2 × 10
> 30
? ŷ = 30 + 2x (x: 공부 시간, y: 점수)의 기울기를 말로 풀면? // Put the slope of ŷ = 30 + 2x in words, with x study hours and y score.
> x가 1 늘 때 ŷ은 2 는다 || ŷ rises 2 when x rises 1
> 공부 시간이 1시간 길면 예상 점수가 평균 2점 높다 || each extra hour goes with a predicted score 2 points higher
? 자료 (1, 2), (2, 4), (3, 3)의 회귀직선을 구하고 잔차의 합을 확인하세요. // Find the regression line of (1, 2), (2, 4), (3, 3) and check the sum of the residuals.
> r = 0.5, s_x = s_y = 1 → b = 0.5,  a = 3 − 0.5 × 2 = 2
> ŷ = 2 + 0.5x
> 잔차 −0.5, 1, −0.5 → 합 0 || residuals −0.5, 1, −0.5 → sum 0
! b = r × {s_x|s_y} :: {s_y|s_x}, y가 위 // b = r × {s_x|s_y} :: {s_y|s_x}: y on top
! "점수가 2점 오른다"고 단정한다 :: "예상 점수가 평균 2점 높다" // Claiming “the score rises 2” :: Say “the predicted score is 2 higher”
! 직선은 모든 점을 지난다 :: 꼭 지나는 것은 (x̄, ȳ) // The line passes every dot :: Only (x̄, ȳ) for sure
& ŷ = 5 + 3x, x = 4면? :: 17 // ŷ = 5 + 3x at x = 4? :: 17
& r = 0이면 기울기는? :: 0 // Slope when r = 0? :: 0
& x = x̄이면 ŷ은? :: ȳ // ŷ at x = x̄? :: ȳ
* 잔차의 제곱의 합이 가장 작고 (x̄, ȳ)를 지나는 직선. // The line with least squared residuals, through (x̄, ȳ).
# 잔차
~ 예언자가 "8시간 공부하면 46점!"이라고 했는데 49점을 받았어요. 예언보다 3점이나 더! 이 "예언과 현실의 차이"가 잔차예요. // A fortune-teller says 8 hours will give 46 points, and you get 49: 3 better than foretold! That gap is the residual.
= 실제 − 예상 // Actual − predicted
$ 잔차 = y − ŷ // residual = y − ŷ
@ sp; 1,3/2,4/3,8/4,7/5,11; 0.9,1.9 :: 점이 직선 위에 있으면 +, 아래에 있으면 − // Above the line +, below −
- x를 직선의 식에 넣어 ŷ을 구해요. // Put x in the line to get ŷ.
- 실제 y에서 빼요. // Subtract it from the actual y.
- 회귀직선의 잔차를 모두 더하면 언제나 0! // The residuals of a regression line always add to 0!
= 잔차 그림 // Residual plots
@ gr; 0,8,-2.5,2.5; p1,1; p2,-1; p3,0.5; p4,-1.2; p5,1.3; p6,-0.4; p7,-0.2 :: 무늬 없이 흩어졌다 → 직선이 알맞다 // No pattern → a line fits
% 잔차 그림의 모습 ; 뜻 / 아무 무늬 없이 흩어짐 ; 직선이 알맞다 / ∪ 또는 ∩ ; 곡선 관계인데 직선을 썼다 / 부채꼴로 벌어짐 ; x가 클수록 예상이 부정확하다 // residual plot ; meaning / scattered, no pattern ; a line fits / ∪ or ∩ ; a curve was forced into a line / fan shape ; predictions worsen as x grows
= 보통 얼마나 빗나가나 // The usual miss
+ 잔차의 표준편차 s는 "이 직선으로 예상하면 보통 이만큼 빗나간다"는 뜻이에요. s = 3이면 예상 점수가 보통 3점쯤 틀려요. // The standard deviation s of the residuals is the typical miss. With s = 3 the predicted scores are usually off by about 3.
? ŷ = 30 + 2x 일 때 (8, 49)의 잔차는? // For ŷ = 30 + 2x, find the residual of (8, 49).
> ŷ = 30 + 16 = 46
> 49 − 46 = 3
? 같은 직선에서 x = 5 인 점의 잔차가 −4 입니다. y는? // On the same line the point at x = 5 has residual −4. Find y.
> ŷ = 40
> y = 40 − 4 = 36
? 이 잔차 그림이면 직선이 알맞을까요? // With this residual plot, is a line a good model?
@ gr; 0,8,-2.5,2.5; p1,2; p2,0.5; p3,-1; p4,-1.5; p5,-1; p6,0.5; p7,2
> ∪ 모양의 무늬가 있다 || there is a ∪ pattern
> 알맞지 않다 || no
? 회귀직선 ŷ = 12 − 1.5x 의 자료 다섯 개 중 네 개의 잔차가 2, −1, −3, 0.5입니다. 다섯째 점의 x가 4일 때 y는? // Four of the five residuals for ŷ = 12 − 1.5x are 2, −1, −3, 0.5. The fifth point has x = 4. Find its y.
> 잔차의 합은 0 → 다섯째 잔차 = 1.5 || residuals add to 0 → the fifth is 1.5
> ŷ = 12 − 6 = 6
> y = 6 + 1.5 = 7.5
! ŷ − y :: y − ŷ
! 잔차가 음수면 상관이 음 :: 점이 직선 아래라는 뜻일 뿐 // A negative residual means negative correlation :: The dot is just below the line
! r이 크면 잔차 그림은 안 봐도 된다 :: 곡선이어도 r이 클 수 있다 // A large r makes the plot needless :: Curves can have a large r
& y = 20, ŷ = 23이면 잔차는? :: −3 // y = 20, ŷ = 23: residual? :: −3
& 점이 직선 위에 딱 있으면 잔차는? :: 0 // Dot exactly on the line: residual? :: 0
& 부채꼴 잔차 그림의 뜻은? :: 예상의 정확도가 고르지 않다 // A fan-shaped plot means? :: Uneven accuracy
* 잔차 = 실제 − 예상, 무늬가 없어야 직선이 알맞다. // Residual = actual − predicted; no pattern means a line fits.
# 결정계수 r²
~ 친구들 점수가 제각각인 까닭은 무엇일까요? 공부 시간, 잠, 운… 그 가운데 "공부 시간이 설명하는 몫"이 몇 %인지 알려 주는 수가 r²! // Why do your friends’ scores differ? Study time, sleep, luck… r² tells what percentage study time accounts for!
= 설명한 몫 // The share explained
$ r^2 = 0.64 → y의 변화의 64%를 직선이 설명 // r^2 = 0.64 → the line explains 64% of the variation in y
@ bar; 64:직선이 설명 64%//explained 64%; 36:남은 것 36%//left 36% :: y가 흩어진 전체를 100으로 볼 때 // Taking all the variation in y as 100
- 직선이 없으면 모두 ȳ 라고 예상할 수밖에 없어요. 그때의 잔차 제곱합이 100%. // Without a line we would predict ȳ for all; that sum of squares is the 100%.
- 직선을 쓰면 잔차 제곱합이 줄어요. 줄어든 비율이 r^2! // The line cuts it, and the fraction cut is r^2!
= r과 r² // r and r²
@ tb; r,0.5,0.7,0.9,−0.8/r²,0.25,0.49,0.81,0.64 :: r = 0.5 는 절반이 아니라 겨우 25% // r = 0.5 is not half but only 25%
% r² → r ; 방법 / 크기 ; √(r^2) / 부호 ; 회귀직선 기울기의 부호 // r² → r ; how / size ; √(r^2) / sign ; the sign of the slope
= 말로 풀기 // The sentence
+ "점수의 변화 가운데 64%가 공부 시간에 대한 회귀직선으로 설명된다." 이 문장 틀을 통째로 외워요! // “64% of the variation in score is explained by the linear relationship with study time.” Learn this sentence by heart!
? r = 0.7 일 때 r² 은? 말로 풀면? // r = 0.7. Find r² and say what it means.
> 0.49
> y의 변화의 49%를 직선이 설명한다 || the line explains 49% of the variation in y
? r² = 0.64 이고 기울기가 음수일 때 r은? // r² = 0.64 and the slope is negative. Find r.
> √(0.64) = 0.8
> 기울기의 부호를 따라 −0.8 || take the slope’s sign: −0.8
? r² = 0.9 이면 x가 y의 원인일까요? // r² = 0.9. Is x the cause of y?
> 설명한다 = 예상에 도움이 된다는 뜻 || “explains” means it helps predict
> 원인이라고는 할 수 없다 || no cause is shown
? y의 평균으로 예상할 때 오차 제곱의 합이 200, 회귀직선으로는 50입니다. r² 과 r은? (기울기는 양수) // Predicting with the mean gives a sum of squared errors of 200, with the line 50. Find r² and r, the slope being positive.
> 줄어든 비율 {200 − 50|200} = 0.75 || fraction cut {200 − 50|200} = 0.75
> r² = 0.75
> r = √(0.75) ≈ 0.87
! r² = 0.64 면 점의 64%가 직선 위 :: 변화의 64%를 설명 // r² = 0.64 means 64% of dots are on the line :: It explains 64% of the variation
! r = √(r²) 은 늘 양수 :: 기울기가 음수면 − // r = √(r²) is always + :: Use − for a negative slope
! r² 이 크면 직선이 알맞다 :: 잔차 그림도 본다 // A large r² means a line fits :: Check the residual plot too
& r = −0.6이면 r²은? :: 0.36 // r = −0.6: r²? :: 0.36
& r² = 1이면 점들은? :: 모두 한 직선 위 // r² = 1: the dots? :: All on one line
& r² = 0.3이면 설명 못 한 몫은? :: 70% // r² = 0.3: share unexplained? :: 70%
* y가 제각각인 까닭 가운데 직선이 설명한 몫. // The share of the variation in y that the line explains.
# 조심할 점
~ 일곱 살 때 1년에 6 cm씩 컸다고 서른 살에 키가 2 m 60이 되지는 않죠! 직선은 편리하지만 위험한 함정이 세 개 숨어 있어요. // Growing 6 cm a year at seven does not make you 2 m 60 at thirty! Lines are handy but hide three traps.
= 함정 1: 외삽 // Trap 1: extrapolation
@ nl; 0; 35; 5; s5,12; c5; c12; o30; t8.5:자료//data; t30:? :: 자료는 5~12세. 30세는 자료가 없는 먼 곳 // Data cover ages 5 to 12; 30 is far outside
- 자료가 있는 범위 안에서만 예상해요. 밖에서는 규칙이 바뀔 수 있어요! // Predict only inside the data. Outside, the rule may change!
= 함정 2: 상관은 원인이 아니다 // Trap 2: correlation is not causation
% 함께 늘어나는 둘 ; 진짜 까닭 / 아이스크림과 물놀이 사고 ; 더위 / 소방관 수와 불의 피해 ; 불의 크기 / 신발 크기와 읽기 실력 (어린이) ; 나이 // both rise together ; real reason / ice cream and swimming accidents ; hot weather / firefighters and damage ; size of the fire / shoe size and reading, in children ; age
= 함정 3: 힘센 점 하나 // Trap 3: one powerful point
@ sp; 1,3/1.5,3.5/2,3/2.5,3.4/3,3.1/9,7.5; 2.08,0.58 :: 왼쪽 다섯 점은 관계가 없는데, 멀리 있는 한 점이 직선을 끌어올린다 // The five on the left show no relation, but one far point tilts the line
- 지레점: x가 다른 점들에서 멀리 떨어진 점 // High leverage: x far from the others.
- 영향점: 빼면 기울기, 절편, r이 크게 바뀌는 점 // Influential: removing it changes the slope, intercept or r a lot.
- 이상점: 잔차가 큰 점 (직선에서 세로로 멀다) // Outlier: a large residual, far from the line vertically.
+ 점을 빼고 다시 계산해 보면 얼마나 힘센 점인지 알 수 있어요. // Leave it out and calculate again to see how powerful it is.
? 5세부터 12세까지의 키로 만든 직선으로 30세의 키를 예측해도 될까요? // A line was made from heights at ages 5 to 12. May it predict height at 30?
> 자료 범위 밖 = 외삽 || outside the data = extrapolation
> 안 된다. 어른은 거의 자라지 않는다 || no, adults hardly grow
? 아이스크림이 많이 팔리는 날 물놀이 사고도 많습니다. 원인일까요? // On days when more ice cream is sold there are more swimming accidents. Is it the cause?
> 더위가 둘 다 늘린다 || hot weather raises both
> 아니다 || no
? 이 그림에서 직선의 기울기에 가장 큰 영향을 주는 점은? // Which point has the most influence on the slope?
@ sp; 1,3/1.5,3.5/2,3/2.5,3.4/3,3.1/9,7.5
> 혼자 멀리 떨어진 점 || the one far from the rest
> x = 9 인 점 || the point at x = 9
? 나이 5~12세 자료에서 키의 회귀직선이 ŷ = 77 + 6x (cm)입니다. 10세와 30세의 예상 키를 구하고, 어느 것을 믿을지 말하세요. // For ages 5 to 12 the regression line for height is ŷ = 77 + 6x, in cm. Predict the height at 10 and at 30, and say which to trust.
> 10세: 77 + 60 = 137 cm (범위 안) || age 10: 77 + 60 = 137 cm, inside the data
> 30세: 77 + 180 = 257 cm (범위 밖) || age 30: 77 + 180 = 257 cm, outside
> 10세만 믿을 만하다. 257 cm인 사람은 거의 없다! || trust only age 10: hardly anyone is 257 cm tall!
! 직선이 있으니 어디든 예상한다 :: 자료의 범위 안에서만 // The line predicts anywhere :: Only within the data
! 잔차가 작으면 영향이 없는 점 :: 힘센 점은 직선을 끌어당겨 잔차가 작을 수 있다 // A small residual means no influence :: A powerful point pulls the line to itself
! 영향이 큰 점은 무조건 뺀다 :: 까닭을 찾고, 있을 때와 없을 때를 모두 보고한다 // Always drop influential points :: Investigate, and report both ways
& x가 다른 점에서 아주 먼 점은? :: 지레점 // A point with x far from the rest? :: High leverage
& 자료 밖을 예상하는 것은? :: 외삽 // Predicting outside the data? :: Extrapolation
& 원인을 밝히려면 필요한 것은? :: 무작위 배정 실험 // What is needed to show a cause? :: A randomized experiment
* 범위 밖을 믿지 말고, 원인이라 말하지 말고, 힘센 점을 살핀다. // Do not trust it outside the data, do not say “cause”, and watch for powerful points.`;
})(typeof window !== 'undefined' ? window : globalThis);
