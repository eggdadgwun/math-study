# Changelog

## v1.37.1 - 2027-01-02
- 시험지에서 위쪽 한/EN 단추를 눌러도 문제가 바뀌지 않던 것을 고침. 이제 한 번 누르면 문제와 화면이 함께 바뀌어요. 시험지 안의 🌐 단추는 문제만 바꿔요. 위쪽 단추로 고른 말은 다음에 시작하는 시험에도 이어져요. 한 번도 고르지 않았으면 시험지는 전처럼 영어로 나와요 / Fixed: the 한/EN button at the top did not change the questions on a test paper. One press now switches the questions and the app together, while the 🌐 button on the paper switches only the questions. The language picked at the top also applies to the next test. Papers still open in English until you pick
- 시험지의 말을 바꿔도 보던 문제 자리를 지켜요 / Switching the language keeps your place on the paper

## v1.37.0 - 2027-01-02
- 채점 방법을 셋으로 정리하고 "내 기록"에 "채점 설정 (부모님)"을 만들었어요. 1 앱 채점은 늘 켜져 있고, 2 부모님이 Claude API 키를 넣으면 시험지에서 바로 AI 선생님이 기준마다 충족과 부족, 까닭, 성취 수준을 채점해 주고, 3 복사해서 붙여넣기 버튼은 점수가 애매한 문제를 확인할 때 쓰고 끌 수도 있어요. 처음에는 돈이 들지 않는 1과 3만 켜져 있어요. 키는 그 브라우저에만 저장되고 학습 기록이나 파일에는 들어가지 않아요. AI 채점은 부모님 계정에 요금이 나와요 / Marking now has three ways, with new “Marking settings (for parents)” in My Log. 1: the app’s own marking is always on. 2: with a parent’s Claude API key, an AI teacher marks right on the test paper, item by item, with reasons and achievement levels. 3: the copy-and-paste button is for checking problems with an unclear score, and can be turned off. Only 1 and 3, which are free, are on at first. The key stays in that browser only and never goes into study records or files. AI marking is billed to the parent’s account

## v1.36.0 - 2027-01-02
- 풀이 문제를 내면 앱이 채점 기준으로 먼저 채점해요. 쓴 답에서 기준마다 필요한 식, 값, 낱말을 찾아 미리 표시하고 "앱이 찾음", "직접 확인", "못 찾음"으로 알려 줘요. 식은 모양이 달라도 값이 같으면 알아봐요. 계산이 맞지 않아 보이는 줄도 짚어 줘요. 말로 쓴 설명은 앱이 놓칠 수 있으니 확인한 뒤 마무리하세요. 결과와 기록에 앱의 1차 점수가 함께 남아요. 인터넷이나 AI를 쓰지 않아요 / The app now marks written answers first, using the marking guide. It looks for each item’s formula, value or key words, ticks what it finds, and labels every item “found”, “check this” or “not found”. Equal formulas count even in another form, and lines with a likely calculation slip are pointed out. It can miss explanations in words, so check before you finish. The app’s first score is kept in the results and history. No internet or AI is used
- 답칸에서 바로 "제출하기"를 누르면 기호판이 사라지며 화면이 밀려 한 번에 눌리지 않던 것을 고침 / Fixed: pressing “Submit” straight from an answer line could miss, because the page moved as the math keys closed

## v1.35.0 - 2027-01-02
- 수학 기호판 추가: 시험지의 답칸을 누르면 화면 아래에 나와요. °C, ², ≤, π 같은 기호는 눌러서 넣고, 분수·제곱근·거듭제곱·극한·정적분·시그마·로그·행렬은 모양 그대로 빈칸을 채워 넣어요. 답 아래에는 교과서 모양으로 바로 보여 줘요. 키보드로 29/30 이나 lim[x->3] 처럼 써도 알아봐요 / New math keys: tap an answer line and they appear at the bottom of the screen. Tap symbols such as °C, ², ≤ and π, or fill in the boxes of a fraction, root, power, limit, integral, sum, logarithm or matrix. Your answer is shown in textbook form right below. Typing 29/30 or lim[x->3] works too
- 극한의 x→3 은 lim 아래에, Σ의 첫 값과 끝 값은 아래와 위에 나와요 / Limits now show x→3 under lim, and sums show their limits below and above Σ

