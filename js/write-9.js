/* 서술형 연습 10문제 (AP 통계) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@st1
= 뽑는 방법 고르기 // Naming the sampling method
A 학생 1200명에게 급식에 대해 물으려고 합니다. 다음이 각각 어떤 표본추출인지 말하세요.  ① 명단에 번호를 붙이고 난수로 60명  ② 학년마다 15명씩 무작위로  ③ 40개 반 중 2개 반을 무작위로 골라 모두  ④ 명단에서 처음을 무작위로 정하고 20명마다 한 명 // To ask 1200 students about lunch, name each method.  ① Number the list and use random numbers to pick 60  ② Pick 15 at random from each grade  ③ Pick 2 of 40 classes at random and ask everyone in them  ④ Pick a random start, then every 20th name
+ ① 단순무작위추출 // ① Simple random sample
+ ② 층화추출 // ② Stratified random sample
+ ③ 집락추출 // ③ Cluster sample
+ ④ 계통추출, 1200 ÷ 20 = 60명 // ④ Systematic sample, 1200 ÷ 20 = 60 students
= 층마다 몇 명? // How many from each group?
A 회사의 직원은 사무직 300명, 생산직 500명, 연구직 200명입니다. 비율에 맞게 80명을 층화추출할 때 각 층에서 뽑을 사람 수를 구하고, 연구직 한 사람이 뽑힐 확률을 구하세요. // A company has 300 office, 500 factory and 200 research workers. For a proportional stratified sample of 80, how many come from each group? What is the chance that a given researcher is chosen?
+ {80|1000} = 0.08
+ 사무 300 × 0.08 = 24, 생산 500 × 0.08 = 40 // Office 300 × 0.08 = 24, factory 500 × 0.08 = 40
+ 연구 200 × 0.08 = 16 // Research 200 × 0.08 = 16
+ 확률 {16|200} = 0.08, 모두 같음 // Probability {16|200} = 0.08, the same for everyone
= 큰 표본이면 괜찮을까 // Is a big sample enough?
C 뉴스 사이트의 설문에 5만 명이 답했고 83%가 “세금을 줄여야 한다”고 했습니다. 표본이 이렇게 큰데도 결과를 믿기 어려운 까닭을 편향의 이름과 함께 설명하세요. // 50 000 people answered a poll on a news site and 83% wanted lower taxes. Explain, naming the bias, why the result is hard to trust despite the size of the sample.
+ 스스로 원해서 답한 사람만 모인 자발적 응답 편향 // Voluntary response bias: only people who chose to answer are counted
+ 불만이 큰 사람이 더 많이 답함 // People with strong feelings are more likely to respond
+ 그 사이트를 보는 사람만 물어보아 다른 사람이 빠짐 // Only visitors to that site were asked, so others are left out
+ 표본이 커져도 편향은 줄지 않음 // A larger sample does not reduce bias
= 관찰인가 실험인가 // Observation or experiment?
A 다음이 관찰연구인지 실험인지 말하고, 인과관계를 말할 수 있는지 쓰세요.  ① 아침을 먹는 학생과 먹지 않는 학생의 성적을 비교  ② 지원자 200명을 무작위로 나누어 새 약과 가짜 약을 줌 // Say whether each is an observational study or an experiment, and whether it can show cause and effect.  ① Comparing the grades of students who do and do not eat breakfast  ② Randomly giving 200 volunteers a new drug or a placebo
+ ① 관찰연구, 처치를 정해 주지 않음 // ① Observational: no treatment is assigned
+ 인과관계를 말할 수 없음 // It cannot show cause and effect
+ ② 실험, 무작위로 처치를 배정 // ② An experiment: treatments are assigned at random
+ 차이가 뚜렷하면 인과관계를 말할 수 있음 // A clear difference can show cause and effect
= 짝지은 실험 // A matched-pairs design
T 신발 밑창 재료 두 가지 중 어느 것이 덜 닳는지 달리는 사람 30명으로 알아보려고 합니다. 사람마다 뛰는 정도가 다른 것을 해결하는 실험을 설계하고, 무작위 배정을 어떻게 할지 쓰세요. // You want to compare the wear of two shoe-sole materials using 30 runners. Design an experiment that deals with runners running different amounts, and say how you would randomize.
+ 사람마다 한쪽은 재료 A, 다른 쪽은 재료 B를 신게 함 // Each runner wears material A on one foot and B on the other
+ 같은 사람이 두 재료를 써서 뛰는 정도의 차이가 지워짐 // The same runner uses both, so differences in running cancel out
+ 동전을 던져 어느 발에 A를 신길지 정함 // A coin toss decides which foot gets A
+ 한 달 뒤 두 밑창의 닳은 정도의 차를 30명에 대해 비교 // After a month, compare the difference in wear for the 30 runners
= 교란변수 // A confounding variable
C 피아노를 배운 어린이의 수학 점수가 더 높다는 조사가 있습니다. “피아노가 수학을 잘하게 한다.”고 결론 내리면 안 되는 까닭을 교란변수를 하나 들어 설명하세요. // A survey finds that children who take piano lessons score higher in math. Use a confounding variable to explain why you cannot conclude that piano improves math.
+ 예: 집안의 형편 // Example: family income
+ 형편이 좋으면 피아노를 배울 가능성이 큼 // Wealthier families are more likely to pay for lessons
+ 형편이 좋으면 책이나 과외 등 성적에 도움이 되는 것도 많음 // They also provide books, tutoring and other help with school
+ 두 효과가 섞여 피아노의 효과만 가려낼 수 없음 // The two effects are mixed, so the effect of piano cannot be separated
= 질문의 말 // The wording of questions
A “건강에 해로운 탄산음료를 학교에서 파는 것에 찬성합니까?”라는 질문의 문제를 말하고 고쳐 쓰세요. 이 질문으로 200명 중 38명이 찬성했다면 찬성의 비율은 참값보다 클까요, 작을까요? // What is wrong with the question “Do you support selling unhealthy soft drinks at school?” Rewrite it. If 38 of 200 people said yes, is that proportion likely above or below the true value?
+ “건강에 해로운”이 대답을 한쪽으로 이끄는 유도 질문 // “Unhealthy” is a loaded word that leads people to one answer
+ 고침: “학교에서 탄산음료를 파는 것에 찬성합니까, 반대합니까?” // Better: “Do you support or oppose selling soft drinks at school?”
+ {38|200} = 0.19는 참값보다 작을 가능성이 큼 // {38|200} = 0.19 is probably below the true value
= 블록을 나누기 // Using blocks
T 새 비료가 토마토 수확을 늘리는지 24개의 화분으로 알아봅니다. 12개는 햇빛이 드는 창가에, 12개는 그늘에 놓을 수밖에 없습니다. 무작위 블록 설계를 쓰고, 그냥 24개를 무작위로 나누는 것보다 나은 까닭을 설명하세요. // You test whether a new fertilizer raises tomato yield with 24 pots. 12 must stand by a sunny window and 12 in the shade. Describe a randomized block design and explain why it is better than simply splitting the 24 pots at random.
~ tb; 장소//place,화분//pots/창가//sun,12/그늘//shade,12
+ 창가와 그늘을 각각 한 블록으로 함 // Make the sunny pots one block and the shaded pots another
+ 블록마다 무작위로 6개씩 새 비료와 보통 비료를 줌 // In each block, randomly give 6 pots the new fertilizer and 6 the old
+ 블록 안에서 비교하고 두 결과를 합침 // Compare within each block, then combine the results
+ 그냥 나누면 우연히 한쪽에 햇빛 화분이 몰릴 수 있음 // Without blocks, one group might get more sunny pots by chance
+ 햇빛에 따른 차이가 빠져 비료의 효과가 더 뚜렷이 보임 // The variation due to sun is removed, so the fertilizer’s effect shows more clearly
= 새 교육 앱 // Testing a learning app
R 학교가 새 수학 앱의 효과를 알아보려고 학생 120명에게 실험을 합니다. // A school tests a new math app on 120 student volunteers.
?A 완전 무작위 설계를 차례대로 쓰세요. // Describe a completely randomized design step by step.
+ 학생에게 1부터 120까지 번호를 붙임 // Number the students 1 to 120
+ 난수로 겹치지 않게 60명을 골라 앱을, 나머지는 보통 숙제를 줌 // Use random numbers without repeats to pick 60 for the app; the rest get regular homework
+ 8주 뒤 두 집단의 시험 점수를 비교함 // After 8 weeks compare the test scores of the two groups
?T 앱 집단의 평균은 74점, 다른 집단은 70점이었습니다. 무작위로 다시 나누는 모의실험 100번 가운데 차이가 4점 이상인 것이 3번이었습니다. 무엇을 결론 내릴 수 있을까요? // The app group averaged 74 and the other 70. In 100 simulated random reassignments, only 3 gave a difference of 4 or more. What can you conclude?
+ 앱의 효과가 없다면 4점 이상의 차이는 {3|100} = 0.03쯤 나옴 // If the app had no effect, a difference of 4 or more would happen about {3|100} = 0.03 of the time
+ 우연만으로는 드문 일 // That is unlikely by chance alone
+ 통계적으로 유의한 차이 // The difference is statistically significant
+ 무작위 배정이었으므로 앱이 점수를 높였다고 볼 수 있음 // Because of random assignment, we can say the app raised scores
?C 이 결과를 “캐나다의 모든 학생”에게 넓혀 말해도 되는지, 무작위 배정과 무작위 추출의 차이로 설명하세요. // Can the result be extended to “all students in Canada”? Explain using the difference between random assignment and random selection.
+ 무작위 배정은 인과관계를 말하게 해 줌 // Random assignment allows a cause-and-effect conclusion
+ 모집단으로 넓히려면 무작위로 뽑은 표본이어야 함 // Extending to a population needs a randomly selected sample
+ 한 학교의 지원자이므로 이와 비슷한 학생에게만 말할 수 있음 // These were volunteers from one school, so the result applies only to similar students
= 플라세보와 눈가림 // Placebos and blinding
R 두통약을 시험합니다. 300명을 무작위로 셋으로 나누어 새 약, 기존 약, 가짜 약(플라세보)을 줍니다. // A headache drug is tested. 300 people are split at random into three groups: new drug, old drug and placebo.
~ tb; ,나아짐//better,그대로//same/새 약//new,72,28/기존 약//old,65,35/가짜 약//placebo,40,60
?A 세 집단에서 나아진 비율을 구하고, 새 약의 비율이 가짜 약보다 얼마나 높은지 구하세요. // Find the proportion that got better in each group, and how much higher it is for the new drug than for the placebo.
+ 0.72, 0.65, 0.40
+ 0.72 − 0.40 = 0.32
?T 가짜 약으로도 40%가 나아졌습니다. 기존 약 집단이 없었다면, 또 가짜 약 집단이 없었다면 어떤 질문에 답할 수 없는지 각각 말하세요. // 40% got better even on the placebo. Which question could not be answered without the old-drug group, and which without the placebo group?
+ 기존 약 집단이 없으면: 새 약이 지금 쓰는 약보다 나은가 // Without the old drug: is the new one better than what we use now?
+ 그 차이는 0.72 − 0.65 = 0.07뿐 // That difference is only 0.72 − 0.65 = 0.07
+ 가짜 약 집단이 없으면: 약이 정말 효과가 있는가 // Without the placebo: does the drug really work at all?
+ 저절로 낫거나 기대 때문에 나은 40%를 약의 효과로 잘못 볼 수 있음 // The 40% who improve naturally or from expectation could be mistaken for the drug’s effect
?C 이중 눈가림이 무엇이고 왜 필요한지, 환자와 의사로 나누어 설명하세요. // Explain what double-blind means and why it is needed, for the patients and for the doctors.
+ 환자도 의사도 누가 어떤 약을 받았는지 모름 // Neither the patients nor the doctors know who gets which drug
+ 환자: 새 약이라는 기대가 느낌을 바꾸지 않게 함 // Patients: expecting a new drug cannot change how they feel
+ 의사: 결과를 유리하게 판단하거나 다르게 대하지 않게 함 // Doctors: they cannot judge or treat one group more kindly
@st2
= 표본비율의 분포 // The distribution of sample proportions
A 어떤 도시에서 자전거를 가진 가정의 비율은 0.4입니다. 150가정을 무작위로 뽑을 때 표본비율의 평균과 표준편차를 구하고, 정규분포를 써도 되는지 확인하세요. // In a city, 0.4 of households own a bicycle. For random samples of 150 households, find the mean and standard deviation of the sample proportion, and check whether a normal model is appropriate.
+ 평균 0.4 // Mean 0.4
+ √({0.4 × 0.6|150}) = 0.04
+ 150 × 0.4 = 60, 150 × 0.6 = 90, 모두 10 이상이므로 정규분포 // 150 × 0.4 = 60 and 150 × 0.6 = 90 are both at least 10, so normal is fine
+ 도시의 가정이 1500보다 많으면 독립으로 볼 수 있음 // With more than 1500 households in the city, independence is reasonable
= 신뢰구간 만들기 // Building a confidence interval
A 무작위로 뽑은 600명 중 240명이 전기차를 사고 싶다고 했습니다. 모비율의 95% 신뢰구간을 구하고 뜻을 쓰세요. // In a random sample of 600 adults, 240 want to buy an electric car. Find a 95% confidence interval for the population proportion and interpret it.
+ 표본비율 {240|600} = 0.4 // Sample proportion {240|600} = 0.4
+ √({0.4 × 0.6|600}) = 0.02
+ 0.4 ± 1.96 × 0.02에서 (0.361, 0.439) // 0.4 ± 1.96 × 0.02 gives (0.361, 0.439)
+ 전기차를 사고 싶은 어른의 비율이 0.361과 0.439 사이라고 95% 신뢰함 // We are 95% confident that between 0.361 and 0.439 of all adults want one
= 95%의 뜻 // What “95%” means
C 신뢰구간 (0.52, 0.58)을 두고 “모비율이 이 안에 있을 확률이 95%이다.”라고 말하는 것이 왜 정확하지 않은지 설명하고, 바르게 고치세요. // For the interval (0.52, 0.58), explain why “there is a 95% probability that the population proportion is in it” is not accurate, and correct it.
+ 모비율은 정해진 한 수라 이 안에 있거나 없거나 둘 중 하나 // The population proportion is one fixed number: it is in the interval or it is not
+ 우연에 따라 바뀌는 것은 표본과 구간 // What varies by chance is the sample, and so the interval
+ 같은 방법으로 구간을 여러 번 만들면 약 95%가 모비율을 담음 // If we made many intervals this way, about 95% would contain the proportion
+ 95%는 방법이 맞을 비율 // 95% describes how often the method succeeds
= 표본의 크기 // Choosing the sample size
A 95% 신뢰도로 오차 한계를 4%p 이하로 하려면 적어도 몇 명을 조사해야 할까요? 미리 아는 것이 없을 때와, 비율이 0.2쯤이라고 알 때를 구하세요. // How many people are needed for a margin of error of at most 4 percentage points at 95% confidence, with no prior estimate, and if the proportion is thought to be near 0.2?
+ 1.96 × √({p(1 − p)|n}) ≤ 0.04
+ p = 0.5: n ≥ (1.96 ÷ 0.04)^2 × 0.25 = 600.25, 601명 // p = 0.5: n ≥ (1.96 ÷ 0.04)^2 × 0.25 = 600.25, so 601
+ p = 0.2: n ≥ 49^2 × 0.16 = 384.16, 385명 // p = 0.2: n ≥ 49^2 × 0.16 = 384.16, so 385
= 두 비율의 차이 // Difference of two proportions
T 무작위로 뽑은 도시 학생 400명 중 260명, 시골 학생 400명 중 220명이 대중교통을 씁니다. 비율의 차의 95% 신뢰구간을 구하고, 두 비율이 다르다고 말할 수 있는지 판단하세요. // Of 400 randomly chosen city students 260 use public transit, and of 400 rural students 220. Find a 95% confidence interval for the difference and decide whether the proportions really differ.
+ 0.65 − 0.55 = 0.10
+ √({0.65 × 0.35|400} + {0.55 × 0.45|400}) ≈ 0.0345
+ 0.10 ± 1.96 × 0.0345, 곧 (0.032, 0.168) // 0.10 ± 1.96 × 0.0345, that is (0.032, 0.168)
+ 0이 들어 있지 않으므로 도시의 비율이 더 높다고 말할 수 있음 // 0 is not in the interval, so the city proportion is convincingly higher
= 무엇이 구간을 바꿀까 // What changes the width?
C 신뢰구간의 폭이 신뢰도와 표본의 크기에 따라 어떻게 달라지는지 까닭과 함께 설명하고, 폭을 반으로 줄이려면 표본을 몇 배로 해야 하는지 쓰세요. // Explain how confidence level and sample size affect the width of an interval, with reasons. How many times larger must the sample be to halve the width?
+ 신뢰도를 높이면 더 자주 맞아야 하므로 구간이 넓어짐 // Higher confidence means being right more often, so the interval must be wider
+ 표본이 크면 표준오차가 작아져 구간이 좁아짐 // Larger samples have a smaller standard error, so the interval is narrower
+ 폭은 √(n)에 반비례하므로 4배 // Width is inversely proportional to √(n), so 4 times
= 표본비율의 확률 // Probability for a sample proportion
A 학생의 30%가 안경을 씁니다. 학생 84명을 무작위로 뽑을 때 표본비율이 0.4보다 클 확률을 구하세요. P(0 ≤ Z ≤ 2) = 0.4772 // 30% of students wear glasses. For a random sample of 84 students, find the probability that the sample proportion is greater than 0.4. P(0 ≤ Z ≤ 2) = 0.4772
~ be; 2; 4; 0:0.3; 2:0.4
+ √({0.3 × 0.7|84}) = 0.05
+ z = {0.4 − 0.3|0.05} = 2
+ 0.5 − 0.4772 = 0.0228
= 거꾸로 알아내기 // Working backwards from an interval
T 신문에 “지지율의 95% 신뢰구간은 (0.44, 0.52)이다.”라고 실렸습니다. 표본비율, 오차 한계, 표본의 크기를 구하고, “지지율이 절반을 넘는다”는 후보의 말을 평가하세요. // A newspaper reports “a 95% confidence interval for support is (0.44, 0.52)”. Find the sample proportion, margin of error and sample size, and evaluate the candidate’s claim to have support above one half.
+ 가운데 {0.44 + 0.52|2} = 0.48 // Centre: {0.44 + 0.52|2} = 0.48
+ 오차 한계 {0.52 − 0.44|2} = 0.04 // Margin of error: {0.52 − 0.44|2} = 0.04
+ n = 0.48 × 0.52 × (1.96 ÷ 0.04)^2 ≈ 599, 약 600명 // n = 0.48 × 0.52 × (1.96 ÷ 0.04)^2 ≈ 599, about 600 people
+ 0.5보다 큰 값도 구간에 있어 가능하지만, 넘는다고 말할 증거는 없음 // Values above 0.5 are in the interval, so it is possible, but there is no convincing evidence
= 물고기 수 어림하기 // Tagged fish
R 호수에서 물고기 200마리를 잡아 표시를 하고 놓아줍니다. 일주일 뒤 무작위로 150마리를 잡았더니 30마리에 표시가 있었습니다. // 200 fish in a lake are caught, tagged and released. A week later a random catch of 150 contains 30 tagged fish.
?A 표시된 물고기의 표본비율과, 이를 써서 호수의 물고기 수를 어림하세요. // Find the sample proportion of tagged fish and use it to estimate the number of fish in the lake.
+ {30|150} = 0.2
+ {200|N} = 0.2
+ N = 1000마리 // N = 1000 fish
?T 비율의 95% 신뢰구간을 구하고, 물고기 수의 범위로 바꾸세요. // Find a 95% confidence interval for the proportion and turn it into a range for the number of fish.
+ √({0.2 × 0.8|150}) ≈ 0.0327
+ 0.2 ± 1.96 × 0.0327 ≈ (0.136, 0.264)
+ {200|0.264} ≈ 758, {200|0.136} ≈ 1471
+ 약 760마리에서 1470마리 // About 760 to 1470 fish
?C 표시된 물고기가 사람을 피하게 되었다면 어림이 어느 쪽으로 틀리는지 설명하세요. // If tagged fish learn to avoid people, explain in which direction the estimate is wrong.
+ 표시된 물고기가 덜 잡혀 표본비율이 작아짐 // Fewer tagged fish are caught, so the sample proportion is too small
+ N = 200 ÷ 비율이라 비율이 작으면 N이 커짐 // N = 200 ÷ the proportion, so a smaller proportion gives a larger N
+ 물고기 수를 실제보다 많게 어림함 // The number of fish is overestimated
= 불량품 검사 // Checking for defects
R 공장이 무작위로 고른 부품 400개 중 불량품 20개를 찾았습니다. // A factory finds 20 defective parts in a random sample of 400.
?A 불량률의 90% 신뢰구간을 구하세요. (1.645 사용) // Find a 90% confidence interval for the defect rate. (Use 1.645.)
+ {20|400} = 0.05
+ √({0.05 × 0.95|400}) ≈ 0.0109
+ 0.05 ± 1.645 × 0.0109, 곧 (0.032, 0.068) // 0.05 ± 1.645 × 0.0109, that is (0.032, 0.068)
?T 계약에서는 불량률이 6%를 넘으면 안 됩니다. 부품을 사는 쪽과 파는 쪽이 이 구간으로 각각 어떤 주장을 할 수 있는지, 다툼을 줄이려면 무엇을 해야 하는지 말하세요. // The contract allows at most 6% defects. What could the buyer and the seller each argue from this interval, and what would settle the matter?
+ 파는 쪽: 표본의 5%는 6%보다 작음 // Seller: the sample rate of 5% is below 6%
+ 사는 쪽: 구간에 6%보다 큰 값도 있어 넘을 가능성이 남음 // Buyer: the interval includes values above 6%, so a violation is still possible
+ 표본을 늘려 구간을 좁힘 // Take a larger sample to narrow the interval
+ 6%가 구간 밖에 놓이면 결론이 분명해짐 // The matter is clear once 6% lies outside the interval
?C 불량품이 3개뿐이었다면 이 방법을 쓰면 안 되는 까닭을 설명하세요. // Explain why this method should not be used if only 3 defects had been found.
+ 불량품의 수가 10보다 작음 // There are fewer than 10 defects
+ 표본비율의 분포가 한쪽으로 치우쳐 정규분포와 다름 // The distribution of the sample proportion is skewed, not normal
+ 구간의 아래 끝이 0보다 작아지는 이상한 결과도 나옴 // The interval could even go below 0, which makes no sense
@st3
= 가설 세우기 // Writing hypotheses
A 다음에 대한 귀무가설과 대립가설을 쓰세요.  ① 회사는 고객의 90%가 만족한다고 하지만 소비자 단체는 그보다 낮다고 의심함  ② 동전이 공정한지 알아봄 // Write the null and alternative hypotheses.  ① A company claims 90% of customers are satisfied; a consumer group suspects it is lower  ② Testing whether a coin is fair
+ ① H₀: p = 0.9, p는 만족하는 고객의 비율 // ① H₀: p = 0.9, where p is the proportion of satisfied customers
+ ① Hₐ: p < 0.9
+ ② H₀: p = 0.5, Hₐ: p ≠ 0.5, p는 앞면이 나올 확률 // ② H₀: p = 0.5, Hₐ: p ≠ 0.5, where p is the probability of heads
= 한 비율의 검정 // A one-proportion test
A 버스 회사는 80%가 제시간에 온다고 합니다. 무작위로 고른 버스 400대 중 304대가 제시간에 왔습니다. 그보다 낮다는 증거가 있는지 α = 0.05로 검정하세요. P(Z ≤ −2) = 0.0228 // A bus company says 80% of its buses are on time. Of 400 randomly chosen buses, 304 were. Test at α = 0.05 whether the true rate is lower. P(Z ≤ −2) = 0.0228
~ be; -4; -2; 0:0; -2:−2
+ H₀: p = 0.8, Hₐ: p < 0.8; 400 × 0.8 = 320, 400 × 0.2 = 80으로 조건 만족 // H₀: p = 0.8, Hₐ: p < 0.8; 400 × 0.8 = 320 and 400 × 0.2 = 80 meet the condition
+ 표본비율 {304|400} = 0.76, 표준편차 √({0.8 × 0.2|400}) = 0.02 // Sample proportion {304|400} = 0.76, SD √({0.8 × 0.2|400}) = 0.02
+ z = {0.76 − 0.8|0.02} = −2, p-값 0.0228 // z = {0.76 − 0.8|0.02} = −2, p-value 0.0228
+ 0.05보다 작으므로 H₀을 기각, 80%보다 낮다는 증거가 있음 // Below 0.05, so reject H₀: there is convincing evidence that the rate is below 80%
= p-값의 뜻 // What a p-value is
C p-값이 0.03이라는 것을 “귀무가설이 참일 확률이 3%”라고 설명한 친구의 말을 고치세요. // A friend says a p-value of 0.03 means “there is a 3% chance that the null hypothesis is true.” Correct this.
+ p-값은 귀무가설이 참이라고 놓고 계산한 확률 // A p-value is calculated assuming the null hypothesis is true
+ 이만큼 또는 더 치우친 결과가 우연히 나올 확률이 3% // It is a 3% chance of getting a result this extreme or more by chance
+ 가설 자체의 확률을 말해 주지 않음 // It does not give the probability of the hypothesis itself
+ 작을수록 자료가 귀무가설과 어울리지 않음 // The smaller it is, the less the data fit the null hypothesis
= 양쪽 검정 // A two-sided test
A 주사위를 180번 던져 6이 40번 나왔습니다. 6이 나올 확률이 {1|6}과 다른지 α = 0.05로 검정하세요. P(Z ≥ 2) = 0.0228 // A die is rolled 180 times and shows six 40 times. Test at α = 0.05 whether the probability of a six differs from {1|6}. P(Z ≥ 2) = 0.0228
+ 기대되는 수 180 × {1|6} = 30, 표준편차 √(180 × {1|6} × {5|6}) = 5 // Expected 180 × {1|6} = 30, SD √(180 × {1|6} × {5|6}) = 5
+ z = {40 − 30|5} = 2
+ p-값은 양쪽이므로 2 × 0.0228 = 0.0456 // Two-sided p-value: 2 × 0.0228 = 0.0456
+ 0.05보다 작으므로 {1|6}과 다르다는 증거가 있음 // Below 0.05, so there is evidence that it differs from {1|6}
= 두 가지 오류 // Two kinds of error
T 화재경보기가 연기를 검사하는 것을 가설검정으로 봅니다. H₀: 불이 나지 않았다. 제1종 오류와 제2종 오류를 상황의 말로 쓰고 각각의 결과를 비교하세요. α를 0.05와 0.10 중 무엇으로 하는 것이 나을까요? // Think of a smoke alarm as a test with H₀: there is no fire. Describe Type I and Type II errors in this setting and their consequences. Would α = 0.05 or α = 0.10 be the better choice?
+ 제1종: 불이 없는데 울림, 귀찮고 놀람 // Type I: the alarm sounds with no fire; annoying
+ 제2종: 불이 났는데 울리지 않음, 목숨이 위험 // Type II: there is a fire but no alarm; lives are at risk
+ 제2종 오류가 훨씬 나쁨 // A Type II error is far worse
+ α를 크게 하면 제2종 오류가 줄어드므로 0.10이 나음 // A larger α makes Type II errors less likely, so choose 0.10
= 유의하다와 중요하다 // Significant or important?
C 100만 명을 조사한 연구에서 새 비타민을 먹은 사람의 감기 비율이 20.0%에서 19.8%로 줄었고 p-값은 0.0004였습니다. 이 결과가 통계적으로 유의하지만 중요하지 않을 수 있는 까닭을 설명하세요. // In a study of one million people, a vitamin lowered the rate of colds from 20.0% to 19.8%, with p-value 0.0004. Explain why the result can be statistically significant but not important.
+ p-값이 작아 차이가 우연이라고 보기 어려움 // The p-value is tiny, so the difference is unlikely to be chance
+ 표본이 아주 크면 아주 작은 차이도 유의하게 나옴 // With a huge sample, even tiny differences are significant
+ 줄어든 양은 0.2%p, 1000명에 2명뿐 // The drop is 0.2 percentage points, just 2 people in 1000
+ 비용과 부작용까지 생각해 쓸모를 판단해야 함 // Usefulness must be judged with cost and side effects
= 두 비율의 비교 // Comparing two proportions
A 새 광고를 본 500명 중 60명, 옛 광고를 본 500명 중 40명이 물건을 샀습니다. 새 광고가 더 나은지 α = 0.05로 검정하세요. P(Z ≥ 2.11) = 0.0174 // Of 500 people shown a new ad 60 bought the product, and of 500 shown the old ad 40 did. Test at α = 0.05 whether the new ad is better. P(Z ≥ 2.11) = 0.0174
+ H₀: p₁ = p₂, Hₐ: p₁ > p₂, 합친 비율 {60 + 40|1000} = 0.1 // H₀: p₁ = p₂, Hₐ: p₁ > p₂; pooled proportion {60 + 40|1000} = 0.1
+ √(0.1 × 0.9 × ({1|500} + {1|500})) ≈ 0.019
+ z = {0.12 − 0.08|0.01897} ≈ 2.11
+ p-값 0.0174 < 0.05이므로 새 광고가 더 낫다는 증거가 있음 // p-value 0.0174 < 0.05, so there is evidence that the new ad is better
= 검정력 // The power of a test
T 어떤 검정의 검정력이 0.70입니다. 제2종 오류의 확률을 구하고, 같은 연구를 두 번 따로 했을 때 적어도 한 번 효과를 찾아낼 확률을 구하세요. 검정력을 높이는 방법을 두 가지 쓰세요. // A test has power 0.70. Find the probability of a Type II error, and the chance that at least one of two independent studies detects the effect. Give two ways to raise the power.
+ 제2종 오류 1 − 0.70 = 0.30 // Type II error: 1 − 0.70 = 0.30
+ 두 번 모두 놓칠 확률 0.3^2 = 0.09 // Both miss it: 0.3^2 = 0.09
+ 적어도 한 번 1 − 0.09 = 0.91 // At least one: 1 − 0.09 = 0.91
+ 표본을 늘림, α를 크게 함 // Use a larger sample, or a larger α
= 콜라 맛 구별하기 // Can you taste the difference?
R 민준은 두 콜라의 맛을 구별할 수 있다고 합니다. 100번 맛보게 했더니 62번 맞혔습니다. 아무렇게나 답하면 맞힐 확률은 0.5입니다. // Minjun claims to tell two colas apart. In 100 blind tastings they were right 62 times. A pure guess is right with probability 0.5.
~ be; 2.4; 4; 0:50; 2.4:62
?A 가설을 세우고 검정통계량 z를 구하세요. // Write the hypotheses and find the test statistic z.
+ H₀: p = 0.5, Hₐ: p > 0.5
+ √({0.5 × 0.5|100}) = 0.05
+ z = {0.62 − 0.5|0.05} = 2.4
?T p-값 0.0082로 α = 0.01에서 결론을 내리고, 이 결론에서 할 수 있는 오류의 종류와 뜻을 말하세요. // With p-value 0.0082, draw a conclusion at α = 0.01. Which type of error could you be making, and what would it mean?
+ 0.0082 < 0.01이므로 H₀을 기각 // 0.0082 < 0.01, so reject H₀
+ 찍는 것보다 잘 맞힌다는 증거가 있음 // There is convincing evidence of doing better than guessing
+ 할 수 있는 것은 제1종 오류 // The possible error is Type I
+ 실제로는 찍었을 뿐인데 운이 좋았다는 뜻 // It would mean Minjun was only guessing and got lucky
?C 친구 100명에게 시켜 보고 가장 잘 맞힌 한 사람만 발표한다면 왜 믿기 어려운지 설명하세요. // Suppose 100 friends try and only the best result is reported. Explain why it is hard to believe.
+ 모두 찍기만 해도 α = 0.01이면 100명 중 한 명쯤은 우연히 유의하게 나옴 // Even if all are guessing, at α = 0.01 about 1 in 100 looks significant by chance
+ 가장 좋은 것만 고르면 우연을 실력으로 착각함 // Picking only the best mistakes luck for skill
+ 그 사람을 새로 다시 시험해 보아야 함 // That person should be tested again with new trials
= 새 치료의 검정 // Testing a new treatment
R 지금 쓰는 치료는 환자의 60%를 낫게 합니다. 새 치료로 무작위로 뽑은 환자 150명 중 102명이 나았습니다. // The present treatment cures 60% of patients. With a new one, 102 of 150 randomly chosen patients are cured.
?A 표본비율과 z를 구하세요. // Find the sample proportion and z.
+ {102|150} = 0.68
+ √({0.6 × 0.4|150}) = 0.04
+ z = {0.68 − 0.6|0.04} = 2
?T p-값 0.0228로 α = 0.05와 α = 0.01에서 결론이 어떻게 달라지는지 쓰고, 새 치료의 비용이 매우 비쌀 때 어느 α가 알맞은지 정하세요. // With p-value 0.0228, compare the conclusions at α = 0.05 and α = 0.01. Which α suits a very expensive new treatment?
+ α = 0.05: 기각, 새 치료가 더 낫다는 증거가 있음 // α = 0.05: reject; there is evidence the new treatment is better
+ α = 0.01: 기각하지 못함, 증거가 모자람 // α = 0.01: do not reject; the evidence is not enough
+ 비싼 치료로 잘못 바꾸는 것은 제1종 오류 // Wrongly switching to an expensive treatment is a Type I error
+ 이를 줄이려면 작은 α = 0.01이 알맞음 // To make it less likely, use the smaller α = 0.01
?C “기각하지 못했다”가 “두 치료의 효과가 같다”를 뜻하지 않는 까닭을 설명하세요. // Explain why “fail to reject” does not mean “the two treatments are equally good”.
+ 다르다는 증거가 모자랄 뿐 같다는 증거가 아님 // It means too little evidence of a difference, not evidence of equality
+ 표본이 작으면 실제 차이가 있어도 놓칠 수 있음(제2종 오류) // A small sample can miss a real difference (a Type II error)
+ 재판의 “무죄”가 결백의 증명이 아닌 것과 같음 // It is like “not guilty” in court, which does not prove innocence
@st4
= 기대도수 구하기 // Expected counts
A 표는 학생 200명의 학년과 좋아하는 활동입니다. 두 변수가 독립일 때 저학년이면서 운동을 고르는 기대도수를 구하고, 나머지 세 칸의 기대도수도 채우세요. // The table shows grade and favourite activity for 200 students. If the variables were independent, find the expected count for “junior, sports” and fill in the other three.
~ tb; ,운동//Sports,음악//Music,합//Total/저학년//Junior,50,30,80/고학년//Senior,50,70,120/합//Total,100,100,200
+ {80 × 100|200} = 40
+ 저학년 음악 80 − 40 = 40 // Junior, music: 80 − 40 = 40
+ 고학년 운동 100 − 40 = 60, 고학년 음악 60 // Senior, sports: 100 − 40 = 60; senior, music: 60
= 카이제곱 통계량 // The chi-square statistic
A 관찰도수가 50, 30, 50, 70이고 기대도수가 차례로 40, 40, 60, 60일 때 χ²과 자유도를 구하고, 5% 기준값 3.84로 결론을 내리세요. // Observed counts are 50, 30, 50, 70 and expected counts 40, 40, 60, 60 in the same order (a 2 × 2 table). Find χ² and the degrees of freedom, and conclude with the 5% critical value 3.84.
+ {(50 − 40)^2|40} + {(30 − 40)^2|40} = 5
+ {(50 − 60)^2|60} + {(70 − 60)^2|60} = {10|3}
+ χ² = 5 + 3.33 = 8.33, 자유도 (2 − 1)(2 − 1) = 1 // χ² = 5 + 3.33 = 8.33 with (2 − 1)(2 − 1) = 1 degree of freedom
+ 3.84보다 크므로 학년과 활동은 관계가 있다는 증거가 있음 // Greater than 3.84, so there is evidence of an association
= 왜 제곱하고 나눌까 // Why square, and why divide?
C χ² = ∑ {(관찰 − 기대)^2|기대}에서 차를 제곱하는 까닭과 기대도수로 나누는 까닭을 수의 예로 설명하세요. // In χ² = ∑ {(observed − expected)^2|expected}, use numbers to explain why the differences are squared and why each is divided by the expected count.
+ 그냥 더하면 넘친 것과 모자란 것이 지워져 늘 0 // Without squaring, the overs and unders cancel to 0
+ 제곱하면 모두 양수가 되고 큰 차이가 더 두드러짐 // Squaring makes them positive and gives large gaps more weight
+ 10명 차이도 기대가 20이면 크고 1000이면 작음 // A gap of 10 is large when 20 are expected but small when 1000 are
+ {100|20} = 5, {100|1000} = 0.1
= 어떤 카이제곱 검정일까 // Which chi-square test?
A 다음이 동질성 검정인지 독립성 검정인지 말하고 귀무가설을 쓰세요.  ① 세 도시에서 각각 100명을 뽑아 좋아하는 교통수단을 비교  ② 학생 300명을 뽑아 형제의 수와 반려동물이 있는지를 함께 조사 // Is each a test of homogeneity or of independence? Write the null hypothesis.  ① 100 people are sampled in each of three cities to compare preferred transport  ② 300 students are sampled and asked about siblings and pets
+ ① 표본이 셋: 동질성 // ① Three samples: homogeneity
+ H₀: 세 도시에서 교통수단의 분포가 같다 // H₀: the distribution of transport is the same in the three cities
+ ② 한 표본에서 두 변수: 독립성 // ② One sample, two variables: independence
+ H₀: 형제의 수와 반려동물은 관계가 없다 // H₀: siblings and pets are not associated
= 가장 크게 이바지한 칸 // Which cell matters most?
T 3 × 2 표에서 여섯 칸의 {(관찰 − 기대)^2|기대}가 0.4, 0.5, 6.1, 5.2, 0.3, 0.6입니다. χ²과 자유도, 5% 기준값 5.99로 결론을 내리고, 다음에 무엇을 살펴보아야 하는지 쓰세요. // In a 3 × 2 table the six values of {(observed − expected)^2|expected} are 0.4, 0.5, 6.1, 5.2, 0.3 and 0.6, row by row. Find χ² and df, conclude with the 5% critical value 5.99, and say what to look at next.
+ 0.4 + 0.5 + 6.1 + 5.2 + 0.3 + 0.6 = 13.1
+ 자유도 (3 − 1)(2 − 1) = 2 // Degrees of freedom (3 − 1)(2 − 1) = 2
+ 5.99보다 크므로 H₀을 기각 // Greater than 5.99, so reject H₀
+ 거의 모두 둘째 행에서 왔으므로 둘째 집단의 관찰도수가 기대보다 많은지 적은지 살펴봄 // Almost all of it comes from the second row, so check whether that group’s counts are above or below expected
= 조건 확인 // Checking the conditions
C 카이제곱 검정을 쓰기 전에 확인할 세 가지 조건을 쓰고, 기대도수가 너무 작은 칸이 있을 때 문제가 되는 까닭과 해결 방법을 설명하세요. // List three conditions to check before a chi-square test. Explain why very small expected counts cause a problem, and one way to fix it.
+ 무작위 표본이나 무작위 배정 // A random sample or random assignment
+ 독립: 되돌리지 않고 뽑으면 모집단의 10% 이하 // Independence: at most 10% of the population if sampling without replacement
+ 기대도수가 모두 5 이상 // All expected counts at least 5
+ 작은 수로 나누면 값이 쉽게 커져 분포가 카이제곱과 다름; 비슷한 항목을 합침 // Dividing by a tiny number inflates the value, so the curve no longer fits; combine similar categories
= 비율로 읽기 // Reading percentages first
A 표는 두 병원의 수술 결과입니다. 병원마다 성공한 비율을 구하고, 차이가 없을 때 A 병원의 성공 기대도수를 구해 비교하세요. // The table shows surgery results at two hospitals. Find the success rate at each, then the expected number of successes at A if there were no difference, and compare.
~ tb; ,성공//Success,실패//Failure/A,180,20/B,255,45
+ A: {180|200} = 0.90, B: {255|300} = 0.85
+ 전체 {435|500} = 0.87 // Overall: {435|500} = 0.87
+ A의 기대도수 200 × 0.87 = 174 // Expected at A: 200 × 0.87 = 174
+ 관찰은 기대보다 6 많을 뿐 // The observed count is only 6 above expected
= z 검정과의 관계 // Link with the z-test
T 2 × 2 표에서 두 비율을 비교하는 z 검정의 값이 z = 2.4였습니다. 같은 자료의 χ²을 구하고, 두 검정의 결론이 늘 같은 까닭과 z 검정만 할 수 있는 일을 쓰세요. // For a 2 × 2 table, a two-proportion z-test gave z = 2.4. Find χ² for the same data. Explain why the two tests always agree, and what only the z-test can do.
+ χ² = z^2 = 2.4^2 = 5.76
+ 기준값도 1.96^2 = 3.8416으로 제곱의 관계 // The critical values match too: 1.96^2 = 3.8416
+ 그래서 양쪽 검정의 p-값이 같음 // So the two-sided p-values are equal
+ z 검정은 부호가 있어 “더 크다”는 한쪽 검정을 할 수 있음 // z has a sign, so it can test a one-sided claim such as “greater than”
= 동아리와 학년 // Clubs and grades
R 무작위로 뽑은 학생 150명에게 원하는 동아리를 물었습니다. // A random sample of 150 students is asked which club they want.
~ tb; ,과학//Science,미술//Art,체육//Sports/9학년//Gr 9,20,15,25/10학년//Gr 10,30,35,25
?A 9학년의 기대도수 세 개를 구하세요. 9학년은 60명, 과학 50명, 미술 50명, 체육 50명입니다. // Find the three expected counts for Grade 9. There are 60 Grade 9 students, and 50 students chose each club.
+ {60 × 50|150} = 20
+ 세 동아리의 합이 같으므로 모두 20 // Every club has the same total, so all three are 20
?T 10학년의 기대도수는 모두 30입니다. χ²을 구하고 5% 기준값 5.99로 결론을 내리세요. // Every expected count for Grade 10 is 30. Find χ² and conclude with the 5% critical value 5.99.
+ 9학년 0 + {25|20} + {25|20} = 2.5 // Grade 9: 0 + {25|20} + {25|20} = 2.5
+ 10학년 0 + {25|30} + {25|30} ≈ 1.67 // Grade 10: 0 + {25|30} + {25|30} ≈ 1.67
+ χ² ≈ 4.17, 자유도 2 // χ² ≈ 4.17 with 2 degrees of freedom
+ 5.99보다 작으므로 학년과 동아리가 관계있다는 증거가 모자람 // Below 5.99, so there is not enough evidence of an association
?C 같은 비율로 300명을 조사했다면 χ²이 어떻게 되고 결론이 어떻게 바뀌는지, 그 까닭을 설명하세요. // Suppose 300 students were surveyed with the same percentages. Explain what happens to χ² and to the conclusion, and why.
+ 관찰과 기대가 모두 두 배가 되어 {(2d)^2|2E} = 2 × {d^2|E} // Observed and expected both double: {(2d)^2|2E} = 2 × {d^2|E}
+ χ² ≈ 8.33으로 두 배, 5.99를 넘어 기각 // χ² doubles to about 8.33, above 5.99, so reject
+ 표본이 크면 같은 크기의 차이도 우연이라고 보기 어려움 // In a larger sample, the same difference is harder to blame on chance
= 광고와 나이 // Ads and age groups
R 회사가 세 나이 집단에서 100명씩 무작위로 뽑아 새 광고가 마음에 드는지 물었습니다. // A company randomly samples 100 people in each of three age groups and asks whether they like a new ad.
~ tb; ,좋다//Like,아니다//No/10대//Teens,60,40/20대//20s,50,50/30대//30s,40,60
?A 나이와 상관없다고 할 때 각 칸의 기대도수를 구하세요. // Find the expected counts if age made no difference.
+ 좋다의 합 150, 전체 300이므로 비율 0.5 // 150 of the 300 like it: a proportion of 0.5
+ 집단마다 100 × 0.5 = 50, 여섯 칸 모두 50 // 100 × 0.5 = 50 in each group, so all six are 50
?T χ²을 구해 5% 기준값 5.99로 결론을 내리고, 어느 집단이 다른지 설명하세요. // Find χ², conclude with the 5% critical value 5.99, and say which groups differ.
+ 10대 {100|50} + {100|50} = 4 // Teens: {100|50} + {100|50} = 4
+ 20대 0, 30대 4, χ² = 8 // 20s: 0; 30s: 4; so χ² = 8
+ 5.99보다 크므로 기각: 반응이 나이에 따라 다름 // Greater than 5.99, so reject: the response depends on age
+ 10대는 기대보다 많이, 30대는 적게 좋아함 // Teens like it more than expected and people in their 30s less
?C 이 검정이 “동질성” 검정인 까닭과, 결과가 “나이가 들면 광고가 싫어진다”를 증명하지 않는 까닭을 설명하세요. // Explain why this is a test of homogeneity, and why it does not prove that “getting older makes you dislike the ad”.
+ 집단마다 따로 표본을 뽑아 분포가 같은지 비교함 // A separate sample was taken from each group to compare distributions
+ 나이는 무작위로 배정한 것이 아니라 관찰연구 // Age was not assigned at random; this is an observational study
+ 세대마다 자라 온 환경 등 다른 까닭이 섞여 있을 수 있음 // Other differences between generations may be mixed in
@st5
= t 신뢰구간 // A t confidence interval
A 무작위로 고른 커피 16잔의 온도의 평균은 72°C, 표준편차는 4°C입니다. 모평균의 95% 신뢰구간을 구하세요. (자유도 15의 t* = 2.131) // For 16 randomly chosen cups of coffee the mean temperature is 72°C with SD 4°C. Find a 95% confidence interval for the population mean. (t* = 2.131 for 15 df)
+ 표준오차 {4|√(16)} = 1 // Standard error {4|√(16)} = 1
+ 2.131 × 1 = 2.131
+ (69.9, 74.1)°C, 온도가 크게 치우치지 않은 분포라고 봄 // (69.9, 74.1)°C, assuming the temperatures are roughly normal
= t 검정 // A one-sample t-test
A 과자 봉지에 50 g이라고 적혀 있습니다. 무작위로 고른 25봉지의 평균은 49.2 g, 표준편차는 2 g입니다. 50 g보다 적다는 증거가 있는지 α = 0.05로 검정하세요. (자유도 24, 한쪽 기준값 −1.711) // Snack bags are labelled 50 g. For 25 random bags the mean is 49.2 g with SD 2 g. Test at α = 0.05 whether the mean is below 50 g. (24 df, one-sided critical value −1.711)
+ H₀: μ = 50, Hₐ: μ < 50
+ t = {49.2 − 50|2 ÷ √(25)} = {−0.8|0.4} = −2
+ −2 < −1.711이므로 H₀을 기각 // −2 < −1.711, so reject H₀
+ 평균이 50 g보다 적다는 증거가 있음 // There is convincing evidence that the mean is below 50 g
= z가 아니라 t인 까닭 // Why t instead of z?
C 모평균을 추정할 때 왜 z 대신 t를 쓰는지, 표본이 커지면 어떻게 되는지 설명하세요. // Explain why we use t rather than z to estimate a mean, and what happens as the sample grows.
+ 모표준편차 σ를 몰라 표본표준편차 s로 바꾸어 씀 // The population SD σ is unknown, so the sample SD s replaces it
+ s도 표본마다 달라져 불확실함이 더해짐 // s itself varies from sample to sample, adding uncertainty
+ t-분포는 꼬리가 더 두꺼워 구간이 조금 넓어짐 // The t-distribution has thicker tails, so intervals are a little wider
+ 표본이 크면 s가 σ에 가까워져 t가 z와 거의 같아짐 // In large samples s is close to σ, and t is almost the same as z
= 짝지은 자료 // Paired data
A 6명의 훈련 전후 팔굽혀펴기 수의 늘어난 양은 3, 5, 2, 4, 6, 4입니다. 평균과 표준편차를 구하고, 늘었다는 증거가 있는지 t를 구해 판단하세요. (자유도 5, 한쪽 5% 기준값 2.015) // Six people’s increases in push-ups after training were 3, 5, 2, 4, 6 and 4. Find the mean and standard deviation, then use t to decide whether there is evidence of an increase. (5 df, one-sided 5% critical value 2.015)
+ 평균 {24|6} = 4 // Mean {24|6} = 4
+ 편차의 제곱의 합 1 + 1 + 4 + 0 + 4 + 0 = 10 // Squared deviations: 1 + 1 + 4 + 0 + 4 + 0 = 10
+ s = √({10|5}) = √(2) ≈ 1.414
+ t = 4 ÷ {1.414|√(6)} ≈ 6.93, 2.015보다 훨씬 크므로 늘었다는 증거가 있음 // t = 4 ÷ {1.414|√(6)} ≈ 6.93, far above 2.015, so there is evidence of an increase
= 두 평균의 비교 // Comparing two means
T 무작위로 나눈 두 반의 시험 점수입니다. 새 방법: 36명, 평균 78, 표준편차 9. 옛 방법: 36명, 평균 73, 표준편차 12. 평균의 차의 95% 신뢰구간을 구하고 결론을 내리세요. (t* ≈ 2.00) // Two randomly formed classes took a test. New method: 36 students, mean 78, SD 9. Old method: 36 students, mean 73, SD 12. Find a 95% confidence interval for the difference in means and conclude. (t* ≈ 2.00)
+ √({81|36} + {144|36}) = √(6.25) = 2.5
+ 78 − 73 = 5, 5 ± 2 × 2.5
+ (0, 10)
+ 0이 구간의 끝에 걸려 있어 새 방법이 낫다는 증거가 아슬아슬함; 표본을 늘려 확인 // 0 is right at the edge, so the evidence for the new method is borderline; confirm with a larger sample
= 짝을 지을까 말까 // Paired or independent?
C 두 타이어의 닳는 정도를 비교하려고 합니다. ① 자동차 20대 중 10대에 A, 10대에 B를 달기 ② 자동차 10대에 A와 B를 함께 달기. 분석 방법이 어떻게 다른지, 어느 쪽이 나은지 설명하세요. // To compare wear for two tires, you could ① fit A on 10 cars and B on 10 others, or ② fit both A and B on each of 10 cars. Explain how the analysis differs and which design is better.
+ ①은 서로 다른 차: 두 표본의 평균을 비교 // ① uses different cars: compare two independent means
+ ②는 차마다 짝: 차이 A − B를 구해 한 표본으로 분석 // ② is paired: find A − B for each car and analyse the differences as one sample
+ 차와 운전 습관에 따른 차이가 크므로 ②가 이를 없앰 // Cars and drivers vary a lot, and ② removes that variation
+ 같은 수의 타이어로도 차이를 더 잘 찾아냄 // It detects a difference better with no more tires
= 표본평균의 확률 // Probability for a mean
A 배터리의 수명은 평균 20시간, 표준편차 6시간이고 분포가 한쪽으로 치우쳐 있습니다. 36개를 무작위로 뽑을 때 평균 수명이 18시간보다 짧을 확률을 구하고, 치우친 분포인데도 정규분포를 쓸 수 있는 까닭을 쓰세요. P(Z ≤ −2) = 0.0228 // Battery life has mean 20 h and SD 6 h, with a skewed distribution. For a random sample of 36, find the probability that the mean is below 18 h, and say why a normal model works although the population is skewed. P(Z ≤ −2) = 0.0228
~ be; -4; -2; 0:20; -2:18
+ {6|√(36)} = 1
+ z = {18 − 20|1} = −2, 확률 0.0228 // z = {18 − 20|1} = −2, probability 0.0228
+ n = 36 ≥ 30이라 중심극한정리로 표본평균은 정규분포에 가까움 // n = 36 ≥ 30, so by the central limit theorem the sample mean is close to normal
= 구간과 검정 // Intervals and tests agree
T 모평균의 95% 신뢰구간이 (12.4, 15.8)입니다. H₀: μ = 12와 H₀: μ = 15를 α = 0.05의 양쪽 검정으로 계산 없이 판단하고, 표본평균과 오차 한계를 구하세요. 99% 신뢰구간이라면 12가 들어갈 수 있을까요? // A 95% confidence interval for a mean is (12.4, 15.8). Without calculating, decide two-sided tests of H₀: μ = 12 and H₀: μ = 15 at α = 0.05. Find the sample mean and margin of error. Could 12 be in the 99% interval?
+ 12는 구간 밖이므로 기각 // 12 is outside, so reject
+ 15는 구간 안이므로 기각하지 못함 // 15 is inside, so do not reject
+ {12.4 + 15.8|2} = 14.1, 오차 한계 1.7 // {12.4 + 15.8|2} = 14.1, margin of error 1.7
+ 99% 구간은 더 넓어 1.7 × {2.58|1.96} ≈ 2.24쯤이므로 (11.9, 16.3), 들어갈 수 있음 // The 99% margin is wider, about 1.7 × {2.58|1.96} ≈ 2.24, giving (11.9, 16.3), so it can be
= 잠과 반응 시간 // Sleep and reaction time
R 무작위로 나눈 두 집단의 반응 시간(밀리초)입니다. 8시간 잔 집단: 25명, 평균 250, 표준편차 30. 5시간 잔 집단: 25명, 평균 274, 표준편차 40. // Reaction times (milliseconds) for two randomly formed groups. Slept 8 hours: 25 people, mean 250, SD 30. Slept 5 hours: 25 people, mean 274, SD 40.
?A 평균의 차와 표준오차를 구하세요. // Find the difference in means and its standard error.
+ 274 − 250 = 24
+ √({900|25} + {1600|25}) = √(100) = 10
?T t를 구해 5시간 잔 집단이 더 느린지 한쪽 5% 기준값 1.68로 판단하고, 차의 95% 신뢰구간도 구하세요. (t* ≈ 2.01) // Find t and decide with the one-sided 5% critical value 1.68 whether the 5-hour group is slower. Also find a 95% confidence interval for the difference. (t* ≈ 2.01)
+ t = {24|10} = 2.4
+ 1.68보다 크므로 더 느리다는 증거가 있음 // Above 1.68, so there is evidence that they are slower
+ 24 ± 2.01 × 10
+ (3.9, 44.1)밀리초 // (3.9, 44.1) milliseconds
?C 자기가 원하는 만큼 잔 사람들을 비교한 연구보다 이 실험이 나은 까닭을 설명하세요. // Explain why this experiment is better than comparing people who chose how long to sleep.
+ 무작위 배정이라 두 집단의 나이, 건강 등이 고르게 섞임 // Random assignment balances age, health and so on
+ 스스로 고르면 바쁘거나 아픈 사람이 적게 자는 등 다른 까닭이 섞임 // If people choose, those who sleep less may be busier or ill, which confuses the comparison
+ 그래서 잠이 반응 시간을 바꾸었다고 말할 수 있음 // So we can say that sleep caused the difference
= 생수병 채우기 // Filling bottles
R 기계가 생수병에 평균 500 mL를 담도록 맞추어져 있습니다. 무작위로 고른 9병의 평균은 503 mL, 표준편차는 3 mL입니다. // A machine is set to fill bottles with 500 mL on average. For 9 randomly chosen bottles the mean is 503 mL with SD 3 mL.
?A t를 구하고 자유도를 쓰세요. // Find t and the degrees of freedom.
+ {3|√(9)} = 1
+ t = {503 − 500|1} = 3, 자유도 8 // t = {503 − 500|1} = 3 with 8 degrees of freedom
?T 양쪽 5% 기준값은 2.306, 1% 기준값은 3.355입니다. 두 수준에서 결론을 내리고, 한 병을 더 담는 데 드는 물값이 거의 없다면 어떻게 할지 제안하세요. // The two-sided critical values are 2.306 (5%) and 3.355 (1%). Conclude at each level. If extra water costs almost nothing, what would you suggest?
+ 5%: 3 > 2.306이므로 기각 // 5%: 3 > 2.306, so reject
+ 1%: 3 < 3.355이므로 기각하지 못함 // 1%: 3 < 3.355, so do not reject
+ 조금 많이 담는 것은 손님에게 손해가 아니고 비용도 작음 // Slight overfilling does not hurt customers and costs little
+ 기계를 바로 멈추지 말고 표본을 늘려 다시 확인 // Do not stop the machine; check again with a larger sample
?C 9병뿐일 때 이 검정을 하려면 자료에서 무엇을 확인해야 하는지, 왜 그런지 설명하세요. // With only 9 bottles, explain what you must check in the data before this test, and why.
+ 표본이 작아 중심극한정리에 기댈 수 없음 // The sample is too small to rely on the central limit theorem
+ 모집단이 정규분포에 가까워야 함 // The population should be roughly normal
+ 점그래프로 심하게 치우치거나 동떨어진 값이 없는지 봄 // Use a dot plot to check for strong skew or outliers
@st6
= 회귀직선 쓰기 // Using a regression line
A 회귀직선이 ŷ = 12 + 3.5x (x: 공부 시간, y: 점수의 오름폭)입니다. 기울기와 절편의 뜻을 쓰고, x = 6일 때 예측값과, 실제로 30이었던 학생의 잔차를 구하세요. // A regression line is ŷ = 12 + 3.5x (x: hours of study, y: gain in points). Interpret the slope and intercept. Find the prediction at x = 6 and the residual of a student who actually gained 30.
+ 기울기: 1시간 늘면 오름폭이 평균 3.5점 커진다고 예측함 // Slope: each extra hour predicts 3.5 more points on average
+ 절편: 공부하지 않아도 12점 오른다고 예측함 // Intercept: 12 points are predicted with no study
+ 12 + 3.5 × 6 = 33
+ 잔차 30 − 33 = −3, 예측보다 낮음 // Residual 30 − 33 = −3, below the prediction
= 요약값에서 회귀직선 // The line from summary statistics
A x의 평균은 10, 표준편차는 2이고 y의 평균은 50, 표준편차는 8이며 r = 0.75입니다. 최소제곱 회귀직선과 r²을 구하고 r²의 뜻을 쓰세요. // x has mean 10 and SD 2, y has mean 50 and SD 8, and r = 0.75. Find the least-squares line and r², and interpret r².
+ 기울기 0.75 × {8|2} = 3 // Slope 0.75 × {8|2} = 3
+ (10, 50)을 지나므로 절편 50 − 30 = 20 // It passes through (10, 50): intercept 50 − 30 = 20
+ ŷ = 20 + 3x
+ r² = 0.5625: y의 흩어짐의 약 56%를 x와의 직선 관계로 설명함 // r² = 0.5625: about 56% of the variation in y is explained by the linear relation with x
= 상관계수가 0이면 // When r is 0
C r = 0이면 두 변수가 아무 관계도 없다고 말할 수 있는지, 그림으로 설명하세요. // If r = 0, can we say that two variables are unrelated? Explain with the picture.
~ sp; 1,9/2,4/3,1/4,0.3/5,1/6,4/7,9
+ r은 직선 관계의 세기만 나타냄 // r measures only the strength of a straight-line relation
+ 그림의 점들은 뚜렷한 U자 모양 // The points form a clear U shape
+ 왼쪽의 내려감과 오른쪽의 올라감이 지워져 r = 0 // The fall on the left cancels the rise on the right, so r = 0
+ 그러므로 먼저 산점도를 보아야 함 // So always look at the scatter plot first
= 잔차그림 읽기 // Reading a residual plot
A 네 점 (1, 3), (2, 5), (3, 6), (4, 10)의 회귀직선은 ŷ = 0.5 + 2.2x입니다. 네 잔차를 구하고, 합이 0인지 확인하세요. // For (1, 3), (2, 5), (3, 6) and (4, 10) the regression line is ŷ = 0.5 + 2.2x. Find the four residuals and check that they add to 0.
+ 예측값 2.7, 4.9, 7.1, 9.3 // Predictions 2.7, 4.9, 7.1, 9.3
+ 잔차 0.3, 0.1, −1.1, 0.7 // Residuals 0.3, 0.1, −1.1, 0.7
+ 0.3 + 0.1 − 1.1 + 0.7 = 0
= 한 점의 힘 // One influential point
T 점 (1, 2), (2, 4), (3, 3), (2, 1), (2, 5)는 r이 약하지만 (12, 14)를 하나 더하면 r이 0.95를 넘습니다. 무슨 일이 일어났는지 설명하고, 이 자료로 회귀직선을 써도 되는지 판단하세요. // The points (1, 2), (2, 4), (3, 3), (2, 1) and (2, 5) have a weak correlation, but adding (12, 14) makes r greater than 0.95. Explain what has happened and decide whether a regression line should be used.
~ sp; 1,2/2,4/3,3/2,1/2,5/12,14
+ (12, 14)는 다른 점에서 x가 멀리 떨어진 점 // (12, 14) is far from the others in x
+ 다섯 점은 한 덩어리가 되어 두 점만 있는 것처럼 직선이 정해짐 // The other five act like one cluster, so the line is decided by just two places
+ 직선은 거의 그 한 점이 정함(영향점) // That single point almost determines the line: it is influential
+ 3과 12 사이의 자료를 더 모으거나, 그 점을 넣은 결과와 뺀 결과를 함께 보고해야 함 // Collect data between 3 and 12, or report results both with and without it
= 상관과 원인 // Correlation and cause
C 도시의 병원 수와 범죄 수 사이의 r이 0.9입니다. “병원을 줄이면 범죄가 준다.”가 왜 잘못인지 설명하고, 원인을 알아내려면 무엇이 필요한지 쓰세요. // Across cities, the number of hospitals and of crimes have r = 0.9. Explain why “fewer hospitals would mean less crime” is wrong, and what is needed to establish cause.
+ 인구라는 숨은 변수가 둘 다 크게 함 // Population is a lurking variable that raises both
+ 인구 1000명당 수로 바꾸어 비교하면 관계가 약해질 수 있음 // Using rates per 1000 people, the relation may weaken
+ 관찰연구의 상관은 원인을 증명하지 못함 // Correlation in an observational study does not prove cause
+ 원인을 말하려면 무작위 배정 실험이 필요함 // A randomized experiment is needed for a causal claim
= 단위를 바꾸면 // Changing units
A 키(cm)로 몸무게(kg)를 예측하는 회귀직선이 ŷ = −90 + 0.9x이고 r = 0.8입니다. 키를 m로 바꾸면 기울기와 r이 어떻게 되는지 구하고, 키 1.70 m인 사람의 몸무게를 두 식으로 예측하세요. // A line predicts mass (kg) from height (cm): ŷ = −90 + 0.9x with r = 0.8. If height is in metres, find the new slope and r, and predict the mass at 1.70 m with both equations.
+ 1 m = 100 cm이므로 기울기 90 // 1 m = 100 cm, so the slope is 90
+ r은 단위가 없어 그대로 0.8 // r has no unit and stays 0.8
+ −90 + 0.9 × 170 = 63
+ −90 + 90 × 1.70 = 63 kg으로 같음 // −90 + 90 × 1.70 = 63 kg, the same
= 기울기의 추론 // Inference for the slope
T 무작위로 뽑은 27명의 자료에서 기울기는 1.8, 표준오차는 0.6입니다. 기울기가 0인지 검정하고 95% 신뢰구간을 구하세요. (자유도 25의 t* = 2.06) 기울기가 0이라는 것은 무슨 뜻인지도 쓰세요. // For a random sample of 27 people the slope is 1.8 with standard error 0.6. Test whether the slope is 0 and find a 95% confidence interval. (t* = 2.06 for 25 df) What would a slope of 0 mean?
+ 자유도 27 − 2 = 25, t = {1.8|0.6} = 3 // df 27 − 2 = 25, t = {1.8|0.6} = 3
+ 3 > 2.06이므로 H₀: β = 0을 기각 // 3 > 2.06, so reject H₀: β = 0
+ 1.8 ± 2.06 × 0.6에서 (0.56, 3.04) // 1.8 ± 2.06 × 0.6 gives (0.56, 3.04)
+ 0이면 x를 알아도 직선으로는 y를 예측하는 데 도움이 되지 않음 // A slope of 0 means x is no help in predicting y with a line
= 아이스커피와 기온 // Iced coffee and temperature
R 카페의 기록에서 기온 x(°C)와 하루에 팔린 아이스커피 y(잔)의 회귀직선은 ŷ = −20 + 6x, r = 0.98입니다. 기온은 10°C에서 32°C까지였습니다. // A café’s records give the regression line ŷ = −20 + 6x, r = 0.98, for iced coffees sold per day y against temperature x (°C). Temperatures ranged from 10°C to 32°C.
~ gr; -2,37,-25,205; J10,32|P6,-20; p12,60; p15,62; p18,95; p20,92; p22,120; p25,122; p27,150; p30,152; p31,175; x10; x20; x30; y100; y200
?A 25°C일 때 예측값을 구하고, 실제로 142잔이 팔린 날의 잔차를 구하세요. // Find the prediction for 25°C and the residual for a day when 142 were sold.
+ −20 + 6 × 25 = 130
+ 142 − 130 = 12
+ 예측보다 12잔 많음 // 12 more than predicted
?T 아이스커피 한 잔에 얼음 200 g이 듭니다. 내일 30°C일 때 준비할 얼음을 kg으로 정하되, 잔차의 표준편차가 10잔인 것을 써서 넉넉하게 정하세요. // Each iced coffee needs 200 g of ice. Tomorrow will be 30°C. Decide how many kg of ice to prepare, using the residual SD of 10 cups to allow a safety margin.
+ 예측 −20 + 6 × 30 = 160잔 // Prediction −20 + 6 × 30 = 160 cups
+ 표준편차의 2배를 더하면 160 + 2 × 10 = 180잔 // Add two SDs: 160 + 2 × 10 = 180 cups
+ 180 × 0.2 = 36 kg
+ 이러면 대부분의 날에 모자라지 않음 // This is enough on almost every such day
?C 겨울의 −5°C에 이 식을 쓰면 어떤 값이 나오는지 구하고, 무엇이 문제인지 설명하세요. // What does the equation give at −5°C in winter? Explain the problem.
+ −20 + 6 × (−5) = −50
+ 음수의 커피는 팔 수 없음 // A negative number of coffees is impossible
+ 자료의 범위(10~32°C) 밖에서는 관계가 달라질 수 있는 외삽 // This is extrapolation outside the data (10–32°C), where the relation may change
= 달리기 기록 // Running and training
R 학생 5명의 일주일 달리기 거리 x(km)와 5 km 기록 y(분)는 (5, 30), (10, 27), (15, 26), (20, 22), (25, 20)입니다. // For five students, weekly running distance x (km) and 5 km time y (minutes) are (5, 30), (10, 27), (15, 26), (20, 22), (25, 20).
~ gr; -2,29,-4,35; p5,30; p10,27; p15,26; p20,22; p25,20; x10; x20; y10; y20; y30
?A 두 평균을 구하고, 회귀직선 ŷ = 32.5 − 0.5x가 두 평균의 점을 지나는지 확인하세요. // Find both means, and check that the regression line ŷ = 32.5 − 0.5x passes through the point of means.
+ x의 평균 {75|5} = 15 // Mean of x: {75|5} = 15
+ y의 평균 {125|5} = 25 // Mean of y: {125|5} = 25
+ 32.5 − 0.5 × 15 = 25
?T 잔차의 제곱의 합을 구하고 r²을 구하세요. y의 편차 제곱의 합은 64입니다. // Find the sum of squared residuals and then r². The sum of squared deviations of y is 64.
+ 예측값 30, 27.5, 25, 22.5, 20 // Predictions 30, 27.5, 25, 22.5, 20
+ 잔차 0, −0.5, 1, −0.5, 0 // Residuals 0, −0.5, 1, −0.5, 0
+ 0 + 0.25 + 1 + 0.25 + 0 = 1.5
+ r² = 1 − {1.5|64} ≈ 0.977
?C “일주일에 60 km를 달리면 5 km를 2.5분에 뛴다”는 결론이 왜 잘못인지 두 가지로 설명하세요. // Give two reasons why “run 60 km a week and you will run 5 km in 2.5 minutes” is wrong.
+ 60 km는 자료의 범위 5~25 km를 한참 벗어남 // 60 km is far outside the data range of 5–25 km
+ 기록은 끝없이 줄지 않으므로 직선이 계속될 수 없음 // Times cannot keep falling for ever, so the line cannot continue
+ 관찰 자료라 거리가 기록을 줄인 원인인지도 알 수 없음 // The data are observational, so distance may not be the cause of faster times
`);
