/* 앱의 1차 채점: 풀이 문제의 채점 기준마다 학생이 쓴 글에서 식, 값, 낱말을 찾음. 인터넷도 AI도 쓰지 않음.
   식은 글자가 아니라 값으로 견줌: 모르는 수에 여러 수를 넣어 보아 늘 같으면 같은 식 (x = 5 와 5 = x, 2x + 4 = 10 과 x + 2 = 5).
   판정: 'ok' 찾음, 'ask' 앱이 정할 수 없어 사람이 볼 것 (말로 쓴 설명, 일부만 찾은 것), 'no' 못 찾음 */
(function (G) {
  const MS = G.MS;
  const SEEDS = [1, 2, 3], FN = 'arcsin|arccos|arctan|sinh|cosh|tanh|sin|cos|tan|sec|csc|cot|log|ln|exp';

  /* ---------- 식 읽기 / parser. 읽지 못하면 null ---------- */
  const hash = (s, k) => { let h = 2166136261 ^ (k * 7919); for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 1540483477); h ^= h >>> 15; return 0.35 + ((h >>> 0) % 100003) / 100003 * 2.3; };
  const SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
  const choose = (n, r) => { let v = 1; for (let i = 0; i < r; i++) v = v * (n - i) / (i + 1); return v; };
  const fact = n => { if (!(n >= 0 && n < 171) || Math.abs(n - Math.round(n)) > 1e-9) return NaN; let v = 1; for (let i = 2; i <= Math.round(n); i++) v *= i; return v; };
  const TRIG = { sin: Math.sin, cos: Math.cos, tan: Math.tan, sec: x => 1 / Math.cos(x), csc: x => 1 / Math.sin(x), cot: x => 1 / Math.tan(x), sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh };
  const ARC = { arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan, ln: Math.log, exp: Math.exp };
  const parse = s => {
    let i = 0, bars = 0; const ws = () => { while (s[i] === ' ') i++; }, bad = () => { throw 0; }, eat = c => { ws(); if (s[i] !== c) bad(); i++; };
    const sum = () => { let a = prod(); for (;;) { ws(); const c = s[i]; if (c === '+') { i++; const l = a, r = prod(); a = k => l(k) + r(k); } else if (c === '-') { i++; const l = a, r = prod(); a = k => l(k) - r(k); } else if (c === '±') { i++; const l = a, r = prod(); a = k => l(k) + hash('±', k) * r(k); } else return a; } };
    const starts = () => { ws(); return i < s.length && (/[\d.A-Za-zα-ωΑ-ΩΔ∠△{(√∛]/.test(s[i]) || (s[i] === '∣' && !bars)); };
    const prod = () => { let a = unary(); for (;;) { ws(); const c = s[i]; if (c === '×') { i++; const l = a, r = unary(); a = k => l(k) * r(k); } else if (c === '/' || c === '÷') { i++; const l = a; let r = unary(); if (c === '÷') while (starts()) { const u = r, v = power(); r = k => u(k) * v(k); } const d = r; a = k => l(k) / d(k); } else if (starts()) { const l = a, r = power(); a = k => l(k) * r(k); } else return a; } };
    const unary = () => { ws(); if (s[i] === '-') { i++; const r = unary(); return k => -r(k); } if (s[i] === '+') { i++; return unary(); } if (s[i] === '±') { i++; const r = unary(); return k => hash('±', k) * r(k); } return power(); };
    const expo = () => { ws(); if (s[i] === '-') { i++; const r = atom(); return k => -r(k); } return atom(); };
    const post = a => { for (;;) { const c = s[i]; if (c in SUP) { let n = ''; while (s[i] in SUP) n += SUP[s[i++]]; const l = a; a = k => l(k) ** +n; } else if (c === '!') { i++; const l = a; a = k => fact(l(k)); } else if (c === '°') i++; else if (c === '%') { i++; const l = a; a = k => l(k) / 100; } else if (c === '^') { i++; const l = a, r = expo(); a = k => l(k) ** r(k); } else return a; } };
    const power = () => post(atom());
    /* 함수의 괄호 없는 대상: sin 2x, ln 3 */
    const arg = () => { ws(); const at = i; let a; if (s[i] === '(') { i++; a = sum(); eat(')'); } else { a = unary(); while (/[\dA-Za-zα-ω{(√]/.test(s[i] || '') && !new RegExp('^(' + FN + ')').test(s.slice(i))) { const l = a, r = power(); a = k => l(k) * r(k); } } return [a, /°/.test(s.slice(at, i))]; };
    const atom = () => {
      ws(); const r = s.slice(i); let m;
      if ((m = /^(\d+)(C|P)(\d+)/.exec(r))) { i += m[0].length; const n = +m[1], q = +m[3], v = m[2] === 'C' ? choose(n, q) : choose(n, q) * fact(q); return () => v; }
      if ((m = /^(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?|\.\d+)…?/.exec(r))) { i += m[0].length; const v = +m[1].replace(/,/g, ''); return () => v; }
      if (s[i] === '(') { i++; const a = sum(); eat(')'); return a; }
      if (s[i] === '{') { i++; const a = sum(); eat('|'); const b = sum(); eat('}'); return k => a(k) / b(k); }
      if (s[i] === '∣') { i++; bars++; const a = sum(); bars--; eat('∣'); return k => Math.abs(a(k)); }
      if ((m = /^⟨[^⟩]*⟩/.exec(r))) { i += m[0].length; return k => hash(m[0], k); }
      if (s[i] === '√' || s[i] === '∛') { const c = s[i++]; const a = atom(); return c === '√' ? k => Math.sqrt(a(k)) : k => Math.cbrt(a(k)); }
      if ((m = new RegExp('^(' + FN + ')(?![a-z]{2})').exec(r))) {
        i += m[0].length; const f = m[1]; let base = null, pw = null;
        if (f === 'log') { const u = /^(?:_\(([^()]*)\)|_(\w)|([₀-₉]+))/.exec(s.slice(i)); if (u) { i += u[0].length; const t = (u[1] || u[2] || u[3]).replace(/[₀-₉]/g, c => c.charCodeAt(0) - 8320), b = parse(t); if (!b) bad(); base = b; } }
        ws(); if (s[i] === '^') { i++; pw = expo(); } else if (s[i] in SUP) { const n = SUP[s[i++]]; pw = () => n; }
        const [a, deg] = arg(), g = TRIG[f] ? k => TRIG[f](a(k) * (deg ? Math.PI / 180 : 1)) : ARC[f] ? k => ARC[f](a(k)) : base ? k => Math.log(a(k)) / Math.log(base(k)) : k => Math.log10(a(k));
        return pw ? k => (ARC[f] === undefined && pw(k) === -1 ? NaN : g(k) ** pw(k)) : g;
      }
      if ((m = /^([∠△]?[A-Za-zα-ωΑ-ΩΔ])([\u0302\u0304\u0305]?)((?:_\([^()]*\)|_\w|[₀-₉ₙₖₐₓ]+)?)([′″']*)/.exec(r))) {
        i += m[0].length; const name = m[1].replace(/[∠△]/, '') + m[2] + m[3].replace(/[_()]/g, '').replace(/[₀-₉]/g, c => c.charCodeAt(0) - 8320) + m[4].replace(/'/g, '′').replace(/″/g, '′′');
        if (name === 'π') return () => Math.PI; if (name === 'e') return () => Math.E;
        /* f(x), P(A): 이름과 안의 값으로 정해지는 수 */
        if (s[i] === '(' && (/^([fghFGHPEVNBSTLCRvas]|.*′)/.test(name) || (/^[xyr]$/.test(name) && /^\(\d+\)/.test(s.slice(i))))) { const at = i; let d = 0, j = i; for (; j < s.length; j++) { if (s[j] === '(') d++; if (s[j] === ')' && !--d) break; } if (d) bad(); const inner = s.slice(at + 1, j), a = parse(inner); i = j + 1; return k => { const v = a ? a(k) : NaN; return hash(name + '(' + (Number.isFinite(v) ? v.toPrecision(9) : inner.replace(/ /g, '')), k); }; }
        return k => hash(name, k);
      }
      return bad();
    };
    try { const a = sum(); ws(); return i === s.length ? a : null; } catch (e) { return null; }
  };

  /* ---------- 글에서 식 골라내기 / find the math in a sentence ---------- */
  const SMALL = new Set('is at so of to in by or if as an be no we it on do up he my us am go me vs cm km kg mm ml'.split(' '));
  const CUT = '\u0001', NAME = /^⟨[^⟩]*⟩$/, REL = /(≤|≥|≠|≈|=|<|>)/;
  /* "넓이는 24", "중앙값 = 9" 의 이름은 모르는 수 하나로 봄 */
  const label = s => s.replace(/([가-힣]+)\s*(?:\([^()\d]*\)\s*)?(?==|≈)/g, (_, w) => CUT + '⟨' + w + '⟩ ').replace(/([가-힣]+?)(은|는|이|가)\s+(?=(?:약\s*)?[-\u2212]?[\d√{(])/g, (_, w) => CUT + '⟨' + w + '⟩ = ').replace(/([A-Za-z]{3,})\s*(?==|≈)/g, (_, w) => (new RegExp('^(' + FN + ')$').test(w) || /^[A-Z]+$/.test(w) ? _ : CUT + '⟨' + w.toLowerCase() + '⟩ '));
  const clean = s => label(String(s).replace(/\.{2,}/g, '…').replace(/(?<![\d.,])\d{1,3}(?: \d{3})+(?![\d])/g, m => m.replace(/ /g, '')).replace(/((?:^|[^A-Za-z])[a-z]\s*=\s*[-\u2212]?[\d.]+) : /g, '$1; ').replace(/([\d)}…])\s+(?=(?:[A-Za-z]|[\d{][^\s=]*)\s*=)|(?<![\^_]\d*)(\d…?)\s+(?=\d)/g, (_, a, b) => (a || b) + CUT).replace(/([\d)}A-Za-zπ²³]) : (?=[\d({√A-Za-z])/g, '$1 ÷ ')).replace(/⟦[^⟧]*⟧/g, m => '⟦' + m.slice(1, -1).replace(/;/g, ',') + '⟧').replace(/\u2212|–|—/g, '-').replace(/[*·∙⋅]/g, '×').replace(/[‘’`]/g, "'").replace(/\|(?![^{}]*\})/g, '∣').replace(/[①-⑳“”"「」]/g, CUT).replace(/\$/g, '').replace(/H([₀ₐ₁])\s*:/g, CUT)
    .replace(/°\s*C\b/g, '').replace(/\(\s*(mm|cm|km|m|kg|g|mL|L|s|h|N|J|W|m\/s|km\/h)[²³]?(\^[23])?\s*\)/g, ' ')
    .replace(/([\d)}π…])\s*(mm|cm|km|kg|mg|mL|ml)([²³]|\^[23])?(\/\s*(s|h|min|mL|L|m|cm)([²³]|\^[23])?)?(?![A-Za-z])/g, '$1 ')
    .replace(/([\d)}π…])( ?)(m|g|s|h|L|N|J|W)([²³]|\^[23])?(\/\s*(s|h|min|L|m)([²³]|\^[23])?)?(?!\s*[+×/^=<>≤≥≈≠({√-]|[A-Za-z\d²³₀-₉'′)])/g, '$1 ')
    .replace(new RegExp('⟨[^⟩]*⟩|[A-Za-z]+', 'g'), (w, at, all) => (w[0] === '⟨' ? w : new RegExp('^(' + FN + ')([a-z])?$').test(w) ? w.replace(new RegExp('^(' + FN + ')([a-z])$'), '$1 $2') : /^[A-Z]{1,4}$/.test(w) && w !== 'AA' && w !== 'SAS' && w !== 'SSS' && w !== 'ASA' && w !== 'GCD' && w !== 'LCM' && w !== 'GCF' ? w : w.length === 1 ? (w === 'a' && /(^|\s)$/.test(all.slice(0, at)) && /^ [a-z]{3}/.test(all.slice(at + 1)) ? CUT : w) : w.length === 2 && !SMALL.has(w.toLowerCase()) && !/^[A-Z][a-z]$/.test(w) ? w : /^[xyzabc]{3}$/.test(w) || /^[a-z]{1,2}[A-Z]{1,2}$/.test(w) ? w : CUT))
    .replace(/⟨[^⟩]*⟩|[가-힣ㄱ-ㅎㅏ-ㅣ]+/g, m => (m[0] === '⟨' ? m : CUT)).replace(/[;:→⇒∴∵?\n]|\.(?=\s|$)|!(?=\s*$)/g, CUT);
  const trim = s => { s = s.trim(); for (;;) { const was = s; s = s.replace(/^[+×/÷,)}=<>≤≥≈≠\s]+/, m => (/[<>≤≥≈]/.test(m) && !/[,)}]/.test(m) ? m.trim() : '')).replace(/[-+×/÷,({=<>≤≥≈≠\s]+$/, ''); if (s === was) return s; } };
  /* 짝이 없는 괄호는 글의 괄호이므로 거기서 자름 */
  const loose = s => { const st = [], cut = []; for (let i = 0; i < s.length; i++) { if (s[i] === '(') st.push(i); if (s[i] === ')' && st.pop() === undefined) cut.push(i); } const at = cut.concat(st).sort((a, b) => a - b), o = []; let b = 0; at.forEach(x => { o.push(s.slice(b, x)); b = x + 1; }); return o.concat(s.slice(b)); };
  const commas = s => { const o = []; let d = 0, b = ''; for (let i = 0; i < s.length; i++) { const c = s[i]; if ('({[⟦'.includes(c)) d++; if (')}]⟧'.includes(c)) d--; if (c === ',' && d <= 0 && !(/\d/.test(s[i - 1] || '') && /^\d{3}(?!\d)/.test(s.slice(i + 1)))) { o.push(b); b = ''; } else b += c; } return o.concat(b); };
  /* 글자로 견줄 때의 모양: 곱셈표와 빈칸을 없애고 곱하는 차례를 맞춤 */
  const shape = s => { let t = s.replace(/\s/g, '').replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '$1/$2').replace(/\^2(?!\d)/g, '²').replace(/\^3(?!\d)/g, '³').replace(/√\((\w+)\)/g, '√$1').replace(/°|…/g, ''); if (/×/.test(t) && !/[+\-/]/.test(t)) t = t.split('×').sort().join('×'); t = t.replace(/×(?!\d)|(?<!\d)×/g, ''); const f = t.match(/(?:\((?:[^()]|\([^()]*\))*\)|\d+|[a-zα-ω])(?:[²³]|\^\d+|\^\([^()]*\))?/g); return f && f.length > 1 && f.join('') === t && /\(/.test(t) ? f.sort().join('') : t; };
  const lit = s => { const m = /^-?\s*((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?)…?%?°?$/.exec(s.trim()); return m ? { d: m[2] ? m[2].length : 0, sig: m[1].replace(/[.,]/g, '').replace(/^0+/, '').length } : null; };
  const side = raw => {
    const s = raw.trim(), o = { s, shape: shape(s), lit: lit(s), v: null, pct: /%$/.test(s) };
    if (/^[(⟦].*,.*[)⟧]$/.test(s) && commas(s.slice(1, -1)).length > 1) { const f = commas(s.slice(1, -1)).map(parse); if (f.every(Boolean)) { o.v = SEEDS.map(k => f.reduce((a, g, i) => a + g(k) * (i * 7.13 + 1.37), 0)); o.tuple = true; } }
    else { const f = parse(s); if (f) o.v = SEEDS.map(f); }
    if (o.v && !o.v.every(Number.isFinite)) o.v = null;
    o.num = !!o.v && !o.tuple && o.v.every(x => Math.abs(x - o.v[0]) < 1e-9 * (1 + Math.abs(x)));
    return o;
  };
  const chains = text => clean(text).split(CUT).flatMap(loose).flatMap(commas).map(trim).filter(s => /[\dA-Za-zα-ωπ∞]/.test(s)).map(s => { const p = s.split(REL); const sides = [], ops = []; p.forEach((x, i) => { if (i % 2) ops.push(x); else sides.push(side(x)); }); return { s, sides, ops, rel: ops.length > 0 }; });

  /* ---------- 견주기 / compare ---------- */
  const near = (a, b) => {
    if (!a.v || !b.v) return false;
    const close = t => a.v.every((x, i) => Math.abs(x - b.v[i]) <= Math.max(1e-9 * (1 + Math.abs(x)), t));
    if (close(0)) return true;
    if (!a.num || !b.num) return false;
    /* 반올림한 값: 유효숫자 3자리부터 (2자리는 소수일 때만 정확한 식과 견줌) */
    const tol = l => 0.5 * 10 ** -l.d * 1.001; let t = 0;
    if (a.lit && b.lit) { const c = a.lit.d < b.lit.d ? a.lit : b.lit; if (c.d && c.sig >= 3) t = tol(c); } else { const l = a.lit || b.lit; if (l && l.d && l.sig >= 2) t = tol(l); }
    return t > 0 && close(t);
  };
  const same = (a, b) => (a.shape !== '' && a.shape === b.shape) || near(a, b) || (a.pct !== b.pct && a.num && b.num && Math.abs(a.v[0] * (a.pct ? 100 : 1) - b.v[0] * (b.pct ? 100 : 1)) < 1e-9);
  /* 두 관계식이 같은 뜻인지: (왼쪽 − 오른쪽)의 비가 늘 일정 */
  const kind = op => (op === '=' || op === '≈' ? 'e' : op === '≠' ? 'n' : /[<>]/.test(op) ? 's' : 'w');
  const pair = (c, i, j = i + 1) => { const a = c.sides[i], b = c.sides[j], op = c.ops[i], flip = op === '<' || op === '≤'; return { a, b, k: kind(op), d: a.v && b.v && !a.tuple && !b.tuple ? a.v.map((x, n) => (flip ? b.v[n] - x : x - b.v[n])) : null }; };
  const pairs = c => { const o = []; c.ops.forEach((_, i) => o.push(pair(c, i))); if (c.ops.length > 1 && c.ops.every(x => kind(x) === 'e')) for (let i = 0; i < c.sides.length; i++) for (let j = i + 2; j < c.sides.length; j++) o.push({ a: c.sides[i], b: c.sides[j], k: 'e', d: c.sides[i].v && c.sides[j].v && !c.sides[i].tuple && !c.sides[j].tuple ? c.sides[i].v.map((x, n) => x - c.sides[j].v[n]) : null }); return o; };
  /* 다 푼 꼴 (x = 10) 은 푸는 중의 식 (3x = 30) 과 같은 단계로 보지 않음 */
  const solved = p => [[p.a, p.b], [p.b, p.a]].some(([x, y]) => /^([A-Za-zα-ω][₀-₉]?′*|⟨.*⟩)$/.test(x.s) && y.num);
  const sameRel = (p, q) => {
    if (p.k !== q.k || solved(p) !== solved(q)) return false;
    if (same(p.a, q.a) && same(p.b, q.b) || (p.k === 'e' || p.k === 'n') && same(p.a, q.b) && same(p.b, q.a)) return !(p.a.num && p.b.num) || p.a.shape === q.a.shape || p.b.shape === q.b.shape;
    if (!p.d || !q.d || p.d.some(x => Math.abs(x) < 1e-9) || q.d.some(x => Math.abs(x) < 1e-9)) return false;
    const r = p.d.map((x, i) => x / q.d[i]); return r.every(x => Math.abs(x - r[0]) < 1e-7 * Math.abs(r[0])) && (p.k === 'e' || p.k === 'n' || r[0] > 0) && !(p.a.num && p.b.num);
  };

  /* ---------- 낱말 / words ---------- */
  const STOP = new Set('그리고 그러므로 따라서 때문 이므로 있다 없다 한다 된다 이다 아니다 있음 없음 것이다 수가 모두 그래서 경우 대한 대하여 바르게 고쳤다 확인 예를 들어 하면 으로 에서 이라 보다 같은 같다 또는 설명 설명한다 that this with from have will which when then than they them their there what where your only also each both same must does into because therefore would could should gives give means example check corrects using used uses'.split(' '));
  const JOSA = /(으로부터|이므로|으로서|으로써|에서는|까지는|입니다|합니다|습니다|이라고|라고|이라서|해야|하므로|되므로|이고|이며|에서|에게|으로|까지|부터|보다|처럼|마다|이나|하면|하는|하여|해서|하고|한다|된다|이다|는다|린다|진다|이라|라면|이면|라서|므로|지만|은|는|이|가|을|를|의|에|도|로|와|과|만|면|고|며|서|함|됨|임|음|해|한|할|된|될|다|나|야)$/;
  const words = s => { const o = new Set(); (String(s).match(/[가-힣]{2,}/g) || []).forEach(w => { if (STOP.has(w)) return; let t = w; for (let k = 0; k < 2; k++) { const n = t.replace(JOSA, ''); if (n.length >= 2) t = n; else break; } if (!STOP.has(t)) o.add(t); }); (String(s).toLowerCase().match(/[a-z]{4,}/g) || []).forEach(w => { if (!STOP.has(w)) o.add(w.replace(/(ing|ies|ed|es|s|ly)$/, '').slice(0, 6)); }); return [...o]; };
  const covered = (crit, text, asked) => { const t = text.toLowerCase(), w = words(crit); let all = 0, got = 0, hits = 0; w.forEach(x => { const n = asked.includes(x) ? 0.4 : 1; all += n; if (t.includes(x)) { got += n; if (n === 1) hits++; } }); return { part: all ? got / all : 0, hits, n: w.length }; };

  /* ---------- 기준 하나 / one criterion ---------- */
  const alike = (p, q) => p.k === q.k && ((p.a.shape === q.a.shape && p.b.shape === q.b.shape) || (p.k === 'e' && p.a.shape === q.b.shape && p.b.shape === q.a.shape));
  /* 계산이 맞지 않는 줄 (3 + 2 = 6): 중간 값은 버리고 학생이 낸 끝 값만 봄 */
  const wrong = c => c.rel && c.ops.every(o => kind(o) === 'e') && c.sides.some((a, i) => i && a.num && c.sides[i - 1].num && !same(a, c.sides[i - 1]) && Math.abs(a.v[0] - c.sides[i - 1].v[0]) > 1e-6 + (c.ops[i - 1] === '≈' ? 0.02 : 0.005) * Math.abs(a.v[0]));
  const settle = c => { if (!wrong(c)) return c; const last = c.sides[c.sides.length - 1], f = c.sides[0]; return f.num || c.sides.length < 2 ? { s: last.s, sides: [last], ops: [], rel: false, cut: true } : { s: c.s, sides: [f, last], ops: ['='], rel: true, cut: true }; };
  const PLAIN = /^(잘못된 곳을 정확히|규칙이나 수의 예를|Points to exactly|Explains why, using a rule)/;
  const judge = (crit, text, mine, given, asked) => {
    const body = crit.replace(/^(바르게 고쳤다|Corrects it):\s*/, '');
    if (PLAIN.test(body)) return 'ask';
    const gp = given.flatMap(pairs), gs = given.flatMap(c => c.sides), mp = mine.flatMap(pairs), ms = mine.flatMap(c => c.sides);
    const inGiven = x => gs.some(g => same(g, x)), shown = x => gs.some(g => g.shape === x.shape), cs = chains(body), rel = cs.filter(c => c.rel);
    const met = c => {
      const eq = c.ops.every(o => kind(o) === 'e'), last = c.sides[c.sides.length - 1], first = c.sides[0];
      if (!eq) return pairs(c).every(p => mp.some(q => (gp.some(g => sameRel(g, p)) ? alike : sameRel)(p, q)));
      /* 문제에 없던 결과 값이나 식이 답에 있으면 됨 */
      if (!inGiven(last) && last.s && !(last.lit && last.lit.sig < 2 && !last.lit.d) && ms.some(x => same(x, last)) && (last.num || ms.some(x => x.shape === last.shape) || !gs.some(g => near(g, last)))) return true;
      const ends = { a: first, b: last, k: 'e', d: first.v && last.v && !first.tuple && !last.tuple ? first.v.map((x, n) => x - last.v[n]) : null };
      if (mp.some(q => (gp.some(g => sameRel(g, ends)) ? alike : sameRel)(ends, q))) return true;
      if (NAME.test(first.s) && last.num && mine.some(m => m.rel && m.sides.length > 1 && same(m.sides[m.sides.length - 1], last) && (NAME.test(m.sides[0].s) ? m.sides[0].s === first.s : m.sides[0].num && !shown(m.sides[0])))) return true;
      /* 한 자리 수나 문제에 있던 값: 학생의 식이 그 값으로 끝나거나, 같은 모양이 식 안에 있어야 함 */
      return mine.some(m => m.rel && m.sides.length > 1 && (() => { const e = m.sides[m.sides.length - 1]; return e.shape === last.shape && !(gp.some(g => sameRel(g, pair(m, m.sides.length - 2)))) && c.sides.slice(0, -1).some(x => m.sides.slice(0, -1).some(y => same(x, y))); })()) || (!last.lit && last.shape.length > 2 && !gs.some(g => g.shape === last.shape) && ms.some(x => x.shape === last.shape)) || (!!last.lit && !inGiven(last) && mine.some(m => !m.rel && same(m.sides[0], last)));
    };
    const isGiven = c => pairs(c).every(p => gp.some(g => alike(g, p))), cov = covered(body, text, asked);
    let need = rel.filter(c => !isGiven(c)), got;
    if (need.length) {
      got = need.map(met); const n = got.filter(Boolean).length;
      return got[got.length - 1] && n >= need.length / 2 ? 'ok' : n ? 'ask' : cov.part >= 0.7 && cov.hits >= 2 ? 'ask' : 'no';
    }
    need = cs.filter(c => !c.rel && !shown(c.sides[0]) && (/\d/.test(c.s) || c.s.length > 2));
    if (need.length) {
      const n = need.filter(c => ms.some(x => (inGiven(c.sides[0]) ? x.shape === c.sides[0].shape : same(x, c.sides[0])))).length / need.length, wordy = cov.n >= 4;
      if (n >= 0.7) return wordy && cov.part < 0.2 ? 'ask' : 'ok';
      return wordy || n ? 'ask' : 'no';
    }
    return cov.part >= 0.6 && cov.hits >= 2 ? 'ok' : 'ask';
  };

  /* q 문제, j 부분 번호, typed 쓴 답 → 기준마다 판정. 쓴 답이 없으면 null */
  const BEST = { ok: 2, ask: 1, no: 0 };
  MS.preMark = (q, j, typed) => {
    const text = MS.answerText(String(typed || '').replace(/sqrt/gi, '√')).trim(); if (!text) return null;
    const x = q.parts[j], mine = chains(text).map(settle), ask = [q.q, q.said].concat(q.parts.slice(0, j + 1).map(p => p.q)).filter(Boolean);
    const given = ask.flatMap(v => chains(v.ko || v)), asked = ask.flatMap(v => words((v.ko || v) + ' ' + (v.en || '')));
    return x.pts.map(v => { const r = [...new Set([v.ko || v, v.en || v.ko || v])].map(s => judge(String(s), text, mine, given, asked)); return r.sort((a, b) => BEST[b] - BEST[a])[0]; });
  };
  /* 계산이 맞지 않아 보이는 줄 */
  MS.preSlips = typed => chains(MS.answerText(String(typed || '').replace(/sqrt/gi, '√'))).filter(c => wrong(c) && !/lim|∫|Σ|∑|→/.test(c.s) && !c.sides.some((a, i) => i && a.num && c.sides[i - 1].num && /^-?(1|10|100|1000|10000|100000|60|3600|24|0\.1|0\.01|0\.001)$/.test(String(+(a.v[0] / c.sides[i - 1].v[0]).toPrecision(6)).replace(/^0\.0166667$/, '60'))) && !c.sides.every(a => a.lit)).map(c => c.s);
  MS.preParse = { chains, parse, words };
})(typeof window !== 'undefined' ? window : globalThis);