## v1.34.1 - 2027-01-02
- "AI에게 채점 받기"를 누르면 이제 Gemini 탭이 바로 열리지 않고, 붙여넣는 방법을 먼저 차례대로 보여 줘요. 안내의 "Gemini 열기" 버튼으로 열어요 / "Get AI feedback" now shows the steps for pasting first, instead of opening a Gemini tab right away. Open Gemini with the button in those steps

## v1.34.0 - 2027-01-02
- 서술형 답에 "AI에게 채점 받기" 버튼 추가: 시험지를 내고 나면 풀이 문제마다 나와요. 누르면 문제, 채점 기준, 모범 답안, 내 답이 한꺼번에 복사되고 Gemini가 열려요. 붙여넣으면 오타와 교육청(OCDSB)이 쓰는 온타리오 성취 수준(R, 1~4와 백분율)과 영역별 기준으로 채점해 주니, 읽고 나서 앱의 채점 기준에 직접 표시하세요. ChatGPT나 Claude에 붙여도 돼요. 서술형 연습, 단원 시험, 중간·기말고사에서 모두 쓸 수 있어요. API 키가 필요 없고, 앱이 AI에 보내는 것은 없어요 / New "Get AI feedback" button on written answers, shown under each full-solution problem after you submit. It copies the problem, marking guide, model answer and your answer, then opens Gemini. Paste it to be marked with the Ontario achievement levels used by the OCDSB (R and 1 to 4, with percentages) and the criteria for each category, then tick the marking guide yourself. ChatGPT and Claude work too. Available in written practice, unit tests, midterms and finals. No API key, and the app itself sends nothing to an AI

## v1.33.0 - 2027-01-01
- 자료실을 찾기 쉽게 정리: 갈래마다 작은 묶음으로 나누고 배우는 차례대로 놓았어요. 학년을 골라 볼 수 있고, 갈래 바로가기가 위에 늘 보여요. 찾기는 제목에 있는 것부터 보여 주고, 자료를 보고 돌아오면 보던 자리로 돌아가요 / The Formulas page is easier to browse: small groups in learning order, a grade filter, and shortcuts that stay at the top. Search lists title matches first, and going back returns you to where you were

## v1.32.0 - 2027-01-01
- 위쪽 메뉴에 "자료실" 추가: 공식과 표 86가지를 여섯 갈래(수와 식, 함수, 도형, 미적분, 확률과 통계, 돈·단위·기호)로 모았어요. 낱말로 찾을 수 있고, 78단원의 핵심 정리와 응용·심화 카드에서도 바로 펼쳐 볼 수 있어요 / New "Formulas" menu: 86 sheets of formulas and tables in six groups, with search. They also open inside the key idea, applied and deeper cards of all 78 units
- 소인수분해, 삼각비, 로그, 표준정규분포는 수를 넣으면 바로 답이 나와요 / Type a number to factor it, or to get sine, cosine, tangent, logarithms or normal probabilities

## v1.31.0 - 2027-01-01
- 개념에 "요약" 단계 추가: 단원의 모든 개념과 예제를 마인드맵 한 장으로 모았어요. 가운데 단원에서 주제가 가지로 뻗고, 가지마다 개념 한 줄, 공식, 풀이가 있는 예제가 달려요. 78단원 모두, 주제 405개 / New "Summary" step in Concepts: a mind map of the whole unit. Each topic is a branch with the idea in one line, its formulas and a worked example. All 78 units, 405 topics

