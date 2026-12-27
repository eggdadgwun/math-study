/* 고2 공식의 유도 과정과 기원 이야기. 형식은 story-1.js 와 같음 */
(function (G) {
  const W = G.MS.whyText = G.MS.whyText || {};
  W.h2u1 = `
# a⁰ = 1, a⁻ⁿ, 분수 지수 // a⁰ = 1, negative and fractional powers
@ powers
> a^3 ÷ a = a^2,  a^2 ÷ a = a^1 :: 지수가 1 줄 때마다 a로 나눈다 // Each step down divides by a
> a^0 = a^1 ÷ a = a ÷ a = 1 :: 같은 규칙으로 한 칸 더 내려간다 // One more step by the same rule
> a^(−1) = a^0 ÷ a = 1 ÷ a = {1|a} :: 또 한 칸 // And another
> a^(−n) = {1|a^n} :: n칸 내려가면 a로 n번 나눈다 // n steps down divide by a n times
> (a^(1/2))^2 = a^(1/2 × 2) = a^1 = a :: 지수법칙 (a^m)^n = a^(mn) 이 계속 통하게 하려면 // If the law (a^m)^n = a^(mn) is to survive
> a^(1/2) = √(a) :: 제곱해서 a가 되는 양수이므로 // It is the positive number whose square is a
> (a^(1/n))^n = a → a^(1/n) = (a의 n제곱근) || (a^(1/n))^n = a → a^(1/n) = (the nth root of a) :: n제곱해서 a가 되는 양수 // The positive number whose nth power is a
> a^(m/n) = (a^(1/n))^m :: {m|n} = {1|n} × m 이므로 // Since {m|n} = {1|n} × m
& 페스트를 피해 고향에 간 대학생 // A student sent home by the plague
* 1665년 런던에 무서운 전염병 페스트가 퍼지자 대학이 문을 닫았어요. 스물두 살 학생 뉴턴도 시골집으로 돌아갔지요. 온라인 수업도 없던 시절, 뉴턴은 혼자 놀이처럼 수학을 했어요. // In 1665 the plague struck London and the university closed. Newton, a student of 22, went home to the countryside. With no online lessons, he did maths alone, almost as a game.
* 그 무렵 뉴턴은 궁금했어요. "2제곱, 3제곱이 되면 {1|2}제곱은 왜 안 돼?" 월리스가 쓰던 음수와 분수 지수를 마음껏 써 보았더니 규칙이 딱딱 맞았고, 거기서 이항정리를 분수까지 넓힌 큰 발견이 나왔어요. // He wondered: if there is a 2nd power and a 3rd, why not a {1|2} power? He played freely with the negative and fractional powers Wallis had used. Everything fitted, and out came his great extension of the binomial theorem.
* a⁰ = 1 은 누가 정한 억지가 아니에요. 계단을 규칙대로 내려오다 보니 도착한 곳이 1이었을 뿐! 수학의 약속은 대개 이렇게 "이어지게" 정해져요. // a⁰ = 1 is no arbitrary order. Walk down the stairs by the rule and you land on 1! Most agreements in maths are made to keep a pattern going.
# log M + log N = log MN // log M + log N = log MN
@ con:1
> x = log_a M,  y = log_a N :: 모르는 두 값에 이름을 붙인다 // Name the two values
> M = a^x,  N = a^y :: 로그의 뜻: a를 x제곱하면 M // Meaning of a log: a to the power x is M
> MN = a^x × a^y :: 두 식을 곱한다 // Multiply them
> MN = a^(x + y) :: 지수법칙: 곱하면 지수는 더한다 // Power law: exponents add
> log_a MN = x + y :: 다시 로그로 읽는다 // Read it as a log
> log_a MN = log_a M + log_a N :: 이름을 원래대로 돌려놓는다 // Put the names back
> {M|N} = {a^x|a^y} = a^(x − y) :: 나누면 지수는 뺀다 // Dividing subtracts exponents
> log_a {M|N} = log_a M - log_a N :: 그래서 나누기는 빼기 // So quotients subtract
> M^k = (a^x)^k = a^(kx) :: 거듭제곱하면 지수에 곱한다 // A power multiplies the exponent
> log_a M^k = k log_a M :: 그래서 지수가 앞으로 나온다 // So the power comes forward
& 20년 동안 곱셈을 없앤 성주 // The laird who spent 20 years killing multiplication
* 스코틀랜드 성의 주인 네이피어는 기계 병기를 구상하고 농사법을 연구하던 별난 사람이었어요. 이웃들은 네이피어가 검은 수탉을 데리고 다니는 마법사라고 수군거렸지요. // Napier, lord of a Scottish castle, was an odd fellow who dreamed up war machines and studied farming. Neighbours whispered that he was a wizard with a black rooster.
* 하인 중 누가 도둑인지 알아내려고 어두운 방에서 수탉을 쓰다듬게 했다는 이야기가 있어요. "범인이 만지면 운다!" 사실 수탉에는 검댕을 묻혀 두었고, 겁이 나 만지지 않은 도둑만 손이 깨끗했대요. // To find a thief among his servants, so the story goes, he sent each into a dark room to stroke the rooster, which would crow for the guilty. In truth it was covered in soot, and only the frightened thief came out with clean hands.
* 그가 20년을 바쳐 1614년에 발표한 로그는 진짜 마법이었어요. 곱셈이 덧셈으로! 그로부터 350년 동안 기술자들은 로그 눈금을 새긴 계산자를 들고 다녔고, 달에 간 우주인도 하나 챙겨 갔답니다. // Yet the logarithms he published in 1614 after 20 years were true magic: products became sums! For 350 years engineers carried slide rules marked with logs, and astronauts even took one to the Moon.
# 밑의 변환 log_a b = {log b|log a} // Change of base log_a b = {log b|log a}
> x = log_a b :: 구하고 싶은 값에 이름을 붙인다 // Name the value we want
> a^x = b :: 로그의 뜻으로 바꾼다 // Turn it into a power
> log a^x = log b :: 같은 두 수에 같은 밑의 로그를 씌워도 같다 // Equal numbers have equal logs in any one base
> x log a = log b :: 지수가 앞으로 나온다 // The power comes forward
> a ≠ 1 → log a ≠ 0 :: 나누어도 되는지 확인. 밑은 1이 아니므로 0이 아니다 // Check that dividing is legal: a base is not 1, so this is not 0
> x = {log b|log a} :: 양쪽을 log a로 나눈다 // Divide by log a
> log_a b = {log b|log a} :: x를 원래 이름으로 // Put the name back
& 15분의 침묵 // Fifteen minutes of silence
* 런던의 교수 브리그스는 네이피어의 책을 읽고 감동해 스코틀랜드까지 며칠 길을 마차로 달려갔어요. 둘이 만나자 15분 동안 아무 말 없이 서로 감탄하며 바라보기만 했다고 전해져요. // Briggs, a professor in London, was so moved by Napier’s book that he travelled for days by coach to Scotland. When they met, it is said, they gazed at each other in admiration for a quarter of an hour without a word.
* 브리그스가 말했어요. "밑을 10으로 하면 더 편하지 않을까요?" 네이피어도 같은 생각이었죠. 브리그스는 1624년에 3만 개나 되는 수의 로그를 소수 14자리까지 손으로 계산해 냈어요! // Would it not be handier in base 10, asked Briggs? Napier had thought so too. In 1624 Briggs published logs of 30,000 numbers to 14 decimal places, all by hand!
* 밑의 변환 공식 덕분에 이 표 한 권이면 어떤 밑이든 구할 수 있었어요. 지금 계산기에 log 버튼 하나만 있어도 충분한 까닭이지요. // Thanks to the change of base formula one book of tables served every base. That is why one log key on your calculator is enough.
# 지수함수는 왜 늘 (0, 1)을 지날까 // Why every y = a^x passes (0, 1)
@ con:0
> x = 0 → y = a^0 = 1 :: 어떤 양수 a라도 0제곱은 1 // Any positive a to the power 0 is 1
> (0, 1) :: 그래서 모든 지수함수가 이 점에 모인다 // So all exponential curves meet at this point
> a^(x + 1) = a × a^x :: 오른쪽으로 1칸 가면 높이가 a배 // One step right multiplies the height by a
> a > 1 → a × a^x > a^x :: 1보다 큰 수를 곱하면 커진다: 증가 // Times more than 1 is bigger: rising
> 0 < a < 1 → a × a^x < a^x :: 1보다 작은 양수를 곱하면 작아진다: 감소 // Times less than 1 is smaller: falling
> a^x > 0 :: 양수를 곱하거나 나누기만 하므로 늘 양수. x축에 닿지 않는다 // Only multiplying and dividing positives, so it never touches the x-axis
& 연못의 연꽃 수수께끼 // The riddle of the lily pond
* 연못에 연잎이 하루에 두 배씩 늘어나요. 30일째에 연못이 꽉 찼다면 절반이 찬 날은 며칠째일까요? 15일? 아니에요, 29일째! 지수함수는 마지막에 갑자기 폭발해요. // Lily pads on a pond double every day and cover it on day 30. On which day was it half covered? Day 15? No, day 29! An exponential seems to explode at the end.
* 전염병이 퍼질 때도 처음엔 "겨우 몇 명"이라 안심하다가 갑자기 늘어나 놀라죠. 그래서 의사들은 그래프를 보며 "몇 배씩 늘고 있나"를 가장 먼저 살펴요. // Epidemics are like this: just a few cases, nothing to fear, and suddenly a flood. So doctors first ask by what factor it is growing.
* 거꾸로 줄어드는 지수함수도 있어요. 화석이나 오래된 나무의 탄소가 5730년쯤마다 반으로 줄어드는 성질을 이용해 수만 년 전의 나이를 맞힌답니다. // Exponentials shrink too. Carbon-14 in old wood and bones halves about every 5730 years, and so we can tell ages of tens of thousands of years.
# log_a b = {1|log_b a} // log_a b = {1|log_b a}
> a^1 = a → log_a a = 1 :: 자기 자신이 되려면 1제곱 // To become itself, power 1
> a^0 = 1 → log_a 1 = 0 :: 1이 되려면 0제곱 // To become 1, power 0
> log_a b = {log_b b|log_b a} :: 밑의 변환 공식에서 새 밑을 b로 고른다 // Choose b as the new base in the change of base formula
> log_b b = 1 :: 첫 줄과 같은 까닭 // As in the first line
> log_a b = {1|log_b a} :: 위에 1을 넣는다 // Put 1 on top
> log_2 8 = 3,  log_8 2 = {1|3} :: 수로 확인: 2^3 = 8 이고 8^(1/3) = 2 // Check: 2^3 = 8 and 8^(1/3) = 2
& 가는 길과 오는 길 // There and back
* 언니가 보기에 동생은 세 살 어리고, 동생이 보기에 언니는 세 살 많아요. 같은 사이를 서로 다른 쪽에서 말한 것뿐이죠. 로그도 그래요. // To an elder sister the younger is three years younger; to the younger, she is three years older: one fact told from two sides. Logs do the same.
* 2에서 8로 가려면 3제곱, 8에서 2로 돌아오려면 {1|3}제곱. 갈 때 3이면 올 때는 {1|3}, 늘 역수예요. // From 2 to 8 you need the 3rd power; from 8 back to 2 the {1|3} power. There 3, back {1|3}: always reciprocals.
* 음악도 로그로 들려요. 소리의 진동수가 2배가 되면 귀는 "한 옥타브 위"라고 느끼죠. 우리 귀는 태어날 때부터 로그 계산기를 달고 있는 셈이에요! // Music too is heard in logs. Double the frequency and your ear says “one octave higher”. You were born with a logarithm calculator in your ears!`;

  W.h2u2 = `
# 180° = π라디안, l = rθ, S = {1|2}r²θ // 180° = π radians, l = rθ, S = {1|2}r²θ
@ con:0
> θ = {l|r} :: 각을 "호가 반지름의 몇 배인가"로 잰다. 이것이 라디안 // Measure an angle by how many radii long its arc is: radians
> 한 바퀴의 호 = 원의 둘레 = 2πr || arc of a full turn = circumference = 2πr :: 한 바퀴를 재 본다 // Measure a full turn
> 한 바퀴 = {2πr|r} = 2π || full turn = {2πr|r} = 2π :: 반지름이 약분되어 원의 크기와 상관없다 // The radius cancels, so the size of the circle does not matter
> 360° = 2π → 180° = π :: 반으로 나눈다 // Halve it
> l = rθ :: 첫 줄의 양쪽에 r을 곱한다 // Multiply the first line by r
> S : πr^2 = θ : 2π :: 넓이는 중심각에 정비례한다 // Area is proportional to the angle
> 2πS = πr^2 θ :: 비례식을 푼다 // Cross-multiply
> S = {1|2}r^2 θ :: 2π로 나눈다 // Divide by 2π
> S = {1|2}r × rθ = {1|2}rl :: rθ 자리에 l을 넣는다 // Put l for rθ
& 360은 어디서 왔을까 // Where does 360 come from?
* 왜 한 바퀴가 360°일까요? 약 4000년 전 바빌로니아 사람들이 60씩 묶어 세기를 좋아했고, 1년이 360일쯤이어서라고들 해요. 사람이 고른 수라는 뜻이죠. 외계인은 다른 수를 쓸지도 몰라요! // Why 360° in a turn? The Babylonians, some 4000 years ago, liked counting in 60s, and a year is about 360 days. So it is a human choice. Aliens may use something else!
* 하지만 라디안은 외계인도 똑같이 쓸 거예요. 원의 반지름으로 자기 호를 재는 것이라, 정할 것이 하나도 없으니까요. // But aliens would surely agree on radians: a circle’s own radius measures its own arc, so there is nothing to choose.
* 1714년 영국의 로저 코츠가 이 각이 자연스럽다는 것을 알아챘어요. 서른셋에 세상을 떠나자 뉴턴이 말했대요. "코츠가 살아 있었다면 우리가 무언가를 알게 되었을 텐데." 라디안이라는 이름은 1870년대에 생겼어요. // In 1714 Roger Cotes of England noticed how natural this unit is. When he died at 33, Newton said that had Cotes lived, we might have known something. The name radian came in the 1870s.
# sin²θ + cos²θ = 1 // sin²θ + cos²θ = 1
@ con:2
> P(x, y),  OP = 1 :: 반지름 1인 원 위의 점 // A point on the circle of radius 1
> cos θ = {x|1} = x,  sin θ = {y|1} = y :: 삼각함수의 정의 // The definitions
> x^2 + y^2 = 1^2 :: 피타고라스 정리 // Pythagoras’ theorem
> cos^2 θ + sin^2 θ = 1 :: x와 y를 바꾸어 쓴다 // Replace x and y
> tan θ = {y|x} = {sin θ|cos θ} :: 탄젠트의 정의 // The definition of tan
> {sin^2 θ|cos^2 θ} + {cos^2 θ|cos^2 θ} = {1|cos^2 θ} :: 둘째 공식의 양쪽을 cos²θ 로 나눈다 (cos θ ≠ 0) // Divide by cos²θ, when cos θ is not 0
> tan^2 θ + 1 = {1|cos^2 θ} :: 정리하면 셋째 공식 // And the third formula appears
& 번역하다 생긴 "만" // The bay born from a translation
* sin이라는 이름은 번역 실수에서 왔어요! 인도에서 "활시위"라는 뜻의 말 지바(jiva)를 아랍 학자들이 소리 나는 대로 jb라고 적었어요. // The name sine comes from a slip in translation! The Indian word jiva, “bowstring”, was written by Arabic scholars by its sound, as jb.
* 12세기 유럽의 번역가는 이것을 자이브(jaib), 곧 "옷의 품, 만"이라고 읽고 라틴어 sinus로 옮겼지요. 그래서 전 세계 학생이 "옷의 품"을 계산하게 됐답니다! // A European translator in the 12th century read it as jaib, “fold” or “bay”, and wrote the Latin sinus. So students all over the world now calculate folds of cloth!
* 1748년 오일러는 삼각비를 삼각형에서 꺼내 원 위의 함수로 만들었어요. 그 순간 sin² + cos² = 1 은 "원 위에 있다"는 말과 똑같은 뜻이 되었지요. // In 1748 Euler took these ratios out of triangles and made them functions on a circle. From then on sin² + cos² = 1 simply says: I am on the circle.
# 주기 {2π|b}, 최댓값 ∣a∣ + c // Period {2π|b}, maximum ∣a∣ + c
@ con:1
> sin(θ + 2π) = sin θ :: 한 바퀴 더 돌아도 같은 자리 // One more turn, same place
> sin bx,  θ = bx :: b > 0 일 때, 각이 x보다 b배 빨리 커진다 // For b > 0 the angle grows b times as fast as x
> bx + 2π = b(x + {2π|b}) :: b로 묶는다 // Take out b
> sin b(x + {2π|b}) = sin (bx + 2π) = sin bx :: 그래서 x가 {2π|b} 만 늘어도 같은 값 // So x need only grow by {2π|b}
> -1 ≤ sin bx ≤ 1 :: 반지름 1인 원의 높이이므로 // Heights on a circle of radius 1
> -∣a∣ ≤ a sin bx ≤ ∣a∣ :: a배로 늘린다. a가 음수여도 폭은 ∣a∣ // Stretch by a; even for negative a the width is ∣a∣
> -∣a∣ + c ≤ a sin bx + c ≤ ∣a∣ + c :: 전체를 c만큼 올린다 // Lift everything by c
& 모든 소리는 sin의 합창 // Every sound is a choir of sines
* 프랑스의 푸리에는 나폴레옹을 따라 이집트에 다녀온 뒤 더운 것을 어찌나 좋아하게 됐는지, 방을 뜨겁게 하고 옷을 겹겹이 입고 지냈대요. 연구 주제도 "열은 어떻게 퍼지나"였죠. // Fourier went to Egypt with Napoleon and came back so fond of heat that, it is said, he kept his rooms hot and wrapped himself in layers. His research topic? How heat spreads.
* 1822년 그는 깜짝 놀랄 주장을 했어요. "아무리 삐죽삐죽한 되풀이 무늬도 sin과 cos를 더해 만들 수 있다!" 위대한 수학자들도 처음엔 믿지 않았어요. // In 1822 he made a startling claim: any repeating pattern, however jagged, can be built by adding sines and cosines. Even great mathematicians doubted it at first.
* 지금 음악 앱과 사진 앱은 모두 이 생각으로 파일을 줄여요. 노래 한 곡은 수많은 sin의 합창! a는 소리의 크기, b는 음의 높이랍니다. // Music and photo apps now shrink files with his idea. A song is a choir of sines, where a is the loudness and b the pitch.
# 사인법칙 {a|sin A} = 2R // Law of sines {a|sin A} = 2R
@ sinelaw
> BD = 2R :: 외접원에서 B를 지나는 지름을 긋는다 // Draw the diameter of the circumcircle through B
> ∠BCD = 90° :: 반원에 대한 원주각은 직각 // An angle in a semicircle is a right angle
> ∠D = ∠A :: 같은 호 BC에 대한 원주각은 같다 (A가 예각일 때) // Angles on the same arc BC are equal, for acute A
> sin D = {BC|BD} = {a|2R} :: 직각삼각형 BCD에서 // In the right triangle BCD
> sin A = {a|2R} :: ∠A = ∠D 이므로 // Since ∠A = ∠D
> 2R sin A = a :: 양쪽에 2R을 곱한다 // Multiply by 2R
> {a|sin A} = 2R :: sin A로 나눈다 // Divide by sin A
> A > 90° → ∠D = 180° - A,  sin(180° - A) = sin A :: 둔각이면 사각형의 마주 보는 각. 그래도 sin은 같다 // For an obtuse A, D is the opposite angle of a cyclic quadrilateral, with the same sine
> A = 90° → a = 2R, sin A = 1 :: 직각이면 a가 지름 // For a right angle a is the diameter
> {a|sin A} = {b|sin B} = {c|sin C} = 2R :: B와 C에서도 똑같이 한다 // The same for B and C
& 별까지 자를 댈 수는 없으니 // No ruler reaches the stars
* 10세기 바그다드 근처의 천문학자들은 고민했어요. 별까지는 자를 댈 수 없고 잴 수 있는 건 각뿐! 그래서 각으로 길이를 알아내는 법칙이 필요했지요. // Astronomers around 10th-century Baghdad had a problem: no ruler reaches a star, and only angles can be measured. They needed a law to turn angles into lengths.
* 13세기 페르시아의 알투시는 이 지식을 한 권에 정리해 삼각법을 천문학에서 독립한 학문으로 만들었어요. 몽골의 왕을 설득해 커다란 천문대도 세웠답니다. // In the 13th century al-Tusi of Persia gathered it all into one book and made trigonometry a subject of its own. He even persuaded a Mongol ruler to build a great observatory.
* 지금도 산의 높이, 강의 폭, 배의 위치를 이 법칙으로 구해요. 두 곳에서 각만 재면 가 보지 않고도 거리가 나오니까요. // We still use it for mountains, rivers and ships: measure angles from two places and you know a distance without going there.
# 코사인법칙 a² = b² + c² − 2bc cos A // Law of cosines a² = b² + c² − 2bc cos A
@ coslaw
> CH ⊥ AB :: C에서 AB에 수선을 내려 직각삼각형 두 개로 만든다 // Drop a perpendicular from C to make two right triangles
> AH = b cos A,  CH = b sin A :: 직각삼각형 ACH에서 // In the right triangle ACH
> BH = AB - AH = c - b cos A :: AB의 길이는 c // AB has length c
> a^2 = CH^2 + BH^2 :: 직각삼각형 BCH에서 피타고라스 정리 // Pythagoras in the right triangle BCH
> = (b sin A)^2 + (c - b cos A)^2 :: 구한 길이를 넣는다 // Put in the lengths
> = b^2 sin^2 A + c^2 - 2bc cos A + b^2 cos^2 A :: 제곱을 펼친다 // Expand the squares
> = b^2(sin^2 A + cos^2 A) + c^2 - 2bc cos A :: b²이 있는 것끼리 묶는다 // Group the b² terms
> = b^2 × 1 + c^2 - 2bc cos A :: sin² + cos² = 1
> a^2 = b^2 + c^2 - 2bc cos A :: A = 90° 이면 cos A = 0, 피타고라스 정리가 된다 // For A = 90°, cos A = 0 and it is Pythagoras
& 파이를 16자리까지 구한 사나이 // The man who found 16 digits of pi
* 유클리드의 "원론"에는 이 법칙이 넓이의 말로 숨어 있었어요. "둔각의 맞은편 정사각형은 두 정사각형보다 이만큼 크다"처럼요. // The law was hidden in Euclid’s Elements in the language of areas: the square opposite an obtuse angle is larger than the other two squares by so much.
* 15세기 사마르칸트의 알카시가 바로 계산할 수 있는 꼴로 만들었어요. 그는 1424년에 원주율을 소수 16자리까지 구해 거의 200년 동안 세계 기록을 가졌던 계산의 달인이에요. // Al-Kashi of 15th-century Samarkand gave it a form ready for calculation. A master of computing, he found 16 decimals of pi in 1424, a world record for well over a century.
* 그래서 프랑스 학생들은 지금도 이것을 "알카시의 정리"라고 불러요. 여러분의 휴대폰 GPS도 거리와 각을 오가며 이런 계산을 쉬지 않고 해요. // French students still call it al-Kashi’s theorem. And the GPS in your phone keeps doing such sums, going between lengths and angles.
# tan의 주기는 π // tan has period π
@ tanperiod
> P(x, y) → P′(-x, -y) :: 반 바퀴(π) 돌면 원점의 맞은편으로 간다 // Half a turn takes you to the opposite side of the origin
> tan(θ + π) = {−y|−x} :: 탄젠트는 세로 ÷ 가로 // tan is up ÷ across
> = {y|x} = tan θ :: 두 −가 약분된다 // The two minus signs cancel
> sin(θ + π) = -y = -sin θ :: sin은 부호가 바뀌므로 반 바퀴로는 안 되고 한 바퀴가 필요하다 // sin changes sign, so it needs a whole turn
> bx + π = b(x + {π|b}) :: tan bx 에서 각이 π 늘어나려면 (b > 0) // For tan bx, to grow the angle by π, with b > 0
> tan b(x + {π|b}) = tan bx :: x는 {π|b} 만 늘면 된다 // x need only grow by {π|b}
> 주기 = {π|∣b∣} || period = {π|∣b∣} :: b가 음수여도 길이는 양수 // A period is positive even when b is negative
& 피라미드의 그림자 // The shadow of the pyramid
* 막대 하나를 세우고 그림자를 재면 해의 높이를 알 수 있어요. 막대 ÷ 그림자가 바로 탄젠트! 옛 아랍 학자들은 기도 시간을 정하려고 그림자 표를 정성껏 만들었어요. // Stand a stick up, measure its shadow, and you know how high the Sun is: stick ÷ shadow is the tangent! Arabic scholars once made careful shadow tables to fix the hours of prayer.
* 탄젠트는 라틴어로 "닿는"이라는 뜻이에요. 반지름 1인 원에 살짝 닿는 접선을 세우면, 각이 만드는 직선이 그 접선을 자르는 높이가 tan θ 거든요. // Tangent is Latin for “touching”. Stand up a line touching the circle of radius 1; the arm of the angle cuts it at height tan θ.
* 탄젠트는 직선의 기울기예요. 직선은 반 바퀴만 돌려도 자기 자신이 되니 주기가 π! 연필을 빙글 돌려 보면 바로 알 수 있어요. // And tan is the slope of a line. A line lands on itself after just half a turn, so the period is π. Spin a pencil and see!`;

  W.h2u3 = `
# 등차수열 aₙ = a + (n − 1)d // Arithmetic sequence aₙ = a + (n − 1)d
@ con:0
> a₁ = a :: 첫째항. 아직 아무것도 더하지 않았다 // The first term: nothing added yet
> a₂ = a + d :: d를 한 번 // d once
> a₃ = a₂ + d = a + 2d :: d를 두 번 // Twice
> a₄ = a₃ + d = a + 3d :: d를 세 번. 번호보다 늘 하나 적다 // Three times: always one fewer than the position
> aₙ = a + (n - 1)d :: n번째는 n − 1번 더한다 // The nth has had d added n − 1 times
> aₙ₊₁ - aₙ = (a + nd) - (a + (n - 1)d) = d :: 확인: 어디서나 차이가 d // Check: the gap is d everywhere
> b - a = c - b :: 이어진 세 수 a, b, c의 차이가 같다 // For three in a row the gaps are equal
> 2b = a + c :: b를 모으면 가운데는 양 끝의 평균 // Collect b: the middle is the average
& 3600년 된 빵 나누기 // Sharing bread 3600 years ago
* 이집트의 린드 파피루스에는 이런 문제가 있어요. "빵 100개를 다섯 사람에게 등차수열로 나누되, 많이 받는 세 사람의 합의 {1|7} 이 적게 받는 두 사람의 합과 같게 하라." 3600년 전 숙제예요! // Egypt’s Rhind Papyrus asks: share 100 loaves among five men in arithmetic sequence so that {1|7} of the sum of the largest three equals the sum of the smallest two. That is homework from 3600 years ago!
* 답은 한 사람마다 9와 {1|6} 개씩 차이가 나요. 계산기도 종이도 귀하던 때 서기들은 이런 문제로 훈련받았어요. // The answer: each gets 9 and {1|6} loaves more than the one before. Scribes trained on such puzzles when papyrus itself was precious.
* 파피루스를 베껴 쓴 서기 아메스는 첫머리에 멋지게 적었어요. "모든 것을 아는 지식으로 들어가는 문." 여러분 수학책 표지에도 어울리는 말이죠? // The scribe Ahmes, who copied it, opened with a promise of knowledge of all things and every secret. Would that not suit the cover of your maths book?
# 등차수열의 합 {n(a + l)|2} // Arithmetic sum {n(a + l)|2}
@ stairs
> S = a + (a + d) + … + (l - d) + l :: 앞에서부터 쓴다. l은 끝항 // Write it forwards; l is the last term
> S = l + (l - d) + … + (a + d) + a :: 같은 합을 뒤에서부터 쓴다 // The same sum backwards
> 2S = (a + l) + (a + d + l - d) + … + (l + a) :: 위아래를 짝지어 더한다 // Add in pairs, top and bottom
> 2S = (a + l) + (a + l) + … + (a + l) :: d와 −d가 지워져 짝마다 똑같다 // d and −d cancel, so every pair is the same
> 2S = n(a + l) :: 짝이 n개 // There are n pairs
> S = {n(a + l)|2} :: 2로 나눈다 // Halve it
> S = {n(a + a + (n − 1)d)|2} :: 끝항 l = a + (n − 1)d 를 넣는다 // Put in the last term
> S = {n(2a + (n − 1)d)|2} :: 끝항을 몰라도 되는 꼴 // A form without the last term
& 선생님을 놀라게 한 소년 // The boy who startled his teacher
* 1780년대 독일의 한 교실. 선생님이 조용히 쉬고 싶어서 긴 덧셈을 냈어요. "1부터 100까지 더해라!" 그런데 금방 한 아이가 석판을 내려놓았죠. 답은 5050. 어린 가우스였어요. // A classroom in Germany in the 1780s. Wanting some peace, the teacher set a long sum: add 1 to 100! Almost at once a boy put down his slate with 5050 on it. It was young Gauss.
* "1과 100, 2와 99, 3과 98… 짝마다 101이고 짝은 50개예요." 세월이 흐르며 이야기가 부풀려졌을 수도 있지만, 생각은 진짜 보석이죠. // 1 and 100, 2 and 99, 3 and 98… each pair makes 101, and there are 50 pairs. The story may have grown in the telling, but the idea is a real gem.
* 벽돌공의 아들이었던 가우스는 뒤에 "수학의 왕"이라고 불렸어요. 여러분도 줄 선 수를 보면 양 끝부터 짝지어 보세요! // The son of a labouring man, Gauss came to be called the prince of mathematicians. When you see numbers in a line, try pairing the ends!
# 등비수열의 합 {a(rⁿ − 1)|r − 1} // Geometric sum {a(rⁿ − 1)|r − 1}
@ con:1
> S = a + ar + ar^2 + … + ar^(n − 1) :: 그대로 쓴다 // Write it out
> rS = ar + ar^2 + … + ar^(n − 1) + ar^n :: r을 곱하면 모두 한 칸씩 밀린다 // Times r, everything shifts one place
> rS - S = ar^n - a :: 빼면 가운데가 모두 지워지고 맨 뒤와 맨 앞만 남는다 // Subtract: the middle vanishes, leaving the last and the first
> (r - 1)S = a(r^n − 1) :: 왼쪽은 S로, 오른쪽은 a로 묶는다 // Take out S on the left and a on the right
> S = {a(r^n − 1)|r − 1} :: r ≠ 1 이면 r − 1 로 나눌 수 있다 // If r ≠ 1, divide by r − 1
> r = 1 → S = a + a + … + a = na :: r = 1 이면 같은 수를 n번 더할 뿐 // With r = 1 it is just a added n times
& 세인트아이브스로 가는 길 // Going to St Ives
* 옛 영국 노래에 이런 수수께끼가 있어요. "세인트아이브스로 가는 길에 일곱 부인을 거느린 남자를 만났네. 부인마다 자루 일곱, 자루마다 고양이 일곱, 고양이마다 새끼 일곱…" 7, 49, 343, 2401! // An old English rhyme goes: on the way to St Ives I met a man with seven wives, each with seven sacks, each with seven cats, each with seven kits… 7, 49, 343, 2401!
* 놀랍게도 3600년 전 이집트 파피루스에도 똑같은 놀이가 있어요. 집 일곱 채, 고양이 일곱 마리씩, 쥐 일곱 마리씩… 모두 더해 19607. 사람들은 옛날부터 7배씩 늘어나는 이야기를 좋아했나 봐요. // Astonishingly, an Egyptian papyrus of 3600 years ago plays the same game: seven houses, seven cats each, seven mice each… adding to 19607. People have always loved such tales.
* 유클리드도 "원론" 9권에서 이 합을 증명했어요. 지금은 은행의 적금, 약이 몸에 쌓이는 양, 튀어 오르는 공까지 모두 이 공식으로 계산해요. // Euclid proved this sum in Book IX. Today it handles savings, medicine building up in the body, and bouncing balls.
# Σk = {n(n + 1)|2}, Σk² = {n(n + 1)(2n + 1)|6} // Σk and Σk²
@ con:2
> Σk = 1 + 2 + … + n = {n(1 + n)|2} :: 첫째항 1, 끝항 n인 등차수열의 합 // An arithmetic sum from 1 to n
> (k + 1)^3 = k^3 + 3k^2 + 3k + 1 :: 이제 제곱의 합. 세제곱을 펼치는 것에서 시작한다 // Now the squares: begin by expanding a cube
> (k + 1)^3 - k^3 = 3k^2 + 3k + 1 :: k³을 왼쪽으로 옮긴다 // Move k³ to the left
> (2^3 - 1^3) + (3^3 - 2^3) + … + ((n + 1)^3 - n^3) :: k = 1, 2, …, n 을 넣어 왼쪽을 모두 더한다 // Put in k = 1, 2, …, n and add the left sides
> = (n + 1)^3 - 1 :: 이웃끼리 지워지고 양 끝만 남는다 // Neighbours cancel; only the ends stay
> (n + 1)^3 - 1 = 3Σk^2 + 3Σk + n :: 오른쪽도 더한다. 상수 1은 n번 // Add the right sides; the 1 comes n times
> 3Σk^2 = (n + 1)^3 - 1 - n - {3n(n + 1)|2} :: Σk² 만 남기고 옮긴다 // Leave only Σk²
> = (n + 1)^3 - (n + 1) - {3n(n + 1)|2} :: −1 − n = −(n + 1)
> = (n + 1)((n + 1)^2 - 1 - {3n|2}) :: n + 1 로 묶는다 // Take out n + 1
> = (n + 1)(n^2 + 2n - {3n|2}) = (n + 1)(n^2 + {n|2}) :: 괄호 안을 정리한다 // Tidy the bracket
> = {n(n + 1)(2n + 1)|2} :: n^2 + {n|2} = {n(2n + 1)|2}
> Σk^2 = {n(n + 1)(2n + 1)|6} :: 3으로 나눈다 // Divide by 3
& 대포알 쌓기 // Stacking cannonballs
* 아르키메데스는 나선이 둘러싼 넓이를 구하다 제곱의 합이 필요했어요. 미적분이 나오기 1900년 전에 이미 얇은 조각을 모아 넓이를 구한 거예요! // Archimedes needed sums of squares to find the area inside a spiral. He was adding thin slices to find areas 1900 years before calculus!
* 네모난 피라미드로 쌓은 대포알의 개수가 바로 1 + 4 + 9 + … 예요. 배의 갑판에 쌓인 대포알을 빨리 세려고 이 공식이 쓰였지요. 과일 가게의 오렌지도 똑같이 셀 수 있어요. // Cannonballs piled in a square pyramid number 1 + 4 + 9 + … and this formula counted them on ships’ decks. It works for oranges on a market stall too.
* 재미있는 사실! 이렇게 쌓은 수가 다시 제곱수가 되는 것은 (1개일 때를 빼면) 24층, 4900개 = 70² 단 하나뿐이에요. 이걸 증명하는 데 1918년까지 걸렸답니다. // A curiosity: such a pile is itself a square number, apart from a single ball, only once: 24 layers, 4900 = 70². Proving that took until 1918.
# 수학적 귀납법 // Mathematical induction
@ domino
> P(1)이 참 || P(1) is true :: 첫 도미노를 직접 밀어 확인한다. P(n)은 "n일 때 성립한다" // Push the first domino yourself. P(n) means “it holds for n”
> P(k)가 참 → P(k + 1)도 참 || P(k) true → P(k + 1) true :: 어떤 도미노든 쓰러지면 다음을 쓰러뜨린다 // Any falling domino knocks over the next
> P(1) → P(2) :: 둘째 줄에 k = 1 을 넣는다 // Use the second line with k = 1
> P(2) → P(3) :: k = 2
> P(3) → P(4) → … :: 끝없이 이어진다 // And on without end
> 모든 자연수 n에서 P(n)이 참 || P(n) is true for every natural number n :: 어떤 번호라도 언젠가 차례가 온다 // Every number’s turn comes some day
& 끝없는 사다리를 오르는 법 // How to climb an endless ladder
* 끝없이 높은 사다리를 끝까지 오를 수 있다는 걸 어떻게 보일까요? ① 첫 칸에 올라설 수 있다. ② 어느 칸에 있든 다음 칸으로 갈 수 있다. 그럼 어떤 칸이든 갈 수 있죠! // How do you show that you can climb an endless ladder? One: you can get on the first rung. Two: from any rung you can reach the next. Then no rung is out of reach!
* 1654년 파스칼은 수의 삼각형의 성질을 증명하면서 이 방법을 또렷하게 썼어요. 그는 열여섯에 기하 논문을 쓰고, 세무 공무원인 아버지를 도우려고 열아홉에 계산기를 만든 천재예요. // In 1654 Pascal used it clearly while proving facts about his triangle of numbers. He was the prodigy who wrote on geometry at 16 and at 19 began a calculating machine to help his father, a tax official.
* "귀납법"이라는 이름은 사실 조금 이상해요. 예를 모아 짐작하는 것이 귀납인데, 이 방법은 한 치의 틈도 없는 완전한 증명이거든요. 이름만 귀납, 알맹이는 연역! // The name “induction” is a little odd. Induction usually means guessing from examples, yet this is a watertight proof. Induction in name, deduction in fact!
# 등비수열 aₙ = ar^(n − 1), b² = ac // Geometric sequence aₙ = ar^(n − 1), b² = ac
@ con:1
> a₁ = a :: 아직 아무것도 곱하지 않았다 // Nothing multiplied yet
> a₂ = a × r = ar :: r을 한 번 // r once
> a₃ = ar × r = ar^2 :: 두 번 // Twice
> a₄ = ar^2 × r = ar^3 :: 세 번. 번호보다 하나 적다 // Three times: one fewer than the position
> aₙ = ar^(n − 1) :: n번째는 n − 1번 곱한다 // The nth has been multiplied n − 1 times
> {b|a} = {c|b} :: 이어진 세 수의 비가 같다 // Three in a row have equal ratios
> b × b = a × c :: 양쪽에 ab를 곱한다 // Multiply both sides by ab
> b^2 = ac :: 가운데의 제곱은 양 끝의 곱 // The middle squared is the product of the ends
& 피아노 속의 등비수열 // The geometric sequence inside a piano
* 피아노의 라(A)는 1초에 440번 떨려요. 한 옥타브 위의 라는 880번, 정확히 2배! 그 사이에 반음이 12개 있지요. // The A on a piano vibrates 440 times a second; the A one octave up, 880, exactly double. Between them lie 12 semitones.
* 반음마다 똑같은 수를 곱해 12번 만에 2배가 되게 하려면? 2의 {1|12} 제곱, 약 1.0595. 피아노는 공비가 1.0595인 등비수열이에요! // To reach double in 12 equal multiplications, use 2 to the {1|12}, about 1.0595. A piano is a geometric sequence with that ratio!
* 이 조율법을 정확히 계산한 사람은 16세기 명나라의 왕자 주재육이에요. 왕자 자리를 마다하고 음악과 수학에 빠져, 커다란 주판으로 2의 12제곱근을 소수 24자리까지 구했대요. // It was worked out exactly by Zhu Zaiyu, a 16th-century Ming prince. He gave up his title for music and maths, and with a huge abacus he found the twelfth root of 2 to some 24 decimals.
# Σ를 나누고 꺼내는 규칙 // Splitting Σ
> Σ(3k + 2) = (3 × 1 + 2) + (3 × 2 + 2) + … + (3 × n + 2) :: k에 1부터 n까지 넣어 풀어 쓴다 // Write it out for k = 1 to n
> = (3 × 1 + 3 × 2 + … + 3 × n) + (2 + 2 + … + 2) :: 더하는 순서는 바꾸어도 된다. 끼리끼리 모은다 // Order does not matter, so group them
> = 3(1 + 2 + … + n) + (2 + 2 + … + 2) :: 앞의 괄호에서 3을 꺼낸다 // Take 3 out of the first bracket
> = 3Σk + 2n :: 뒤의 2는 모두 n개 // There are n twos
> 1 × 1 + 2 × 2 = 5,  (1 + 2)(1 + 2) = 9 :: 곱은 이렇게 나눌 수 없다. 수로 확인! // Products do not split: check with numbers
& 게으름이 만든 기호 // A symbol made by laziness
* 오일러는 평생 책과 논문을 800편 넘게 썼어요. 매번 "1부터 n까지 차례로 넣어 모두 더한 것"이라고 쓰다간 손목이 남아나지 않았겠죠? // Euler wrote more than 800 books and papers. Writing “put in 1 to n and add everything” each time would have ruined his wrist.
* 1755년 그는 그리스 문자 Σ를 골랐어요. 라틴어 summa(합)의 첫 글자 S에 해당하는 글자예요. 나중에 배울 적분 기호 ∫ 도 summa의 S를 길게 늘인 것이니 둘은 형제랍니다. // In 1755 he chose the Greek letter Σ, their S, for the Latin summa, sum. The integral sign ∫ is a stretched S from the same word, so the two are brothers.
* 말년에 눈이 거의 보이지 않게 된 뒤에도 오일러는 머릿속으로 계산하고 조수에게 받아 적게 해서, 오히려 더 많은 논문을 썼어요. 좋은 기호는 머릿속도 가볍게 해 줘요. // Even after he went almost blind he calculated in his head, dictated to assistants, and wrote more than ever. Good symbols lighten the mind as well.`;

  W.h2u4 = `
# 극한 lim f(x) = L 의 뜻 // What lim f(x) = L means
@ con:0
> x → a,  x ≠ a :: x를 a에 한없이 가까이. 그러나 a는 아니다 // Bring x ever closer to a, but never a itself
> ∣f(x) - L∣ :: f(x)와 L이 얼마나 떨어져 있는지 잰다 // Measure how far f(x) is from L
> 틈을 0.1보다 작게? → x를 a에 이만큼 가까이 || gap under 0.1? → take x this close to a :: 친구가 허락하는 틈을 정하면, 나는 x의 거리를 찾아 준다 // A friend sets the gap allowed; I find how close x must be
> 틈을 0.001보다 작게? → x를 더 가까이 || gap under 0.001? → take x closer still :: 더 까다롭게 굴어도 언제나 찾을 수 있다 // However fussy the friend, I can always do it
> 어떤 틈이라도 된다 → lim f(x) = L || any gap can be met → lim f(x) = L :: 이것이 극한의 정확한 뜻 // That is the exact meaning of a limit
> 2x + 1, x → 3: ∣2x + 1 - 7∣ = 2∣x - 3∣ :: 보기: 틈이 x의 거리의 2배 // Example: the gap is twice the distance of x from 3
> 2∣x - 3∣ < 0.1 ← ∣x - 3∣ < 0.05 :: 0.1을 원하면 0.05보다 가까이 가면 된다 // For 0.1, go closer than 0.05
& 아킬레스와 거북 // Achilles and the tortoise
* 2400년 전 제논이 말했어요. "가장 빠른 아킬레스도 앞서 출발한 거북을 못 따라잡는다. 거북이 있던 곳에 도착하면 거북은 조금 더 가 있으니까!" 틀린 말 같은데 어디가 틀렸는지 아무도 시원하게 답하지 못했어요. // 2400 years ago Zeno said: swift Achilles can never catch a tortoise with a head start, for whenever he reaches where it was, it has moved on a little! It sounds wrong, but nobody could quite say why.
* 뉴턴과 라이프니츠도 "아주 작지만 0은 아닌 수"로 미적분을 만들어 놓고 정작 그게 뭔지는 흐릿했지요. 답은 맞는데 설명은 이상한 이상한 시절! // Newton and Leibniz built calculus on “tiny but not zero” numbers and were hazy about what they were. A strange age: right answers, odd explanations!
* 1821년 코시가, 그리고 바이어슈트라스가 "얼마나 가까이 원하는데? 말만 해!"라는 놀이로 바꾸어 단단히 다졌어요. 바이어슈트라스는 시골 학교에서 체육과 글씨까지 가르치며 밤에 연구하던 선생님이었답니다. // In 1821 Cauchy, and later Weierstrass, turned it into a game: how close do you want? Just say! Weierstrass had been a country schoolteacher who also taught gymnastics and handwriting and did research at night.
# {0|0} 꼴에서 약분해도 되는 까닭 // Why we may cancel in {0|0}
> {x^2 − 1|x − 1} :: x = 1 을 넣으면 {0|0}. 값이 없다 // Put x = 1 and you get {0|0}: no value
> x^2 - 1 = (x - 1)(x + 1) :: 분자를 인수분해한다 // Factor the top
> {(x − 1)(x + 1)|x − 1} :: 위아래에 같은 x − 1 이 있다 // The same x − 1 above and below
> x → 1 이면 x ≠ 1 → x - 1 ≠ 0 || as x → 1, x ≠ 1 → x - 1 ≠ 0 :: 0이 아니므로 나누어도 된다. 여기가 핵심! // Not 0, so dividing is legal. This is the key!
> {x^2 − 1|x − 1} = x + 1 (x ≠ 1) :: 1만 빼면 직선과 똑같다. 구멍이 하나 있을 뿐 // Apart from 1 it is a straight line with one hole
> x → 1 → x + 1 → 2 :: 구멍의 높이가 극한값 // The height of the hole is the limit
& 죽은 양의 유령 // Ghosts of departed quantities
* 1734년 버클리 주교가 미적분을 비꼬는 책을 냈어요. "처음엔 0이 아니라며 나누고, 나중엔 0이라며 버린다. 이것은 죽은 양의 유령인가?" 뼈아픈 말이었죠. // In 1734 Bishop Berkeley published a book mocking calculus. First you divide, saying it is not zero; then you drop it, saying it is. Are these the ghosts of departed quantities? That stung.
* 수학자들은 화가 났지만 반박을 못 했어요. 정말로 설명이 허술했거든요. 이 비판 덕분에 거의 100년에 걸쳐 극한이라는 튼튼한 기초가 세워졌어요. // Mathematicians were cross but could not answer, for the explanation really was weak. Thanks to his criticism the firm foundation of limits was built over the next hundred years.
* 답은 이거예요. "x는 끝까지 1이 아니다. 우리는 1에 도착한 값이 아니라 가고 있는 곳을 물었을 뿐이다." 유령은 사라졌답니다. 버클리의 이름은 미국의 대학 도시 버클리에 남아 있어요. // The answer: x is never 1. We ask where it is heading, not where it lands. The ghosts are gone, and the bishop’s name lives on in the university city of Berkeley, California.
# 연속과 사잇값 정리 // Continuity and in-between values
@ con:1
> lim (x→a) f(x) = f(a) :: 가고 있던 곳에 정말로 도착한다: 연속 // Where it was heading is where it is: continuous
> f(a) < 0 < f(b) :: 왼쪽 끝은 x축 아래, 오른쪽 끝은 위 // The left end is below the axis, the right end above
> m = {a + b|2} :: 가운데를 본다 // Look at the middle
> f(m) = 0 → 찾았다! || f(m) = 0 → found! :: 운이 좋으면 끝 // If lucky, done
> f(m) < 0 → [m, b],  f(m) > 0 → [a, m] :: 아니면 양 끝의 부호가 다른 반쪽을 고른다 // Otherwise keep the half whose ends have different signs
> 구간의 길이: {b − a|2}, {b − a|4}, {b − a|8}, … → 0 || length: {b − a|2}, {b − a|4}, {b − a|8}, … → 0 :: 되풀이하면 한 점 c로 줄어든다 // Repeating shrinks it to one point c
> f(c) ≤ 0, f(c) ≥ 0 → f(c) = 0 :: 연속이므로 음수 쪽과 양수 쪽의 극한이 모두 f(c) // By continuity both the negative and the positive side tend to f(c)
& 당연한 것을 증명한 신부님 // The priest who proved the obvious
* 프라하의 신부이자 교수였던 볼차노는 1817년에 이상한 논문을 냈어요. "아래에서 위로 이어진 선은 가운데를 지난다"를 증명한 거예요. 사람들은 "그걸 왜 증명해?"라고 했죠. // In 1817 Bolzano, a priest and professor in Prague, published a strange paper proving that an unbroken line from below to above crosses the middle. Why prove that? people asked.
* 볼차노의 대답은 이래요. "당연해 보이는 것과 증명한 것은 다르다." 전쟁에 반대하는 말을 해서 교수 자리에서 쫓겨났고, 그의 연구는 수십 년 뒤에야 빛을 봤어요. // Bolzano’s answer: seeming obvious is not the same as being proved. He lost his post for speaking against war, and his work was noticed only decades later.
* 이 정리로 재미있는 것도 증명돼요. 지금 이 순간 적도 위에는 정확히 반대편과 기온이 똑같은 곳이 반드시 있어요! 네 다리 의자도 바닥이 매끄럽게 울퉁불퉁하면 돌리다 보면 흔들리지 않는 자리가 있고요. // It proves fun things. At this moment there is a place on the equator with exactly the same temperature as the point opposite! And a wobbly square table on smoothly uneven ground can be turned until it stands still.
# {∞|∞} 꼴은 최고차항만 남는다 // In {∞|∞} only the top powers matter
> {6x^2 + x|2x^2 − 5} :: 위도 아래도 끝없이 커져서 그냥은 알 수 없다 // Top and bottom both grow for ever, so we cannot tell yet
> 위아래를 x^2 으로 나눈다 || divide top and bottom by x^2 :: 분수는 위아래를 같은 수로 나누어도 그대로 // A fraction stays the same
> {6x^2|x^2} + {x|x^2} = 6 + {1|x} :: 분자 // The top
> {2x^2|x^2} - {5|x^2} = 2 - {5|x^2} :: 분모 // The bottom
> x → ∞: {1|x} → 0,  {5|x^2} → 0 :: 분모가 커지면 분수는 0으로 // Fractions fade as their bottoms grow
> {6 + 0|2 − 0} = 3 :: 남은 것은 최고차항의 계수뿐 // Only the leading coefficients survive
& 무한 호텔의 빈방 // Rooms at the infinite hotel
* 수학자 힐베르트는 방이 끝없이 많은 호텔을 상상했어요. 방이 다 찼는데 손님이 한 명 더 왔네요. 주인은 말해요. "모두 옆방으로 한 칸씩 옮겨 주세요!" 1호실이 비었답니다. // The mathematician Hilbert imagined a hotel with endless rooms. Every room is full when one more guest arrives. Everyone please move one room along, says the owner, and room 1 is free.
* 무한에서는 1명이 늘어도, 100명이 늘어도 티가 안 나요. x² 옆의 x가 보이지 않는 까닭도 비슷하지요. // At infinity one more, or a hundred more, makes no difference, much as a lone x disappears beside x².
* 무한대 기호 ∞ 는 1655년 월리스가 썼어요. 왜 이 모양인지는 말하지 않았는데, 로마 숫자 1000을 쓰던 글자에서 왔다는 추측이 있어요. 누운 8이 아니랍니다! // The sign ∞ is from Wallis in 1655. He never said why, though some guess that it came from an old Roman sign for 1000. It is not a sleeping 8!`;

  W.h2u5 = `
# f′(a) = lim {f(a + h) − f(a)|h} // f′(a) = lim {f(a + h) − f(a)|h}
@ secant
> P(a, f(a)) :: 기울기를 알고 싶은 점. 하지만 점 하나로는 기울기를 못 잰다 // The point whose slope we want, but one point has no slope
> Q(a + h, f(a + h)) :: 그래서 h만큼 떨어진 곳에 친구 점을 하나 둔다 // So put a helper point h away
> 가로 = (a + h) - a = h || across = (a + h) - a = h :: 두 점의 가로 차이 // The horizontal gap
> 세로 = f(a + h) - f(a) || up = f(a + h) - f(a) :: 두 점의 세로 차이 // The vertical gap
> PQ의 기울기 = {f(a + h) − f(a)|h} || slope of PQ = {f(a + h) − f(a)|h} :: 세로 ÷ 가로: 평균변화율 // Up ÷ across: the average rate
> h → 0 :: 친구 점을 P 쪽으로 살살 당긴다. h는 0이 아니므로 나누어도 된다 // Slide the helper towards P; h is never 0, so dividing is fine
> lim (h→0) {f(a + h) − f(a)|h} = f′(a) :: 직선 PQ가 접선이 되고, 그 기울기가 미분계수 // PQ becomes the tangent, and its slope is the derivative
& 누가 먼저인가! // Who was first?
* 1660년대 뉴턴은 떨어지는 사과와 달의 운동을 계산하려고 "순간의 속도"를 구하는 법을 만들었어요. 그런데 발표는 안 하고 서랍에 넣어 두었지요. // In the 1660s Newton invented a way to find speeds at an instant, to work out the motion of apples and moons. But he kept it in a drawer.
* 1684년 독일의 라이프니츠가 비슷한 방법을 먼저 발표했어요. "내 것을 훔쳤다!" "아니다!" 두 나라가 100년 가까이 싸웠고, 자존심 때문에 불편한 뉴턴 기호를 고집한 영국 수학은 한참 뒤처졌대요. // In 1684 Leibniz of Germany published a similar method first. You stole it! No, I did not! The quarrel ran on for generations, and British maths, proudly sticking to Newton’s awkward notation, fell behind.
* 지금은 두 사람이 따로따로 발견했다고 봐요. 여러분이 쓰는 dy/dx는 라이프니츠, f′은 라그랑주, 위에 점을 찍는 것은 뉴턴의 기호예요. 싸움은 끝났고 모두 함께 쓰는 중! // Today we say both found it independently. dy/dx is Leibniz’s, f′ Lagrange’s, and the dot on top Newton’s. The war is over and we use them all!
# (x^n)′ = n x^(n−1) // (x^n)′ = n x^(n−1)
@ growsq
> (x + h)^2 = x^2 + 2xh + h^2 :: n = 2 부터. 한 변이 h 자란 정사각형 // Start with n = 2: a square whose side grew by h
> (x + h)^2 - x^2 = 2xh + h^2 :: 자란 만큼만 남긴다 // Keep only the growth
> {2xh + h^2|h} = 2x + h :: h로 나눈다 // Divide by h
> h → 0 → 2x :: 그래서 (x²)′ = 2x // So (x²)′ = 2x
> (x + h)^n = (x + h)(x + h)…(x + h) :: 이제 n개의 괄호. 괄호마다 x나 h를 하나씩 고른다 // Now n brackets: pick x or h from each
> 모두 x: x^n || all x: x^n :: 고르는 방법 1가지 // One way
> h를 딱 한 번: nx^(n − 1)h || h exactly once: nx^(n − 1)h :: 어느 괄호에서 고를지 n가지 // n choices of bracket
> h를 두 번 이상: h^2 × (…) || h twice or more: h^2 × (…) :: h²으로 묶인다 // They share h²
> {(x + h)^n − x^n|h} = nx^(n − 1) + h × (…) :: x^n을 빼고 h로 나눈다 // Subtract x^n and divide by h
> h → 0 → nx^(n − 1) :: h가 남은 뒷부분은 사라진다 // The part still holding h vanishes
& 변호사와 와인 통 // A lawyer and the wine barrels
* 천문학자 케플러는 결혼식에 쓸 와인을 사다가 화가 났어요. 상인이 통에 막대를 비스듬히 찔러 보고 값을 매겼거든요. "저게 맞나?" 그는 가장 많이 들어가는 통의 모양을 연구해 책까지 냈어요! // Buying wine for his wedding, the astronomer Kepler was annoyed: the merchant priced each barrel by poking in a slanted stick. Could that be right? He studied which shape holds most and wrote a whole book!
* 케플러는 눈치챘어요. "가장 클 때 근처에서는 조금 바꿔도 거의 변하지 않는다." 이 생각을 식으로 만든 사람이 프랑스의 페르마. 본업은 법률가였고, 수학은 퇴근 뒤 취미였지요. // He noticed that near the maximum a small change makes almost no difference. Fermat of France turned that into algebra. He was a lawyer by day; maths was his evening hobby.
* 페르마는 1630년대에 이미 x², x³ 의 접선을 구할 수 있었어요. 지수를 앞으로 내리고 하나 줄이는 이 멋진 규칙은 그렇게 여러 사람의 손을 거쳐 완성됐답니다. // By the 1630s Fermat could find tangents to x² and x³. The neat rule of bringing the power down and lowering it by one passed through many hands before it was finished.
# (fg)′ = f′g + fg′ // (fg)′ = f′g + fg′
@ growrect
> 넓이 = f(x) × g(x) || area = f(x) × g(x) :: 가로 f, 세로 g인 직사각형으로 본다 // See a rectangle with sides f and g
> f(x + h)g(x + h) - f(x)g(x) :: x가 h만큼 변할 때 늘어난 넓이 // The growth when x changes by h
> = f(x + h)g(x + h) - f(x)g(x + h) + f(x)g(x + h) - f(x)g(x) :: 같은 것을 빼고 더한다. 값은 그대로 // Subtract and add the same thing; nothing changes
> = (f(x + h) - f(x))g(x + h) + f(x)(g(x + h) - g(x)) :: 앞의 둘은 g(x + h)로, 뒤의 둘은 f(x)로 묶는다 // Factor the first pair by g(x + h), the second by f(x)
> {f(x + h) − f(x)|h} × g(x + h) + f(x) × {g(x + h) − g(x)|h} :: h로 나눈다 // Divide by h
> {f(x + h) − f(x)|h} → f′(x),  {g(x + h) − g(x)|h} → g′(x) :: 도함수의 정의 // The definition of a derivative
> g(x + h) → g(x) :: 미분가능하면 연속이므로 // Differentiable means continuous
> (fg)′ = f′g + fg′ :: 완성 // Done
& 천재의 노트에 적힌 실수 // A mistake in a genius’s notebook
* 1675년 11월, 라이프니츠는 노트에 이런 질문을 적었어요. "곱의 미분은 미분의 곱일까?" 시험해 보니 틀렸죠. 열흘쯤 뒤 노트에는 바른 규칙이 나타나요. // In November 1675 Leibniz asked himself in his notebook whether the derivative of a product is the product of the derivatives. He tested it and found it false. Within days the right rule appears.
* 여러분이 (fg)′ = f′g′ 이라고 썼다면, 미적분을 만든 사람과 똑같은 생각을 한 거예요. 중요한 것은 그다음이죠. x × x 로 시험해 보면 1 × 1 = 1이 나오는데 진짜 답은 2x! // If you wrote (fg)′ = f′g′, you thought exactly as the founder of calculus did. What matters is the next step. Test x × x: you get 1 × 1 = 1, but the truth is 2x!
* 라이프니츠는 외교관, 도서관장, 발명가이기도 했어요. 마차를 타고 다니며 수학을 했다니, 실수 한두 번쯤은 덜컹거리는 길 탓일지도 몰라요. // Leibniz was also a diplomat, a librarian and an inventor who did maths while travelling by coach. Perhaps the odd mistake was the fault of the bumpy road.
# 극값에서 f′ = 0 // f′ = 0 at a peak or valley
@ con:1
> f(a)가 극댓값 → f(a + h) ≤ f(a) || f(a) is a local maximum → f(a + h) ≤ f(a) :: 바로 옆은 모두 꼭대기보다 높지 않다 // Nothing beside the peak is higher
> f(a + h) - f(a) ≤ 0 :: 옮겨 쓴다 // Rearrange
> h > 0 → {f(a + h) − f(a)|h} ≤ 0 :: 오른쪽: 양수로 나누면 부호 그대로 // On the right: dividing by a positive keeps the sign
> h < 0 → {f(a + h) − f(a)|h} ≥ 0 :: 왼쪽: 음수로 나누면 부호가 바뀐다 // On the left: dividing by a negative flips it
> f′(a) ≤ 0,  f′(a) ≥ 0 :: 미분가능하면 양쪽의 극한이 모두 f′(a) // If differentiable, both limits are f′(a)
> f′(a) = 0 :: 0 이하이면서 0 이상인 수는 0뿐. 극솟값도 같은 방법 // Only 0 is both. A minimum works the same way
> f(x) = x^3 → f′(0) = 0, 극값 아님 || f(x) = x^3 → f′(0) = 0, no extremum :: 거꾸로는 안 된다. 부호가 바뀌는지 꼭 확인 // The reverse fails, so always check the change of sign
& 빛은 게으름뱅이일까, 급한 성격일까 // Is light lazy, or in a hurry?
* 물이 담긴 컵에 빨대를 꽂으면 꺾여 보이죠? 빛이 물에 들어갈 때 방향을 바꾸기 때문이에요. 왜 하필 그만큼 꺾일까요? // A straw in a glass of water looks bent because light changes direction as it enters. But why by just that angle?
* 1662년 페르마는 이렇게 설명했어요. "빛은 가장 빨리 도착하는 길로 간다!" 물속에서는 느려지니 물속 길을 조금 줄이는 거죠. 시간을 식으로 쓰고 f′ = 0 을 풀었더니 실제 꺾이는 각과 딱 맞았어요. // In 1662 Fermat explained: light takes the quickest route! It is slower in water, so it shortens the watery part. He wrote the time as a formula, solved f′ = 0, and it matched the real angle.
* 해변의 인명 구조원도 똑같이 달려요. 모래 위는 빠르고 물속은 느리니까 비스듬히 달리다 물에 뛰어들지요. 빛과 구조원은 같은 방정식을 풀고 있는 셈! // Lifeguards do the same: fast on sand, slow in water, so they run at a slant before diving in. Light and lifeguards solve the same equation!
# 접선의 방정식 // Equation of the tangent
@ con:0
> 직선 = 점 하나 + 기울기 || a line = one point + a slope :: 이 둘을 알면 직선이 정해진다 // These two fix a line
> 점: (a, f(a)) || point: (a, f(a)) :: 접점은 곡선 위에 있으므로 // The point of contact is on the curve
> 기울기: f′(a) || slope: f′(a) :: 미분계수의 뜻 그대로 // The very meaning of the derivative
> {y − f(a)|x − a} = f′(a) :: 접선 위의 점 (x, y)와 접점을 잇는 기울기 // The slope from the contact to any point (x, y) of the tangent
> y - f(a) = f′(a)(x - a) :: 양쪽에 x − a 를 곱한다 // Multiply by x − a
> f(x) = x^2,  a = 2: y - 4 = 4(x - 2) → y = 4x - 4 :: 보기로 확인. f(2) = 4, f′(2) = 4 // An example: f(2) = 4 and f′(2) = 4
& 데카르트가 가장 알고 싶어 한 것 // What Descartes most wanted to know
* 데카르트는 책에 이렇게 고백했어요. "곡선에 수직인 선을 긋는 문제는 내가 아는 것 중 가장 쓸모 있고 일반적일 뿐 아니라, 내가 가장 알고 싶었던 문제다." // Descartes confessed in his book that drawing the line at right angles to a curve was the most useful and general problem he knew, and even the one he had most wished to know.
* 왜 그렇게 중요했을까요? 그때는 망원경의 시대! 렌즈에 들어온 빛이 어디로 꺾이는지 알려면 렌즈 곡면에 접하는 방향을 알아야 했거든요. // Why so important? It was the age of the telescope! To know where a lens sends light, you need the direction touching its curved surface.
* 데카르트의 방법은 원을 이용해서 무척 복잡했어요. 미분이 나오자 같은 문제가 두 줄로 줄었죠. 지금 컴퓨터 그래픽도 물체가 반짝이는 자리를 접선과 수직선으로 계산해요. // His method used circles and was very laborious. With derivatives it shrank to two lines. Computer graphics still finds where an object should gleam from tangents and normals.
# 위치 → 속도 → 가속도 // Position → velocity → acceleration
> x(t) :: 시각 t일 때의 위치 // Position at time t
> {x(t + h) − x(t)|h} :: h초 동안 움직인 거리 ÷ 걸린 시간 = 평균 속도 // Change in position ÷ time = average velocity over h seconds
> h → 0 → v(t) = x′(t) :: 시간을 0으로 줄이면 바로 그 순간의 속도 // Shrink the time: the velocity at that instant
> {v(t + h) − v(t)|h} :: 이번에는 속도가 얼마나 변했는지 // Now how much the velocity changed
> h → 0 → a(t) = v′(t) :: 그 순간의 가속도 // The acceleration at that instant
> x = 5t^2 → v = 10t → a = 10 :: 떨어지는 물체: 속도는 고르게 커지고 가속도는 늘 같다 // A falling body: velocity grows evenly, acceleration is constant
& 갈릴레오, 피사의 사탑에 오르다 // Galileo climbs the Leaning Tower
* 무거운 공이 가벼운 공보다 빨리 떨어질까요? 갈릴레오가 피사의 사탑에서 두 공을 떨어뜨렸다는 이야기가 유명해요. 정말 했는지는 몰라도, 그가 비탈에서 공을 굴려 가며 답을 찾은 것은 사실이에요. // Does a heavy ball fall faster than a light one? The story of Galileo dropping two balls from the Tower of Pisa is famous. It may be legend, but he truly did find the answer by rolling balls down ramps.
* 결과는 무거우나 가벼우나 똑같이, 1초마다 속도가 똑같은 만큼씩 빨라진다! 1971년 달에 간 우주인이 망치와 깃털을 함께 떨어뜨렸더니 정말 동시에 떨어졌어요. "갈릴레오가 옳았습니다!" // The result: heavy or light, speed grows by the same amount each second. In 1971 an astronaut on the Moon dropped a hammer and a feather, and they landed together. Galileo was right!
* 갈릴레오가 세상을 떠난 해의 크리스마스에(옛 영국 달력으로) 뉴턴이 태어났어요. 그리고 미분으로 이 운동을 한 줄에 담아냈지요. 마치 이어달리기처럼요! // In the year Galileo died, on Christmas Day by the old English calendar, Newton was born. He put this motion into a single line with derivatives, like a runner taking the baton!`;

  W.h2u6 = `
# ∫ x^n dx = {x^(n+1)|n + 1} + C // ∫ x^n dx = {x^(n+1)|n + 1} + C
@ con:0
> (x^(n + 1))′ = (n + 1)x^n :: 지수가 n이 되려면 n + 1에서 미분해야 한다 // To end with power n, start from n + 1
> ({x^(n + 1)|n + 1})′ = {(n + 1)x^n|n + 1} :: 앞에 튀어나온 n + 1 을 미리 나누어 둔다 // Divide in advance by the n + 1 that pops out
> = x^n :: 딱 맞는다! 단, n + 1 ≠ 0 // Exactly right, as long as n + 1 ≠ 0
> ({x^(n + 1)|n + 1} + C)′ = x^n + 0 :: 어떤 상수를 더해도 미분하면 사라진다 // Any constant disappears when you differentiate
> F′ = G′ → (F - G)′ = 0 → F - G = C :: 다른 답이 더 있을까? 기울기가 늘 0이면 상수뿐 // Could there be other answers? A slope that is always 0 means a constant
> ∫ x^n dx = {x^(n + 1)|n + 1} + C :: 그래서 이것이 전부 // So this is all of them
& 길게 늘인 S // The long stretched S
* 1675년 10월 29일, 라이프니츠의 노트에 처음으로 ∫ 이 나타나요. "합(omnia, 모두)이라고 쓰는 대신 ∫ 이라고 쓰면 편리할 것이다." 라틴어 summa의 S를 길게 늘인 글씨였어요. 기호의 생일까지 알려진 셈이죠! // On 29 October 1675 the sign ∫ appears for the first time, in Leibniz’s notebook: it will be useful to write ∫ instead of “omnia”, all. It is a long S from summa. We even know the symbol’s birthday!
* dx의 d는 차이(differentia)의 첫 글자. ∫ 은 모으고 d는 쪼개니 둘은 반대말이에요. 라이프니츠는 생각하는 대로 써지는 기호를 고르는 데 정성을 다했어요. // The d in dx is from differentia, difference. ∫ gathers and d splits: they are opposites. Leibniz took great care to choose signs that think for you.
* 상수 C는 "사라진 단서"예요. 발자국의 방향만 보고는 어디서 출발했는지 알 수 없죠. 한 곳만 알려 주면 전체 길이 살아나요! // The constant C is a lost clue. From the directions of footprints alone you cannot tell where they began. Give one position and the whole path comes back to life!
# 미적분의 기본정리 // The fundamental theorem of calculus
@ ftc
> S(x) = a부터 x까지 f 아래의 넓이 || S(x) = area under f from a to x :: 오른쪽 끝을 움직이는 넓이. 넓이가 x의 함수가 된다 // Move the right edge: area becomes a function of x
> S(x + h) - S(x) = 새로 생긴 얇은 띠 || S(x + h) - S(x) = the new thin strip :: 너비는 h // Its width is h
> m × h ≤ (띠) ≤ M × h || m × h ≤ (strip) ≤ M × h :: m과 M은 그 사이에서 f의 가장 작은 값과 가장 큰 값 (h > 0) // m and M are the least and greatest heights of f there, for h > 0
> m ≤ {S(x + h) − S(x)|h} ≤ M :: h로 나눈다 // Divide by h
> h → 0 → m → f(x),  M → f(x) :: f가 연속이라 위아래에서 f(x)로 조여 온다 // f is continuous, so both squeeze to f(x)
> S′(x) = f(x) :: 넓이를 미분하면 높이가 된다! // Differentiate the area and you get the height!
> S(x) = F(x) + C :: F는 f의 부정적분 가운데 아무거나 하나 // F is any one antiderivative of f
> S(a) = 0 → F(a) + C = 0 → C = -F(a) :: a부터 a까지의 넓이는 0 // The area from a to a is 0
> S(b) = F(b) - F(a) :: x = b 를 넣는다 // Put x = b
> ∫[a, b] f(x) dx = F(b) - F(a) :: 끝없는 덧셈이 뺄셈 한 번으로! // An endless sum becomes one subtraction!
& 두 개의 동굴이 하나로 // Two caves, one tunnel
* 2000년 동안 수학에는 서로 상관없어 보이는 두 문제가 있었어요. "넓이 구하기"와 "접선 긋기". 마치 산의 양쪽에서 파 들어간 두 동굴처럼요. // For 2000 years maths had two problems that seemed unrelated: finding areas and drawing tangents, like two caves dug from opposite sides of a mountain.
* 17세기에 배로와 그레고리가 두 동굴 사이의 벽이 얇다는 것을 알아챘고, 배로의 후배 뉴턴과 독일의 라이프니츠가 마침내 벽을 뚫었어요. 두 문제는 서로 거꾸로 하는 일이었던 거예요! // In the 17th century Barrow and Gregory noticed that the wall was thin, and Newton, who followed Barrow, and Leibniz broke through. The two problems were each other’s reverse!
* 그래서 이름이 "기본정리"예요. 욕조에 물이 차는 빠르기를 알면 물의 양을, 물의 양을 알면 빠르기를 알 수 있어요. 오늘 저녁 목욕할 때 기본정리를 떠올려 보세요! // Hence “fundamental theorem”. From how fast a bath fills you know how much water it holds, and back again. Think of it at bath time tonight!
# 두 곡선 사이의 넓이 // Area between two curves
@ key:4
> a ≤ x ≤ b 에서 f(x) ≥ g(x) || f(x) ≥ g(x) for a ≤ x ≤ b :: 어느 쪽이 위인지 먼저 확인한다 // First see which is on top
> 막대의 높이 = f(x) - g(x) || height of a bar = f(x) - g(x) :: 위에서 아래를 뺀다. 둘 다 x축 아래여도 차이는 같다 // Top minus bottom, true even below the axis
> 막대의 넓이 = (f(x) - g(x)) dx || area of a bar = (f(x) - g(x)) dx :: 너비는 아주 얇은 dx // Its width is a very thin dx
> S = ∫[a, b] (f(x) - g(x)) dx :: 막대를 모두 모은다 // Gather all the bars
> S = ∫[a, b] f(x) dx - ∫[a, b] g(x) dx :: 둘 다 x축 위라면 큰 넓이 − 작은 넓이와 같다 // If both are above the axis, it is the large area minus the small
& 전쟁 속에서도 원을 지킨 사람 // The man who guarded his circles in war
* 아르키메데스는 적분이 없던 때 포물선이 잘라 낸 넓이를 구했어요. 삼각형을 하나 넣고, 남은 틈에 더 작은 삼각형을 넣고, 또 넣고… 1 + {1|4} + {1|16} + … = {4|3}. 넓이가 삼각형의 정확히 {4|3} 배! // Without integrals Archimedes found the area cut off by a parabola. Put in a triangle, fill the gaps with smaller ones, and again… 1 + {1|4} + {1|16} + … = {4|3}. The area is exactly {4|3} of the triangle!
* 로마군이 도시로 쳐들어온 날에도 그는 모래에 도형을 그리고 있었대요. 병사에게 "내 원을 밟지 마시오!"라고 외쳤다는 마지막 이야기가 전해져요. // The day the Romans took his city he was, they say, drawing figures in the sand. “Do not disturb my circles!” he is said to have told the soldier.
* 1906년에는 기도서로 덮어 쓴 양피지 밑에서 그의 사라졌던 글이 발견됐어요. 거기에 넓이를 얇은 조각으로 잘라 저울에 다는 비밀 방법이 적혀 있었답니다! // In 1906 a lost work of his was found beneath the writing of a prayer book. It revealed his secret method: cut areas into thin slices and weigh them on a balance!
# 구간을 나누어 더하기 // Splitting the interval
@ splitint
> ∫[a, a] f(x) dx = F(a) - F(a) = 0 :: 너비가 0이면 넓이도 0 // No width, no area
> ∫[b, a] f(x) dx = F(a) - F(b) = -(F(b) - F(a)) :: 끝을 바꾸면 빼는 순서가 바뀐다 // Swapping the ends swaps the subtraction
> = -∫[a, b] f(x) dx :: 그래서 부호가 반대 // So the sign is opposite
> ∫[a, c] f(x) dx + ∫[c, b] f(x) dx = (F(c) - F(a)) + (F(b) - F(c)) :: 두 구간을 따로 계산해 더한다 // Do the two parts and add
> = F(b) - F(a) :: F(c)와 −F(c)가 지워진다 // F(c) and −F(c) cancel
> = ∫[a, b] f(x) dx :: 한 번에 간 것과 같다 // The same as going straight through
> f(x) < 0 → ∣f(x)∣ = -f(x) :: 넓이를 구할 때 x축 아래에서는 부호를 바꾼다 // For areas, flip the sign below the axis
> S = ∫[a, b] ∣f(x)∣ dx :: 부호가 바뀌는 곳에서 나누어 모두 양수로 더한다 // Split where the sign changes and add positives
& 이집트에서 돌아온 푸리에의 작은 발명 // A small invention by Fourier, back from Egypt
* 라이프니츠의 ∫ 에는 어디서 어디까지인지 적을 자리가 없었어요. 그래서 "x = a부터 x = b까지"라고 매번 말로 써야 했지요. // Leibniz’s ∫ had no place to say from where to where, so people wrote “from x = a to x = b” in words every time.
* 1822년 푸리에가 열에 관한 책에서 위와 아래에 작은 수를 붙이는 방법을 널리 퍼뜨렸어요. 별것 아닌 것 같지만, 구간을 자르고 붙이는 계산이 갑자기 쉬워졌죠. // In 1822 Fourier’s book on heat spread the habit of writing small numbers below and above. It looks like nothing, yet cutting and joining intervals suddenly became easy.
* 이집트 원정에서 돌아온 푸리에는 이집트 유물을 어린 샹폴리옹에게 보여 주었다고 해요. "언젠가 제가 읽어 낼게요!" 샹폴리옹은 바로 그 1822년에 정말로 상형문자를 풀어냈답니다. // Back from Egypt, Fourier is said to have shown his Egyptian treasures to a boy named Champollion, who vowed to read the hieroglyphs one day. In that same year, 1822, he did.`;
})(typeof window !== 'undefined' ? window : globalThis);
