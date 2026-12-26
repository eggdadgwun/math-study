#!/usr/bin/env node
/**
 * 부모(18세 이상)용 AI 문제 생성 도구. 웹앱에는 포함되지 않습니다.
 * Parent/adult-only question generator. Not part of the web app.
 *
 *   GEMINI_API_KEY=... node tools/generate.mjs --unit g2u4 --level 2 --count 5
 *
 *   node tools/generate.mjs --wrong ~/Downloads/wrong.json [--count 3]   (오답과 비슷한 문제)
 * 키는 환경변수 또는 실행 중 입력(저장하지 않음). Key: env var or typed when asked (never saved).
 *
 * 1) Gemini가 한/영 문제를 생성  2) 정답을 가린 채 다시 풀게 해서 불일치 문제는 버림
 * 3) data/ai-questions.js 에 추가. 커밋 전에 반드시 직접 검토하세요.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
import { createInterface } from 'node:readline';

const arg = (name, def) => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : def; };
const ctx = vm.createContext({});
for (const f of ['core', 'units-g2', 'units-g3', 'art', 'figures', 'book', 'easy', 'high', 'units-g1', 'units-h1', 'units-h2', 'units-h3', 'extra']) vm.runInContext(readFileSync(new URL(`../js/${f}.js`, import.meta.url), 'utf8'), ctx);
const units = ctx.MS.units;

const gradeName = g => (g <= 3 ? '중' + g : '고' + (g - 3));
const wrongFile = arg('wrong');
const count = Math.min(20, Number(arg('count', wrongFile ? 3 : 5)));
const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash';

// 작업 목록: 단원 지정 1건, 또는 오답 파일의 문제마다 1건
const jobs = wrongFile
  ? JSON.parse(readFileSync(wrongFile, 'utf8')).map(w => ({ unit: units.find(u => u.id === w.unit), level: w.level, from: w.q.ko, answer: w.answer?.ko }))
  : [{ unit: units.find(u => u.id === arg('unit')), level: Number(arg('level', 2)) - 1 }];   // 1=초급 2=중급 3=상급

if (!(count > 0) || !jobs.length || jobs.some(j => !j.unit || ![0, 1, 2].includes(j.level))) {
  console.error('Usage: node tools/generate.mjs --unit <id> --level 1|2|3 [--count 5]\n       node tools/generate.mjs --wrong wrong.json [--count 3]\n' + units.map(u => `  ${u.id}  ${gradeName(u.grade)} ${u.title.ko}`).join('\n'));
  process.exit(1);
}

// 키를 화면에 표시하지 않고 입력받기
function askKey() {
  if (!process.stdin.isTTY) return Promise.resolve('');
  return new Promise(done => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl.question('부모님의 Gemini API 키 (입력은 보이지 않고 저장되지 않습니다): ', v => { rl.close(); process.stdout.write('\n'); done(v.trim()); });
    rl._writeToOutput = () => {};
  });
}
const key = process.env.GEMINI_API_KEY || await askKey();
if (!key) { console.error('GEMINI_API_KEY 가 필요합니다. / No API key.'); process.exit(1); }

async function ask(prompt, schema) {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', responseSchema: schema } })
  });
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${(await res.text()).slice(0, 400)}`);
  const data = await res.json();
  return JSON.parse(data.candidates[0].content.parts.map(p => p.text || '').join(''));
}

const S = { type: 'STRING' };
const BI = { type: 'OBJECT', properties: { ko: S, en: S }, required: ['ko', 'en'] };
const schema = { type: 'ARRAY', items: { type: 'OBJECT', properties: { q: BI, choices: { type: 'ARRAY', items: BI }, answer: { type: 'INTEGER' }, explain: BI }, required: ['q', 'choices', 'answer', 'explain'] } };

for (const { unit, level, from, answer } of jobs) {
const generated = await ask(`You write Korean secondary-school math questions (2022 revised curriculum), ${gradeName(unit.grade)}, unit "${unit.title.ko} / ${unit.title.en}".
Difficulty: ${['beginner (single concept)', 'intermediate (two steps)', 'advanced (word problem or reasoning, school exam level)'][level]}.
${from ? `Write questions of the SAME TYPE and method as this one the student got wrong, with different numbers or context: ${JSON.stringify(from)} (its answer: ${JSON.stringify(answer ?? '')}).\n` : ''}Write ${count} different multiple-choice questions, each with exactly 4 choices and one correct answer. "answer" is the 0-based index.
Give every text in Korean (ko) and English (en). The explanation is detailed and friendly for a student who got it wrong: what is being asked, the rule to use and why, each calculation step on its own numbered line, how to check the answer, and the most common mistake.
Plain text only, no LaTeX: fraction {numerator|denominator}, square root √(x), power x^2. Do not nest these inside a fraction or root. No figures.`, schema);

const valid = generated.filter(q => q.choices?.length === 4 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4 && new Set(q.choices.map(c => c.ko)).size === 4 && new Set(q.choices.map(c => c.en)).size === 4 && q.q?.ko && q.q?.en && q.explain?.ko && q.explain?.en);

const checks = valid.length ? await ask(`Solve each question yourself, carefully. For each, return the 0-based index of the correct choice, or -1 if none or more than one is correct or the question is flawed. Return one integer per question, in order.
${JSON.stringify(valid.map(q => ({ question: q.q.ko, choices: q.choices.map(c => c.ko) })))}`, { type: 'ARRAY', items: { type: 'INTEGER' } }) : [];

const file = new URL('../data/ai-questions.js', import.meta.url);
const bank = JSON.parse(readFileSync(file, 'utf8').replace(/^\s*window\.AI_QUESTIONS\s*=\s*/, '').replace(/;\s*$/, ''));
const have = new Set(bank.map(q => q.q.ko));
const accepted = valid.filter((q, i) => checks[i] === q.answer && !have.has(q.q.ko))
  .map(q => ({ unit: unit.id, level, ...(from ? { from } : {}), ...q, model, created: new Date().toISOString().slice(0, 10) }));
writeFileSync(file, 'window.AI_QUESTIONS = ' + JSON.stringify(bank.concat(accepted), null, 2) + ';\n');

console.log(`생성 ${generated.length} · 검증 통과 ${accepted.length} · 제외 ${generated.length - accepted.length}`);
for (const q of accepted) console.log(`\n- ${q.q.ko}\n  정답: ${q.choices[q.answer].ko}\n  해설: ${q.explain.ko}`);
}
console.log('\n위 문제와 해설을 직접 확인한 뒤 아이에게 주세요. / Please review before your child uses them.');