## v1.30.0 - 2026-12-31
- 중간고사와 기말고사에 응용·심화 문제를 넣음: 회차마다 응용 1~2문제와 심화 1문제. 중1부터 고3까지 48단원에 새로 만든 192문제(단원마다 응용 2, 심화 2)를 써요. 시험 시간과 문항 수는 그대로예요. EQAO 방식인 9학년 기말은 모두 고르는 문제라 바뀌지 않았어요 / Midterms and finals now include applied and deeper problems: 1 or 2 applied and 1 deeper in every form, from 192 newly written problems (2 applied and 2 deeper for each of the 48 units, Grades 7 to 12). Length and number of questions are unchanged. The Grade 9 final follows the all-multiple-choice EQAO style, so it stays as it was

## v1.29.0 - 2026-12-31
- 앱처럼 설치: 홈의 "앱으로 설치하기" 버튼으로 휴대폰, 태블릿, 컴퓨터에 설치할 수 있어요. iPhone과 iPad는 버튼을 누르면 방법을 알려 줘요 / Install as an app on phones, tablets and computers with the new button on Home. On iPhone and iPad the button shows how
- 웹주소로 한 번 열어 두면 인터넷 없이도 열려요 / Once opened from the web address, it also works offline

## v1.28.0 - 2026-12-31
- 개념에 "심화" 단계 추가: 중1부터 고3까지 48단원에 2장씩 96장. 그림, 단계별 풀이, 더 풀어 볼 문제 2개, 선생님 음성 설명 포함 / New "Go deeper" step in Concepts: 2 cards for each of the 48 units from Grade 7 to 12, 96 in all, with a picture, worked steps, 2 more problems and a spoken lesson
- 단원 시험을 2회에서 10회로 늘림 (중1부터 고3까지). 3회부터는 새로 만든 사고 문제가 한 회에 하나씩 들어가고(모두 384문제), 7회부터는 어려운 문제가 더 많아요. 1회와 2회는 그대로예요 / Unit tests now have 10 forms instead of 2 for Grades 7 to 12. Each form from the 3rd on has a newly written thinking problem (384 in all), and forms 7 to 10 are harder. Forms 1 and 2 are unchanged

## v1.27.0 - 2026-12-28
- AP와 IB 30단원에도 서술형 연습을 10문제씩 추가했어요 (300문제). 이제 78단원 모두 780문제예요 / Added 10 written problems to each of the 30 AP and IB units (300 problems). All 78 units now have them, 780 in all
- 그래프 이론, 보로노이, 복소평면, 극좌표 그림을 새로 그렸어요 / New pictures for graph theory, Voronoi diagrams, the complex plane and polar curves

## v1.26.0 - 2026-12-28
- "응용" 단계를 모든 단원으로 넓힘: 중1부터 고3, AP, IB까지 78단원 234장, 음성 설명 포함 / The "Apply it" step now covers all 78 units, Grade 7 to AP and IB: 234 cards with spoken lessons
- 단원마다 서술형 연습 10문제 추가: 중1부터 고3까지 48단원 480문제, 풀이 단계와 스스로 채점 포함 (AP·IB는 다음 버전) / 10 written-practice problems per unit with step-by-step solutions and self-marking: 480 problems in 48 units, Grades 7 to 12 (AP and IB come next)
- 시간을 재는 서술형 시험은 그대로 두고 이름을 바꿈 / The timed written task stays, with a clearer name

## v1.25.0 - 2026-12-28
- 개념에 "응용" 단계 추가: 배운 개념을 생활 속 문제에 쓰는 카드와 음성 설명. 먼저 중2 9단원 27장 / New "Apply it" step in Concepts: real-life problem cards with spoken lessons, starting with 27 cards for the 9 Grade 8 units

## v1.24.0 - 2026-12-27
- 선생님 음성 설명을 모든 단원으로 넓힘: 중1부터 고3, AP, IB까지 78단원 405장 / The spoken lessons now cover every unit: Grade 7 to Grade 12, AP and IB, 405 cards in all
- 칠판에서 a_(ij) 같은 아래 글자를 작게 표시 / subscripts such as a_(ij) are now drawn small on the board

