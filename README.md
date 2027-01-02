# OntaLab · 수학 스터디 (Math Study)

중1~고3 수학 학습 웹앱 (2022 개정 교육과정, 한국어/English)

## 기능
- 48개 단원과 AP 19개, IB 11개 단원: 그림 개념카드 + 핵심 정리마다 예제 3개 + 공식의 유도 과정과 기원 + 4칸 그림 풀이, 유형·서술형·단원 마무리
- 단원 × 초/중/상급마다 100문항 문제은행
- 틀리면 자세한 해설과 비슷한 문제 자동 생성 (API 키 필요 없음)
- 응용 카드 234장과 심화 카드 96장(중1~고3 단원마다 2장): 그림, 단계별 풀이, 선생님 음성 설명
- 단원마다 한눈에 요약: 개념과 예제를 모은 마인드맵 (78단원)
- 자료실: 공식과 표 86가지. 메뉴에서 찾거나 관련 단원의 핵심 정리, 응용·심화 카드에서 바로 열기. 글은 `js/ref-1.js`~`ref-6.js`, 쓰는 법은 `js/ref.js` 맨 위
- 온타리오 평가 방식의 서술형, 단원 시험(중1~고3은 단원마다 10회), 중간고사, 기말고사(갈래별 구성, 회차마다 응용·심화 문제, 성취 수준 1~4, 9학년은 EQAO 방식, 고정 회차 + 랜덤, 인쇄 가능), 오답노트, 학습 기록
- 풀이 문제의 1차 채점: 제출하면 앱이 채점 기준마다 식(값으로 비교), 수, 낱말을 답에서 찾아 먼저 표시. 정하지 못한 기준은 *직접 확인*. 인터넷과 AI를 쓰지 않음 (`js/premark.js`)
- 서술형 답 *복사해서 AI에게 채점 받기*: 문제, 채점 기준, 모범 답안, 내 답을 복사하고 붙여넣는 방법을 보여 준 뒤 브라우저의 Gemini를 엶. 붙여넣기는 학생이 직접. API를 쓰지 않음 (`js/aimark.js`). 채점 글은 OCDSB 절차 PR.584.CUR의 수준·백분율 표와 온타리오 수학 성취도 표를 따름
- *채점 설정 (부모님)*: 내 기록 메뉴. 1 앱 채점(늘 켜짐), 2 부모 API 키로 앱 안에서 AI 채점 (`js/aikey.js`), 3 복사해서 붙여넣기 버튼 켜고 끄기
- 답칸의 수학 기호판 (`js/mathpad.js`): 기호, 분수, 극한 등을 눌러 넣고 교과서 모양으로 미리 봄. 답은 `29/30`, `lim(x→3)` 같은 글로 저장
- 단원별 캐나다(온타리오) 과목 표시 (주제 기준 참고용)
- 학생 기록은 **그 브라우저에만** 저장

## 실행
`index.html` 을 브라우저로 열면 됩니다. 설치나 빌드가 없습니다.

## 앱처럼 설치하기
웹주소로 열면 홈 화면에 설치할 수 있고, 한 번 설치하면 인터넷 없이도 열립니다.
- Android, 컴퓨터(Chrome·Edge): 홈의 *앱으로 설치하기* 버튼, 또는 브라우저 메뉴 → *홈 화면에 추가* / *앱 설치*
- iPhone·iPad: 공유 버튼 → *홈 화면에 추가*. 앱의 기록은 브라우저와 따로 저장됩니다.

## GitHub에 올리기
1. github.com 에서 새 저장소 `math-study` 생성 (README 없이)
2. 이 폴더에서:
```bash
git init -b main
git add .
git commit -m "v1.0.0"
git remote add origin https://github.com/<내계정>/math-study.git
git push -u origin main
git tag v1.0.0 && git push origin v1.0.0
```
3. 웹 주소 만들기: Settings → Pages → Deploy from a branch → `main` / root
   (무료 계정은 Public 저장소에서만 Pages 사용 가능)

