/* 두 언어가 함께 쓰는 그림 글자와 짧은 식을 영어 화면에서 영어로만 보여 줌.
   MS.enText(글) · MS.enArt(svg). 한글이 조금이라도 남으면 어색하게 섞이지 않게 원래 글을 그대로 둠 */
(function (G) {
  const MS = G.MS, KO = /[가-힣]/;
  /* 순서대로 바꿈: 통째로 바꿀 말 → "한글 / English" → "한글 english" → 낱말 */
  const RULES = [
    [/(\d+ ÷ \d+|\([^()]*\) ÷ \d+) 의 나머지를 이용 \/ use the remainder/g, 'use the remainder of $1'],
    [/\S+ 으로 나눕니다 \/ /g, ''], [/x = a 대입 \/ plug in/g, 'plug in x = a'], [/x 정하기 \/ /g, ''], [/x개, y원 \/ y won/g, 'x items, y won'],
    [/곱셈 → 덧셈 \/ /g, ''], [/합 \(또는 \/ or\)/g, 'add (or)'], [/곱 \(그리고 \/ and\)/g, 'multiply (and)'], [/\d+[명칸] \/ /g, ''], [/또는 or/g, 'or'],
    [/겉함수 미분 \/ outer/g, 'outer derivative'], [/속함수 미분 \/ inner/g, 'inner derivative'],
    [/허수부 i/g, 'imag.'], [/미분 ↓ differentiate/g, 'differentiate ↓'], [/적분 ↑ integrate/g, 'integrate ↑'],
    [/최대공약수\(GCD\)/g, 'GCD'], [/최소공배수\(LCM\)/g, 'LCM'], [/ 일 때 /g, ': '], [/정(\d+)각형/g, 'regular, $1 sides'], [/(\d+)각형/g, '$1 sides'],
    [/(\d+)원/g, '$1 won'], [/^(\d+)명$/g, 'pick $1'], [/(\d+)명/g, '$1'], [/([xy]) 마리/g, '$1'], [/\+(\d+)씩/g, '+$1 each'], [/근 2개/g, '2 roots'],
    [/두 정사각형의 한 변의 합/g, 'sum of the two sides'], [/더해서 (\d+)\s+·\s+곱해서 (\d+)/g, 'add to $1 · multiply to $2'],
    [/[가-힣][^\/\n<>:→(]*? \/ (?=\S)/g, ''], [/[가-힣]+ (?=[a-z]{3,})/g, '']
  ];
  const WORDS = {
    '동네 가게': 'local shop', '할인점': 'discount', '머리': 'heads', '다리': 'legs', '해!': 'fits!', '교점 = 해': 'crossing = solution', '함수 기계': 'function machine',
    '평행사변형': 'parallelogram', '직사각형': 'rectangle', '마름모': 'rhombus', '길이': 'length', '넓이': 'area', '한 변': 'side', '빨강': 'red', '파랑': 'blue',
    '편차의 합': 'sum of deviations', '인수분해': 'factor', '전개': 'expand', '중근': '1 root', '근 없음': 'no root', '꼭짓점': 'vertex', '밑변': 'adjacent', '높이': 'opposite', '빗변': 'hypotenuse',
    '평균': 'mean', '없음': 'none', '동위각 = 엇각': 'equal angles', '학생 수': 'students', '나머지': 'remainder', '실수부': 'real', '허수부': 'imag.', '실수': 'real', '허수': 'imaginary',
    '순서 있음': 'order matters', '순서 없음': 'order ignored', '둘 다': 'both', 'A만': 'A only', 'B만': 'B only', '원래': 'original', '대우': 'contrapositive', '모두': 'all', '접점': 'tangent point',
    '극대': 'max', '극소': 'min', '초점': 'focus', '기울기': 'slope', 'x절편': 'x-intercept', 'y절편': 'y-intercept', '대입': 'substitute', '치환': 'substitute', '근:': 'roots:', '중심': 'centre',
    '합': 'sum', '양': 'positive', '음': 'negative'
  };
  const order = Object.keys(WORDS).sort((a, b) => b.length - a.length);
  MS.enText = s => {
    if (!KO.test(s)) return s;
    let t = RULES.reduce((a, [r, e]) => a.replace(r, e), s);
    if (KO.test(t)) t = order.reduce((a, w) => a.split(w).join(WORDS[w]), t);
    return KO.test(t) ? s : t;
  };
  /* 영어가 더 길어 그림 밖으로 나가면 안쪽으로 옮김 */
  const inside = svg => {
    const W = +(/viewBox="0 0 (\d+)/.exec(svg) || [])[1]; if (!W) return svg;
    return svg.replace(/<text x="([\d.]+)"([^>]*font-size="(\d+)"[^>]*text-anchor="middle"[^>]*)>([^<]*)</g, (all, x, rest, size, t) => {
      const w = t.length * size * 0.32 + 4, to = Math.min(W - w, Math.max(w, +x));
      return Math.abs(to - x) < 1 || w * 2 > W ? all : '<text x="' + to.toFixed(1) + '"' + rest + '>' + t + '<';
    });
  };
  /* 글자 바로 뒤의 알약 모양 배경이 짧으면 글자 길이에 맞춰 늘림 */
  const widen = svg => svg.replace(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"([^>]*\/>)(<text x="([\d.]+)"[^>]*font-size="(\d+)"[^>]*>([^<]*)<)/g, (all, x, y, w, h, rest, text, tx, size, t) => {
    const need = t.length * size * 0.58 + 14;
    return h > 40 || need <= +w || Math.abs(+x + w / 2 - tx) > 2 ? all : '<rect x="' + (tx - need / 2).toFixed(1) + '" y="' + y + '" width="' + need.toFixed(1) + '" height="' + h + '"' + rest + text;
  });
  MS.enArt = svg => !KO.test(svg) ? svg : inside(widen(svg.replace(/>([^<>]*[가-힣][^<>]*)</g, (_, s) => '>' + MS.enText(s) + '<')));
})(typeof window !== 'undefined' ? window : globalThis);