## v1.23.0 - 2026-12-27
- 핵심 정리 카드에 선생님 음성 설명 추가: 칠판에 식을 한 줄씩 쓰며 까닭을 말로 풀어 줌 (중2 9단원 47장) / Key idea cards now have a spoken lesson that writes each step on a board and explains why (all 47 cards of Grade 8)

## v1.22.0 - 2026-12-27
- 내 기록을 모험 일지로 새로 그림: 내 동물이 걷는 길, 일주일 꽃밭, 발자국 달력, 메달, 트로피 / My page is now an adventure log with a trail for your animal, a week garden, a stamp calendar, medals and trophies
- 위쪽 메뉴를 모던한 선 아이콘으로, 내 기록의 제목 아이콘을 직접 그린 그림으로 바꿈 / modern line icons in the top menu and hand-drawn title icons on My page
- 학생 동물 12마리를 새로 그림 / redrew all 12 student animals

## v1.21.4 - 2026-12-27
- 시험지와 개념 페이지의 그림을 모두 다시 확인하고, 각도와 길이의 비율을 문제의 수와 똑같이 그림 / checked every exam and concept page picture and drew angles and lengths to the true scale of the question
- 빠진 대각선, 외각, 접선, 눈금, 꼭짓점 이름을 그림에 넣음 / added missing diagonals, exterior angles, tangents, scale marks and corner names

## v1.21.3 - 2026-12-27
- 모든 단원의 개념·핵심 정리·유도·예제·실수·OX·문제 그림을 다시 확인하고, 식과 다르게 그려졌거나 글자가 빠진 그림을 고침 / checked the concept, key-idea, derivation, example, mistake, true/false and question pictures in every unit and fixed those that did not match their formula or missed a label
- 계산 순서를 괄호 → 거듭제곱 → ×÷ → +− 로 바로잡음 / order of operations now starts with brackets, then powers

## v1.21.2 - 2026-12-27
- 라디안 그림과 설명을 고침: 반 바퀴의 호는 πr이고, 반지름으로 나눈 비율이 π라는 것을 보여 줌 / radian picture and notes now show that half a turn has arc πr, and the ratio arc ÷ radius is π

## v1.21.1 - 2026-12-27
- 로고 옆 앱 이름 뒤에 과목명을 넣음: OntaLab 수학 / the subject now appears next to the app name: OntaLab Math

## v1.21.0 - 2026-12-27
- 앱 이름을 OntaLab으로 바꾸고, 부엉이 마스코트를 모두 안경 쓴 아기 너구리로 바꿈 / the app is now called OntaLab, and the raccoon replaces the owl everywhere

## v1.20.0 - 2026-12-27
- 앱 로고와 브라우저 탭 아이콘을 안경 쓴 아기 너구리로 바꿈 / new app logo and tab icon: a baby raccoon in round glasses

## v1.19.3 - 2026-12-27
- 모범 풀이의 D/4 계산을 캐나다 학교에서 쓰는 D = b² − 4ac로 바꿈 / model solutions now use D = b² − 4ac instead of the D/4 shortcut

## v1.19.2 - 2026-12-27
- 시험지를 인쇄하면 공식표를 접어 두어도 항상 나옴 / the formula sheet is now always printed, even when folded on screen

## v1.19.1 - 2026-12-27
- 시험지를 인쇄하면 풀이 칸의 줄이 나오고, 풀이 칸이 두 쪽으로 갈라지지 않게 고침 / printed tests now show ruled answer lines and keep each answer space on one page
- 판별식 단원의 헷갈리는 실수 예문을 숫자가 있는 예로 바꿈 / replaced an ambiguous discriminant mistake with a concrete one

