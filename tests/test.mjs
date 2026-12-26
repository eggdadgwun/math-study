// 모든 문제 생성기를 반복 실행해 형식을 검사합니다.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const ctx = vm.createContext({});
for (const f of ['js/core.js', 'js/units-g2.js', 'js/units-g3.js']) vm.runInContext(readFileSync(new URL('../' + f, import.meta.url), 'utf8'), ctx);
let n = 0, bad = [];
for (const u of ctx.MS.units) u.levels.forEach((gen, lv) => {
  for (let i = 0; i < 2000; i++) {
    n++;
    try {
      const q = gen(), all = JSON.stringify(q);
      const distinct = lang => new Set(q.choices.map(c => c[lang])).size === 4;
      if (q.choices.length !== 4 || !distinct('ko') || !distinct('en') || !(q.answer >= 0 && q.answer < 4) || /undefined|NaN|Infinity/.test(all)) throw new Error(all);
    } catch (e) { bad.push(`${u.id} L${lv + 1}: ${e.message}`); break; }
  }
});
console.log(`${ctx.MS.units.length} units, ${n} questions checked, ${bad.length} failures`);
if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
