#!/usr/bin/env node
/**
 * 부모(18세 이상)용 AI 문제 생성 도구. 웹앱에는 포함되지 않습니다.
 * Parent/adult-only question generator. Not part of the web app.
 *
 *   GEMINI_API_KEY=... node tools/generate.mjs --unit g2u4 --level 2 --count 5
 *
 * 1) Gemini가 한/영 문제를 생성  2) 정답을 가린 채 다시 풀게 해서 불일치 문제는 버림
 * 3) data/ai-questions.js 에 추가. 커밋 전에 반드시 직접 검토하세요.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const arg = (name, def) => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : def; };
const ctx = vm.createContext({});
for (const f of ['core', 'units-g2', 'units-g3']) vm.runInContext(readFileSync(new URL(`../js/${f}.js`, import.meta.url), 'utf8'), ctx);
const units = ctx.MS.units;

const unit = units.find(u => u.id === arg('unit'));
const level = Number(arg('level', 2)) - 1;          // 1=초급 2=중급 3=상급
const count = Math.min(20, Number(arg('count', 5)));
const key = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash';

if (!unit || ![0, 1, 2].includes(level) || !(count > 0)) {
  console.error('Usage: node tools/generate.mjs --unit <id> --level 1|2|3 [--count 5]\n' + units.map(u => `  ${u.id}  중${u.grade} ${u.title.ko}`).join('\n'));
  process.exit(1);
}
if (!key) { console.error('GEMINI_API_KEY 환경변수가 필요합니다. / GEMINI_API_KEY is not set.'); process.exit(1); }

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

const generated = await ask(`You write Korean middle-school math questions (2022 revised curriculum), 중${unit.grade}, unit "${unit.title.ko} / ${unit.title.en}".
Difficulty: ${['beginner (single concept)', 'intermediate (two steps)', 'advanced (word problem or reasoning, school exam level)'][level]}.
Write ${count} different multiple-choice questions, each with exactly 4 choices and one correct answer. "answer" is the 0-based index.
Give every text in Korean (ko) and English (en). The explanation shows the solution steps.
Plain text only, no LaTeX: fraction {numerator|denominator}, square root √(x), power x^2. Do not nest these inside a fraction or root. No figures.`, schema);

const valid = generated.filter(q => q.choices?.length === 4 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4 && new Set(q.choices.map(c => c.ko)).size === 4 && new Set(q.choices.map(c => c.en)).size === 4 && q.q?.ko && q.q?.en && q.explain?.ko && q.explain?.en);

const checks = valid.length ? await ask(`Solve each question yourself, carefully. For each, return the 0-based index of the correct choice, or -1 if none or more than one is correct or the question is flawed. Return one integer per question, in order.
${JSON.stringify(valid.map(q => ({ question: q.q.ko, choices: q.choices.map(c => c.ko) })))}`, { type: 'ARRAY', items: { type: 'INTEGER' } }) : [];

const file = new URL('../data/ai-questions.js', import.meta.url);
const bank = JSON.parse(readFileSync(file, 'utf8').replace(/^\s*window\.AI_QUESTIONS\s*=\s*/, '').replace(/;\s*$/, ''));
const have = new Set(bank.map(q => q.q.ko));
const accepted = valid.filter((q, i) => checks[i] === q.answer && !have.has(q.q.ko))
  .map(q => ({ unit: unit.id, level, ...q, model, created: new Date().toISOString().slice(0, 10) }));
writeFileSync(file, 'window.AI_QUESTIONS = ' + JSON.stringify(bank.concat(accepted), null, 2) + ';\n');

console.log(`생성 ${generated.length} · 검증 통과 ${accepted.length} · 제외 ${generated.length - accepted.length}`);
for (const q of accepted) console.log(`\n- ${q.q.ko}\n  정답: ${q.choices[q.answer].ko}\n  해설: ${q.explain.ko}`);