## v1.19.0 - 2026-12-27
- 중간고사와 기말고사를 온타리오 평가 방식으로 다시 짬: 갈래(strand)별로 묶고, 네 영역(지식·적용·사고·의사소통)의 비중을 고르게 하고, 한 상황을 (a) 계산 (b) 사고 (c) 설명으로 이어 푸는 과제를 넣음 / midterms and finals rebuilt around Ontario assessment practice: grouped by strand, balanced across the four categories, with multi-part problems
- 중간고사와 기말고사를 4회에서 10회씩으로 늘림 / ten fixed forms each for midterms and finals, up from four
- 9학년(MTH1W) 기말은 EQAO 평가 방식: 27문항씩 두 부분, 금융 이해력 포함 / the Grade 9 final now follows the EQAO style: two sessions of 27 questions, including financial literacy
- 사고와 의사소통은 단계 점수 대신 성취 수준 1~4로 채점하고, 결과에 영역별·갈래별 수준을 보여 줌 / Thinking and Communication are marked with Levels 1-4, and results show levels by category and strand
- 서술형 탭을 새로 만듦: 단원마다 여러 부분 과제와 채점 기준. 78개 단원에 과제 1개씩과 과목 전용 과제를 새로 씀 / the Written tab is now a full written task with a marking guide, with new multi-part tasks for all 78 units
- 온타리오 순서로 볼 때는 그 과목에서 배우지 않는 문제를 시험에서 빼고, 모자란 유형의 문제를 새로 만듦 / in Ontario order, tests leave out content the course does not cover and add new question types

## v1.18.0 - 2026-12-26
- 시험을 온타리오 학교 시험지 모양으로 바꿈: 단원 시험(2회 + 랜덤), 중간고사와 기말고사(4회씩 + 랜덤). 객관식, 단답형, 풀이, 의사소통, 사고력이 한 장에 나오고 지식·적용·사고·의사소통 영역별 점수와 성취 수준을 보여 줌 / tests now look like Ontario school papers: unit tests (2 forms plus random), midterms and finals (4 forms each plus random) with multiple choice, short answer, full solutions, communication and thinking, scored by K/A/T/C category and achievement level
- 78개 단원마다 시험 전용 문제 3개(모두 234개)와 한 단계 1점짜리 채점 기준을 새로 씀 / 234 new test questions, 3 per unit, with step-by-step marking guides
- 시험지는 영어로 나오고 단추로 한국어로 바꿀 수 있음. 공식표, 인쇄, 남은 시간 저장과 이어 풀기 / papers open in English with a Korean switch, a formula sheet, printing, and saved progress
- 예전 20문항 실전 시험은 이 시험으로 바뀜. 지난 기록은 내 기록에 남아 있음 / these replace the old 20-question exams; past results stay on My page

## v1.17.0 - 2026-12-26
- 페이지 목차: 단원 화면의 단추를 누르면 그 화면의 차례가 열리고, 누른 곳으로 바로 감. 지금 보는 곳을 표시하고, 넓은 화면에서는 옆에 늘 펼쳐 둠 / a page index in every unit: jump straight to any section, see where you are, and keep it open at the side on wide screens
- IB 새 단원 11개: 증명과 귀납법, 드무아브르 정리, 직선과 평면, 베이즈 정리와 확률밀도함수, 적분인자, 복리와 연금, 보로노이 다이어그램, 적합도 검정과 스피어만, 푸아송과 마르코프 연쇄, 고윳값, 그래프 이론. 문제, 그림, 한 페이지 설명 44장, 유도 과정과 이야기 33개 포함 / 11 new IB units with questions, pictures, 44 full pages and 33 derivations with stories

## v1.16.0 - 2026-12-26
- 핵심 정리 카드의 한 페이지를 전 학년으로: 중2, 중3, 고1, 고2, 고3, AP(Calculus, Precalculus, Statistics)까지 57개 단원 312장을 새로 씀. 이제 67개 단원 361장이 모두 한 페이지 / full pages for the key ideas of every grade: 312 new pages in 57 units, so all 361 cards in 67 units are now full pages
- 유도 과정 228개를 한 줄에 한 단계씩 다시 쓰고 기원을 이야기로 바꿈. 이제 263개 모두 새 글 / 228 more derivations rewritten one step per line with origin stories, so all 263 are done

