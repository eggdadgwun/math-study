# 수학 스터디 · Math Study

중2·중3 수학 학습 웹앱 (2022 개정 교육과정, 한국어/English)

## 기능
- 16개 단원 개념설명 + 초급/중급/상급 연습 (10문제, 즉시 해설)
- 문제는 코드가 매번 새로 생성
- 모의고사 (20문항, 30분), 오답노트, 학습현황
- 학생 2명 프로필. 이름과 기록은 **그 브라우저에만** 저장 (GitHub에 올라가지 않음)

## 실행
`index.html` 을 브라우저로 열면 됩니다. 설치나 빌드가 없습니다.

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

## Gemini로 문제 추가하기 (부모님 전용)
Gemini API 약관은 18세 이상만 API를 쓸 수 있고, 18세 미만이 접속할 가능성이 있는 앱에서의 사용을 금지합니다
(https://ai.google.dev/gemini-api/terms). 그래서 웹앱은 API를 호출하지 않고, 어른이 도구로 문제를 만들어 검토한 뒤 추가합니다.
무료 등급은 입력 내용이 Google 제품 개선에 쓰일 수 있으니 아이 이름 등 개인정보를 넣지 마세요.

**방법 A: GitHub에서 (설치 불필요)**
1. Google AI Studio에서 API 키 발급
2. 저장소 Settings → Secrets and variables → Actions → `GEMINI_API_KEY` 추가
3. Actions → *Generate AI questions* → Run workflow
4. 생긴 `ai-questions/...` 브랜치의 문제를 검토하고 Pull request로 merge

**방법 B: 내 컴퓨터에서** (Node 18+)
```bash
GEMINI_API_KEY=발급받은키 node tools/generate.mjs --unit g2u4 --level 2 --count 5
```
API 키는 코드나 저장소 파일에 절대 넣지 마세요. 모델은 `GEMINI_MODEL` 로 바꿀 수 있습니다.

## 버전 관리
작업은 브랜치에서 하고 main에 merge, 배포할 때 태그(`v1.1.0`)를 붙이고 `CHANGELOG.md`를 갱신합니다.

## 테스트
```bash
node tests/test.mjs
```

---
**English:** Static bilingual study app for Korean middle-school grades 8–9 math. Open `index.html`. The app never calls an AI API; an adult can use `tools/generate.mjs` to add reviewed Gemini questions.