## AI 채점: 부모 API 키
내 기록 → *채점 설정*에 어른이 자기 Claude API 키를 넣으면 시험지에서 AI 채점을 받습니다. Claude는 [미성년자용 서비스 지침](https://support.claude.com/en/articles/9307344-responsible-use-of-anthropic-s-models-guidelines-for-organizations-serving-minors)의 보호 장치를 갖추면 청소년 앱에 쓸 수 있습니다.

- 키는 그 브라우저의 `localStorage`(`mathstudy.ai`)에만 저장하고 `api.anthropic.com`으로만 보냅니다. 학습 기록, 시험지 임시 저장, 오답 파일에는 넣지 않습니다. 같은 `eggdadgwun.github.io` 주소의 다른 사이트 코드도 읽을 수 있는 자리이니, 이 앱 전용 키에 사용 한도와 만료일을 두세요.
- 보내는 것: 문제, 채점 기준과 모범 답안, 아이가 쓴 답. 이름, 나이, 학습 기록은 보내지 않습니다.
- 보호 장치: 어른이 켜야만 동작, AI가 채점했다는 안내, 수학 채점만 하고 나이에 맞게 답하도록 한 지시문, 자유 대화 없음.
- 거절된 요청은 Anthropic이 정한 다른 모델이 대신 답합니다(`fallbacks`). 기본 모델은 `claude-opus-5-6`이며 설정에서 Sonnet으로 바꿀 수 있습니다.

## Gemini로 문제 추가하기 (부모님 전용)
Gemini API 약관은 18세 이상만 API를 쓸 수 있고, 18세 미만이 접속할 가능성이 있는 앱에서의 사용을 금지합니다
(https://ai.google.dev/gemini-api/terms). 그래서 아이가 쓰는 화면은 Gemini API를 호출하지 않고, 어른이 부모용 화면에서 자기 키로 문제를 만들어 검토한 뒤 추가합니다.
부모용 화면도 같은 웹 주소 안에 있으니 약관에 맞게 쓰는지는 보호자가 판단하세요.
무료 등급은 입력 내용이 Google 제품 개선에 쓰일 수 있으니 아이 이름 등 개인정보를 넣지 마세요.

**방법 A: 부모용 페이지 (가장 쉬움)**
1. 아이가 쓰는 기기에서 오답노트 → *부모님 화면 열기*
2. 부모: 본인 API 키를 넣고 학생을 고른 뒤 *문제 만들기* → 정답과 해설 확인 → *오답노트에 넣기*
3. 아이: 오답노트 → *AI 비슷한 문제*

부모가 다른 기기를 쓰면 *오답 파일 저장*(wrong.json)과 *AI 문제 파일 불러오기*로 주고받습니다.

키는 저장하지 않으며(화면을 나가면 사라짐) Google API로만 보냅니다.

**방법 B: GitHub에서 (설치 불필요)**
1. Google AI Studio에서 API 키 발급
2. 저장소 Settings → Secrets and variables → Actions → `GEMINI_API_KEY` 추가
3. Actions → *Generate AI questions* → Run workflow
4. 생긴 `ai-questions/...` 브랜치의 문제를 검토하고 Pull request로 merge

**방법 C: 명령줄** (Node 18+, 키를 안 주면 입력창이 뜹니다)
```bash
GEMINI_API_KEY=발급받은키 node tools/generate.mjs --unit g2u4 --level 2 --count 5
node tools/generate.mjs --wrong wrong.json
```
API 키는 코드나 저장소 파일에 절대 넣지 마세요. 모델은 `GEMINI_MODEL` 로 바꿀 수 있습니다.

## 버전 관리
작업은 브랜치에서 하고 main에 merge, 배포할 때 태그(`v1.1.0`)를 붙이고 `CHANGELOG.md`를 갱신합니다.
배포할 때마다 `js/version.js` 의 숫자를 올리세요. 그래야 학생 화면에 **업데이트가 있어요** 버튼이 뜹니다.
숫자를 올리지 않으면 이미 방문한 기기에는 바뀐 내용이 보이지 않습니다 (`sw.js` 가 버전마다 파일을 저장해 둠, `data/` 는 예외).
- 웹주소로 열었을 때: 버튼을 누르면 새 버전으로 다시 열립니다. 기록은 그대로입니다.
- 파일로 열었을 때: GitHub의 최신 버전과 비교하고, 버튼을 누르면 새 ZIP 파일을 받습니다. 압축을 풀어 기존 폴더에 덮어쓰세요.
- 버전 파일만 읽으며 학생 정보는 보내지 않습니다.

## 테스트
```bash
node tests/test.mjs
```

---
**English:** Static bilingual math study app (Korean grades 7–12). Open `index.html`. The student app calls an AI API (Claude) only if a parent adds their own key in My Log → Marking settings; a parent can use `tools/parent.html` or `tools/generate.mjs` with their own key to make reviewed Gemini questions.