## v1.15.0 - 2026-12-26
- 핵심 정리를 카드 목록으로 바꾸고, 카드를 누르면 한 페이지로 펼쳐짐: 생각 열기, 원리와 그림, 표, 푸는 순서, 까닭을 붙인 예제(기본·응용·도전), 흔한 실수, 스스로 확인. 중1 10개 단원 49장을 새로 씀 (다른 학년은 지금까지의 글을 같은 틀로 보여 줌) / key ideas are now cards that open into a full page. All 49 pages of the 10 Grade 7 units are newly written; other grades show their existing text in the new layout
- 중1 유도 과정 35개를 생략 없이 한 줄에 한 단계씩 다시 쓰고, 기원을 이야기로 바꿈 / the 35 Grade 7 derivations are rewritten with no skipped steps, and their origins are told as stories

## v1.14.0 - 2026-12-26
- 핵심 정리를 더 자세히: 67개 단원의 정리 361개마다 자세한 설명 2개와 예제 3개(모두 1,083개)를 더함. 그림과 한 단계씩 보는 풀이 포함 / every one of the 361 key ideas in 67 units now has two extra explanations and three examples (1,083 in all) with pictures and step-by-step solutions
- AP Statistics 새 단원 6개 (OCDSB 순서의 AP 탭): 표본 뽑기와 실험 설계, 비율의 추정, 비율의 가설검정, 카이제곱 검정, 평균의 추정과 검정, 상관과 회귀직선 / six new AP Statistics units: sampling and experiments, estimating proportions, testing proportions, chi-square tests, inference for means, correlation and regression
- 상관과 회귀직선은 IB AA와 AI, 카이제곱 검정과 평균의 검정은 IB AI 탭에도 추가. AP Statistics와 IB AA·AI 실전 시험의 문제 구성이 바뀜 / also added to the IB tabs, so AP Statistics and IB AA and AI exams now contain different questions

## v1.13.0 - 2026-12-26
- AP Precalculus 새 단원 5개 (OCDSB 순서의 AP 탭): 변화율과 다항·유리함수, 함수 모형과 세미로그 그래프, 역삼각함수와 삼각방정식, 극좌표와 극함수, 매개변수함수. 문제·개념·핵심 정리·유도와 기원·만화·실전 시험까지 / five new AP Precalculus units: rates of change with polynomials and rationals, function models and semi-log plots, inverse trig and trig equations, polar functions, parametric functions
- 역삼각함수 단원은 IB AA HL, 함수 모형 단원은 IB AI HL 탭에도 추가 / inverse trig also in IB AA HL, function models also in IB AI HL

## v1.12.0 - 2026-12-26
- 유도 과정과 기원: 56개 단원의 공식 223개를 그림, 한 단계씩 바꿔 가는 식과 까닭, 처음 알아낸 이야기로 설명. 개념 탭의 *유도·기원* / where 223 formulas come from: pictures, one reason per step, and their history
- 개념 그림을 "시험에 쓰는 정리" 글과 하나씩 맞춰 새로 그림: 글에 나오는 a, L, f(a), r, n 같은 문자가 그림에도 보임. 빠지면 알려 주는 테스트 추가 / concept pictures redrawn so every letter in the rule appears in the picture, with a test that checks it
- AP Calculus 새 단원 8개 (OCDSB 순서의 AP·IB 탭): 음함수·역함수의 미분, 관련 변화율과 로피탈 정리, 미분방정식, 평균값과 부피, 부분분수와 이상적분, 매개변수와 극좌표, 수렴 판정, 테일러 급수 / eight new AP Calculus units in the AP and IB tabs

## v1.11.0 - 2026-12-26
- OCDSB 순서에 AP(Precalculus, Calculus AB·BC, Statistics)와 IB(AA·AI, SL·HL) 탭 추가. 과목별 실전 시험 6회, 아직 없는 내용도 표시 / AP and IB tabs with exams per course and a note on topics not covered yet

