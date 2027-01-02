/* 수학 기호판: 답칸을 누르면 화면 아래에 나오고, 분수·극한처럼 모양이 있는 것은 빈칸을 채워 넣음.
   답은 그냥 글로 저장함: 29/30, √(5), x^2, lim(x→3), ∫[0, 1], Σ(k=1 → n). 그래서 저장, 자동 채점, AI 채점 글이 그대로 됨 */
(function (G) {
  const MS = G.MS;

  /* ---------- 쓴 글 → 앱의 수식 표기 / typed text to app notation ---------- */
  const OPEN = { ')': '(', ']': '[' }, FN = /(sin|cos|tan|log|ln|lim|sec|csc|cot)$/i;
  const RUN = /[A-Za-z0-9.π²³θαβγλμσ!∞₀-₉ₙₖ]/;
  const whole = s => { if (s[0] !== '(' || s.slice(-1) !== ')') return false; let d = 0; for (let i = 0; i < s.length; i++) { if (s[i] === '(') d++; if (s[i] === ')' && !--d) return i === s.length - 1; } return false; };
  const strip = s => (whole(s) ? s.slice(1, -1).trim() : s);
  /* 나눗셈 왼쪽: 붙어 있는 곱을 모두. 2x/3, (x+1)(x-2)/3, x^2/4 */
  const leftOf = (s, end) => {
    let i = end;
    for (;;) {
      const c = s[i - 1];
      if (c === ')') { let d = 0, j = i - 1; for (; j >= 0; j--) { if (s[j] === ')') d++; if (s[j] === '(' && !--d) break; } if (j < 0) return i; i = j; }
      else if (c === '}') { const j = s.lastIndexOf('{', i); if (j < 0) return i; i = j; }
      else if (c === '∣') { const j = s.lastIndexOf('∣', i - 2); if (j < 0) return i; i = j; }
      else if (c && (RUN.test(c) || c === '√' || c === '∛' || c === '^' || (c === ',' && /\d/.test(s[i - 2]) && /^\d{3}/.test(s.slice(i))))) i--;
      else return i;
    }
  };
  /* 나눗셈 오른쪽: 한 덩어리만. 1/2x 는 ½x, 1/(2x) 는 2x 분의 1 */
  const rightOf = (s, at) => {
    const group = i => { const o = s[i], z = o === '(' ? ')' : '}'; let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === o) d++; if (s[j] === z && !--d) return j + 1; } return -1; };
    const atom = i => {
      if (s[i] === '(' || s[i] === '{') return group(i);
      if (s[i] === '√' || s[i] === '∛') return atom(i + 1);
      if (s[i] === '∣') { const j = s.indexOf('∣', i + 1); return j < 0 ? -1 : j + 1; }
      const m = /^(\d[\d.]*(?:,\d{3})*|[A-Za-zπθαβγλμσ][A-Za-zπθαβγλμσ₀-₉ₙₖ]*)/.exec(s.slice(i)); if (!m) return -1;
      const e = i + m[0].length;
      return /^[A-Za-z]$/.test(m[0]) && s[e] === '(' ? group(e) : e;
    };
    let e = atom(/[-−]/.test(s[at]) ? at + 1 : at); if (e < 0) return -1;
    while (/[²³!]/.test(s[e] || '')) e++;
    if (s[e] === '^') { const p = atom(/[-−]/.test(s[e + 1]) ? e + 2 : e + 1); if (p > 0) e = p; }
    return e;
  };
  const UNIT = /^(\d[\d.,]*)?(mm|cm|m|km|g|kg|mg|L|mL|l|ml|N|J|W)$/, PER = /^(s|h|min|hr|m|cm|km|L|mL|l|ml|g|kg|day)$/;
  const isWord = s => /[a-z]{3,}/.test(s.replace(/[(].*[)]/g, '')) || FN.test(s);
  const fractions = s => {
    let from = 0;
    for (;;) {
      const at = s.indexOf('/', from); if (at < 0) return s;
      let a = at, b = at + 1;
      if (s[a - 1] === ' ' && s[b] === ' ') { a--; b++; }
      const i = leftOf(s, a), j = i < a ? rightOf(s, b) : -1, l = s.slice(i, a), r = j > 0 ? s.slice(b, j) : '';
      /* 날짜(2027/1/2), 단위(km/h), 낱말(and/or)은 분수가 아님 */
      if (!l || !r || s[i - 1] === '/' || s[j] === '/' || (UNIT.test(l) && PER.test(r)) || isWord(l) || isWord(r) || (/^[a-z]{2}$/.test(l) && /^[a-z]{2}$/.test(r))) { from = at + 1; if (s[j] === '/') from = j + 1; continue; }
      const f = '{' + strip(l) + '|' + strip(r) + '}'; s = s.slice(0, i) + f + s.slice(j); from = i;
    }
  };
  const TO = '\\s*(?:→)\\s*';
  MS.answerText = text => String(text || '').split('\n').map(line => fractions(line
    .replace(/\|/g, '∣').replace(/[{}]/g, c => (c === '{' ? '｛' : '｝'))
    .replace(/[-−]>/g, '→').replace(/([)²³]|(?<![\w-])\d+|\b[a-z])-(?=\d+(?![\d-])|[(√]|[a-z]\b)/g, '$1−').replace(/<=/g, '≤').replace(/>=/g, '≥').replace(/!=/g, '≠')
    .replace(/(?<![A-Za-z])sqrt\s*(?=[(\d])/gi, '√').replace(/\bpi\b/gi, 'π').replace(/([\d)])\s*\*\s*(?=[\d(])/g, '$1 × ').replace(/∑/g, 'Σ')
    .replace(new RegExp('\\blim\\s*_?\\s*[\\[(]\\s*([^()\\[\\]→]+?)' + TO + '([^()\\[\\]]+?)\\s*[\\])]', 'gi'), 'lim ($1→$2)')
    .replace(new RegExp('\\blim\\s*_?\\s*([a-z])' + TO + '([-−]?(?:∞|[\\d.]+|[a-z])(?:[+\\-−](?=\\s|$))?)', 'gi'), 'lim ($1→$2)')
    .replace(/Σ\s*_?\s*[[(]\s*([a-z])\s*=\s*([^()[\]→]+?)\s*→\s*([^()[\]]+?)\s*[\])]/g, 'Σ ($1=$2 → $3)')
    .replace(/\b([A-Za-z]|log)_([A-Za-z0-9]+)/g, '$1_($2)')
    .replace(/√(\d+(?:\.\d+)?|[a-zπ])/g, '√($1)'))
    .replace(/｛/g, '{').replace(/｝/g, '}')).join('\n');

  /* ---------- 모양이 있는 것: 빈칸을 채우면 글로 바꿈 / shapes with boxes ---------- */
  const bare = s => /^(\d+(\.\d+)?|[A-Za-zπθ])$/.test(s), wrap = s => (bare(s) || whole(s) ? s : '(' + s + ')'), top = s => (/^[\dA-Za-zπ.]+$/.test(s) ? s : wrap(s));
  const SHAPES = {
    frac: { name: ['분수', 'Fraction'], icon: '<span class="fr"><span>□</span><span>□</span></span>', n: 2, names: [['위 (분자)', 'Top (numerator)'], ['아래 (분모)', 'Bottom (denominator)']], make: ([a, b]) => top(a) + '/' + wrap(b), view: b => '<span class="fr"><span>' + b[0] + '</span><span>' + b[1] + '</span></span>' },
    pow: { name: ['거듭제곱', 'Power'], icon: '<span>x<sup>□</sup></span>', n: 2, names: [['밑', 'Base'], ['지수', 'Exponent']], make: ([a, b]) => wrap(a) + '^' + (/^(\d+|[a-z])$/.test(b) ? b : whole(b) ? b : '(' + b + ')'), view: b => b[0] + '<sup>' + b[1] + '</sup>' },
    root: { name: ['제곱근', 'Square root'], icon: '√<span class="ov">□</span>', n: 1, names: [['루트 안', 'Under the root']], make: ([a]) => '√(' + a + ')', view: b => '<big>√</big>' + b[0] },
    lim: { name: ['극한', 'Limit'], icon: '<span class="lim"><span>lim</span><span>x→□</span></span>', n: 2, first: ['x', ''], names: [['변수', 'Variable'], ['가까이 가는 값', 'Approaches']], make: ([a, b]) => 'lim(' + a + '→' + b + ') ', view: b => '<span class="lim"><span>lim</span><span>' + b[0] + ' → ' + b[1] + '</span></span>' },
    int: { name: ['정적분', 'Definite integral'], icon: '∫<span class="lims"><span>□</span><span>□</span></span>', n: 2, names: [['위끝', 'Upper limit'], ['아래끝', 'Lower limit']], make: ([a, b]) => '∫[' + b + ', ' + a + '] ', view: b => '<big>∫</big><span class="pcol">' + b[0] + b[1] + '</span>' },
    sum: { name: ['합 시그마', 'Sum'], icon: '<span class="sig"><span>□</span><span>Σ</span><span>□</span></span>', n: 3, first: ['', 'k', '1'], names: [['끝 값', 'Last value'], ['변수', 'Variable'], ['첫 값', 'First value']], make: ([n, k, a]) => 'Σ(' + k + '=' + a + ' → ' + n + ') ', view: b => '<span class="sig"><span>' + b[0] + '</span><span>Σ</span><span>' + b[1] + ' = ' + b[2] + '</span></span>' },
    log: { name: ['로그', 'Logarithm'], icon: '<span>log<sub>□</sub></span>', n: 2, names: [['밑', 'Base'], ['진수', 'Number']], make: ([a, b]) => 'log_' + (/^\w+$/.test(a) ? a : '(' + a + ')') + ' ' + wrap(b), view: b => 'log<sub>' + b[0] + '</sub>' + b[1] },
    sub: { name: ['아래 첨자', 'Subscript'], icon: '<span>a<sub>□</sub></span>', n: 2, first: ['a', ''], names: [['글자', 'Letter'], ['첨자', 'Subscript']], make: ([a, b]) => a + '_' + (/^\w+$/.test(b) ? b : '(' + b + ')'), view: b => b[0] + '<sub>' + b[1] + '</sub>' },
    mat: { name: ['행렬', 'Matrix'], icon: '<span class="mat"><span><i>□</i><i>□</i></span><span><i>□</i><i>□</i></span></span>', n: 4, names: [['1행 1열', 'Row 1, column 1'], ['1행 2열', 'Row 1, column 2'], ['2행 1열', 'Row 2, column 1'], ['2행 2열', 'Row 2, column 2']], make: ([a, b, c, d]) => '⟦' + a + ', ' + b + '; ' + c + ', ' + d + '⟧', view: b => '<span class="mat"><span><i>' + b[0] + '</i><i>' + b[1] + '</i></span><span><i>' + b[2] + '</i><i>' + b[3] + '</i></span></span>' }
  };
  /* @ 는 모양, ‸ 는 넣은 뒤 커서가 갈 자리 */
  const TABS = [
    [['기본', 'Basic'], '@frac @pow @root ² ³ ° °C − × ÷ ± = ≠ < > ≤ ≥ ≈ π (‸) ∣‸∣ ∴ %'],
    [['도형', 'Geometry'], '@frac @root ° ∠ △ □ ⊥ ∥ ≅ ≡ ∽ π ² ³ cm² cm³ m² m³ ′ ∴'],
    [['함수·미적분', 'Calculus'], '@frac @pow @root @lim @int @sum @log @sub @mat ∞ → ∫ ′ dx ln␣ sin␣ cos␣ tan␣ θ π e ∂'],
    [['집합·확률', 'Sets, stats'], '@frac @pow @sub ∈ ∉ ⊂ ⊄ ∪ ∩ ∅ ∣ ! nCr nPr x̄ p̂ μ σ Σ χ²'],
    [['그리스', 'Greek'], 'α β γ δ ε θ λ μ π ρ σ φ ω Δ Σ Ω']
  ];

  /* lang() 은 지금 화면의 말, folded/fold 는 접어 둔 것을 기억 */
  MS.mathPad = ({ lang, folded, fold }) => {
    const T = v => v[lang() === 'ko' ? 0 : 1], box = document.createElement('div');
    box.className = 'mpad'; box.hidden = true; box.setAttribute('role', 'toolbar'); document.body.append(box);
    let field = null, last = null, tab = 0, shape = null;
    /* 글자를 커서 자리에. execCommand 는 되돌리기(Ctrl+Z)가 됨 */
    const put = (el, text) => {
      const [a, b] = text.split('‸'), s = a + (b || '');
      el.focus({ preventScroll: true });
      let ok = false; const was = el.value; try { ok = document.execCommand('insertText', false, s) && el.value !== was; } catch (e) { /* 아래에서 */ }
      if (!ok) { el.setRangeText(s, el.selectionStart, el.selectionEnd, 'end'); el.dispatchEvent(new Event('input', { bubbles: true })); }
      if (b) { const p = el.selectionStart - b.length; el.setSelectionRange(p, p); }
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    const dock = () => {
      const v = window.visualViewport; box.style.bottom = v ? Math.max(0, window.innerHeight - v.height - v.offsetTop) + 'px' : 0;
      document.body.style.paddingBottom = box.hidden ? '' : box.offsetHeight + 20 + 'px';
    };
    /* 기호판이나 휴대폰 키보드에 답칸의 커서 줄이 가리면 조금 올림 */
    const reveal = () => {
      if (!field || box.hidden) return;
      const r = field.getBoundingClientRect(), line = field.tagName === 'TEXTAREA' ? 32 * field.value.slice(0, field.selectionStart).split('\n').length : r.height, over = r.top + Math.min(line, r.height) + 14 - box.getBoundingClientRect().top;
      if (over > 0) window.scrollBy(0, over);
    };
    const html = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    const draw = () => {
      box.setAttribute('aria-label', T(['수학 기호판', 'Math keys']));
      if (folded()) { box.className = 'mpad shut'; box.innerHTML = '<button data-fold>√ ' + T(['수학 기호', 'Math keys']) + '</button>'; return dock(); }
      box.className = 'mpad';
      const S = shape && SHAPES[shape];
      box.innerHTML = (S ? '<form class="mform"><b>' + T(S.name) + '</b><span class="mview">' + S.view(S.names.map((n, i) => '<input size="5" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + T(n) + '" title="' + T(n) + '" value="' + html((S.first || [])[i] || '') + '">')) + '</span><span class="mgo"><button class="primary" type="submit">' + T(['넣기', 'Insert']) + '</button><button type="button" data-cancel>' + T(['취소', 'Cancel']) + '</button></span></form>' : '') +
        '<div class="mtabs">' + TABS.map(([n], i) => '<button data-tab="' + i + '" aria-pressed="' + (i === tab) + '" class="' + (i === tab ? 'on' : '') + '">' + T(n) + '</button>').join('') + '<button data-fold aria-label="' + T(['기호판 접기', 'Hide math keys']) + '">▾</button></div>' +
        '<div class="mkeys">' + TABS[tab][1].split(' ').map(k => (k[0] === '@' ? '<button class="shape" data-shape="' + k.slice(1) + '" title="' + T(SHAPES[k.slice(1)].name) + '" aria-label="' + T(SHAPES[k.slice(1)].name) + '">' + SHAPES[k.slice(1)].icon + '</button>' : '<button data-key="' + html(k) + '">' + html(k.replace('‸', ' ').replace('␣', '')) + '</button>')).join('') + '</div>';
      const f = box.querySelector('form'); if (f) f.onsubmit = e => { e.preventDefault(); insert(); };
      dock();
    };
    const boxes = () => [...box.querySelectorAll('.mview input')];
    const close = () => { shape = null; last = field; draw(); if (field) field.focus({ preventScroll: true }); };
    const insert = () => {
      const list = boxes(), v = list.map(x => x.value.trim()), miss = list.find(x => !x.value.trim());
      if (miss) { miss.focus(); miss.classList.add('need'); return; }
      const s = SHAPES[shape].make(v), before = field.value.slice(0, field.selectionStart).slice(-1), after = field.value.slice(field.selectionEnd)[0] || '';
      /* 앞뒤 글자와 붙어 다른 수가 되지 않게: 2 다음의 1/2 은 "2 1/2" */
      const text = (/[A-Za-z0-9)π²³]/.test(before) && /^[A-Za-z0-9(]/.test(s) ? ' ' : '') + s + (/[A-Za-z0-9(]/.test(after) && !/\s$/.test(s) ? ' ' : '');
      close(); put(field, text); reveal();
    };
    const open = k => {
      const e = field, sel = e.value.slice(e.selectionStart, e.selectionEnd);
      /* 빈칸 안에서 또 모양을 누르면 글로 넣음 */
      if (shape && last && last !== field) { put(last, { frac: '(‸)/()', pow: '^(‸)', root: '√(‸)', lim: 'lim(x→‸) ', int: '∫[‸, ] ', sum: 'Σ(k=1 → ‸) ', log: 'log_(‸) ', sub: '_(‸)', mat: '⟦‸, ; , ⟧' }[k]); return; }
      shape = k; draw(); const l = boxes();
      if (sel && !/\n/.test(sel) && !(SHAPES[k].first || [])[0]) l[0].value = sel;
      (l.find(x => !x.value) || l[0]).focus({ preventScroll: true }); reveal();
    };
    /* 단추를 눌러도 답칸의 커서와 휴대폰 키보드가 그대로 */
    box.addEventListener('pointerdown', e => { if (e.target.closest('button')) e.preventDefault(); });
    box.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); });
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !field) return;
      const d = b.dataset;
      if (d.key) { put(last && last.isConnected ? last : field, d.key.replace('␣', ' ')); reveal(); }
      else if (d.shape) open(d.shape);
      else if (d.tab) { const keep = boxes().map(x => x.value), at = boxes().indexOf(last); tab = +d.tab; draw(); boxes().forEach((x, i) => { x.value = keep[i]; }); if (at >= 0) { last = boxes()[at]; last.focus({ preventScroll: true }); } }
      else if ('fold' in d) { fold(!folded()); shape = null; last = field; draw(); field.focus({ preventScroll: true }); reveal(); }
      else if ('cancel' in d) close();
    });
    box.addEventListener('keydown', e => {
      if (e.key === 'Escape' && shape) { e.preventDefault(); close(); }
      if (e.key === 'Enter' && !e.isComposing && e.target.tagName === 'INPUT') { const l = boxes(), n = l.slice(l.indexOf(e.target) + 1).find(x => !x.value); e.preventDefault(); if (n) n.focus(); else insert(); }
    });
    const hide = () => { box.hidden = true; shape = null; field = last = null; dock(); };
    /* 누르고 있는 동안 기호판을 치우면 화면이 밀려 "제출하기" 같은 단추가 눌리지 않으므로, 손을 뗀 뒤에 치움 */
    let down = false;
    const away = () => { const a = document.activeElement; if (!box.hidden && a !== field && !box.contains(a)) hide(); };
    document.addEventListener('pointerdown', () => { down = true; }, true);
    ['pointerup', 'pointercancel'].forEach(n => document.addEventListener(n, () => { down = false; setTimeout(away, 30); }, true));
    document.addEventListener('focusin', e => {
      const t = e.target;
      if (t.matches('[data-text]') && !t.readOnly) { if (field !== t) { field = t; shape = null; box.hidden = false; draw(); } last = t; setTimeout(reveal, 60); }
      else if (box.contains(t)) { if (t.tagName === 'INPUT') last = t; }
      else if (!box.hidden && !down) hide();
    });
    document.addEventListener('focusout', () => setTimeout(() => { const a = document.activeElement; if (!box.hidden && a !== field && !box.contains(a) && !down && document.hasFocus()) hide(); }, 120));
    window.addEventListener('hashchange', hide);
    if (window.visualViewport) { const f = () => { if (!box.hidden) dock(); }; visualViewport.addEventListener('resize', () => { f(); reveal(); }); visualViewport.addEventListener('scroll', f); }
    return { hide };
  };
})(typeof window !== 'undefined' ? window : globalThis);