## v1.10.0 - 2026-12-26
- 부모용 AI 문제 만들기를 웹에서 바로: 오답노트의 *부모님 화면 열기* 로 들어가면 파일을 주고받지 않고 오답을 읽고, 확인한 문제를 바로 넣음. API 키는 저장하지 않음 / the parent page now opens from the review notebook and reads and saves questions directly, no files needed
- 검색 엔진에 나오지 않도록 표시 / ask search engines not to list the site

## v1.9.0 - 2026-12-25
- 예제 풀이, 자주 하는 실수, OX도 그림으로: 예제 109개는 빈칸 그림과 채워진 그림, 실수 96개는 ❌/⭕ 비교 그림, OX 144개는 답을 고른 뒤 까닭 그림 / worked examples, common mistakes and true-or-false are now pictures too

## v1.8.0 - 2026-12-25
- 핵심 정리를 그림 중심으로: 48개 단원의 모든 주제에 그림을 새로 그리고, 말 설명은 접어 둠 / key ideas are now pictures, one per topic, with the wording folded away

## v1.7.1 - 2026-12-25
- 영어 화면의 그림, 예시, 풀이에 남아 있던 한글을 영어로 표시 / no leftover Korean in English mode

## v1.7.0 - 2026-12-25
- 개념을 풍성하게: 48개 단원에 핵심 정리, 예제 풀이, 자주 하는 실수, OX 문제 추가 / full concept notes with worked examples, common mistakes and true-or-false
- 한국 교과 순서와 오타와 OCDSB(온타리오) Grade 7~12 순서를 바꾸는 버튼, 온타리오 과목별 실전 시험 / Korean or Ontario course order, with exams per Ontario course
- 온타리오 과목 표시를 공식 교육과정에 맞게 수정 / corrected Ontario course labels

## v1.6.0 - 2026-12-25
- 아이콘만 나오던 계산·함수·확률·이차곡선 문제에 그림 추가 / pictures for number, function, probability and conic questions

## v1.5.0 - 2026-12-25
- 도형 그림을 크고 정확하게: 각의 호와 크기, 직각, 같은 변, 꼭짓점 이름 표시. 그림을 누르면 화면 가득 확대 / larger, to-scale figures with angle marks, tap to zoom
- 정적분 기호를 교과서처럼 표시하고 넓이 그래프 추가 / textbook-style integral signs with area graphs
- 학생 아이콘 12개 (거북이 등 8개 추가) / 12 avatars including a turtle

## v1.4.0 - 2026-12-25
- 실전 시험 4~6회 추가: 범위마다 모두 6회 / three more fixed exams per scope

## v1.3.0 - 2026-12-25
- 실전 시험 1~3회: 학년·범위마다 고정 20문항, 회차별 최고 점수 / three fixed exams per scope

## v1.2.0 - 2026-12-25
- 새 버전이 나오면 "업데이트가 있어요" 버튼 표시 / update button
- 중1 10개 단원 추가: 그림 개념, 초/중/상급, 100문항 문제은행 / Grade 7 units

## v1.1.0 - 2026-12-25
- 그림 중심 새 화면, 문제집 방식 구성 / picture-first redesign
- 고1~고3 22개 단원 추가 / high school units
- 단원·수준별 100문항 문제은행, 비슷한 문제 복습 / 100-question banks, similar-question review
- 자세한 오답 해설, 캐나다(온타리오) 과목 표시
- 부모용 AI 문제 페이지 (`tools/parent.html`)

## v1.0.0 - 2026-12-25
- 중2 9단원, 중3 7단원: 개념설명 + 초/중/상급 / Grade 8 and 9 units
- 한국어/English 전환, 모의고사, 오답노트, 학습현황
- Gemini 문제 생성 도구 (성인용) / adult-only Gemini generator
