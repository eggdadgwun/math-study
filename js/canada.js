/* 온타리오 과정 순서표. OCDSB 학교가 따르는 온타리오 교육과정(1~8학년 2020, MTH1W 2021, 10학년 2005, 11~12학년 2007)의
   기대 항목을 읽고 주제별로 맞춘 참고용이며 공식 대응표가 아닙니다. 한 단원이 여러 과목에 나올 수 있습니다.
   units: [단원, 그 과목에서 배우는 부분(ko), (en)] · g 7 = 온타리오 과정에 없는 단원 */
(function (G) {
  const MS = G.MS, course = (g, code, ko, en, units) => ({ g, code, name: MS.L(ko, en), units });
  MS.ontario = [
    course(1, 'Grade 7', 'Grade 7 수학', 'Grade 7 Mathematics', [
      ['g1u1', '최대공약수·최소공배수, 거듭제곱', 'GCF, LCM and powers'],
      ['g1u2', '정수의 덧셈·뺄셈, 분수 계산', 'Adding integers; fractions'],
      ['g1u3', '문자가 있는 식의 값, 간단한 식', 'Evaluating and simple expressions'],
      ['g1u4', '간단한 방정식', 'Simple equations'],
      ['g1u5', '좌표평면, 비례 관계', 'Coordinates and proportion'],
      ['g1u8', '원의 둘레와 넓이', 'Circumference and area of circles'],
      ['g1u9', '각기둥·원기둥의 부피와 겉넓이', 'Prisms and cylinders'],
      ['g1u10', '대푯값과 자료 분석', 'Averages and data']]),
    course(2, 'Grade 8', 'Grade 8 수학', 'Grade 8 Mathematics', [
      ['g1u2', '정수의 곱셈·나눗셈, 분수 계산', 'Multiplying and dividing integers, fractions'],
      ['g1u3', '정수 계수의 식 계산', 'Expressions with integers'],
      ['g1u4', '항이 여러 개인 방정식', 'Multi-term equations'],
      ['g2u3', '정수가 있는 부등식', 'Inequalities with integers'],
      ['g1u6', '만나는 직선과 평행선의 각', 'Angles, parallel lines'],
      ['g1u8', '다각형의 각, 여러 도형의 넓이', 'Polygon angles, composite areas'],
      ['g2u8', '피타고라스 정리', 'Pythagorean theorem'],
      ['g2u9', '독립·종속 사건의 확률', 'Independent and dependent events'],
      ['g3u7', '산점도와 두 자료의 관계', 'Scatter plots']]),
    course(3, 'MTH1W', 'MTH1W 수학', 'MTH1W Mathematics', [
      ['g2u1', '수의 집합과 유리수', 'Number sets, rational numbers'],
      ['g2u2', '지수의 관계, 식 간단히 하기', 'Exponent relationships, simplifying'],
      ['g1u4', '방정식 세우고 풀기', 'Creating and solving equations'],
      ['g2u5', '일차관계, 기울기와 절편', 'Linear relations, slope'],
      ['g1u5', 'xy = k 꼴의 그래프', 'Graphs of xy = k'],
      ['g2u3', '부등식이 나타내는 영역', 'Inequalities on graphs'],
      ['g3u7', '사분위수, 상자그림, 산점도', 'Quartiles, box plots, scatter plots'],
      ['g2u8', '직각삼각형의 변 활용', 'Right triangle problems'],
      ['g1u9', '각뿔·원뿔의 부피', 'Volume of pyramids and cones']]),
    course(4, 'MPM2D', 'MPM2D 수학의 원리', 'MPM2D Principles of Mathematics', [
      ['g3u2', '전개와 인수분해', 'Expanding and factoring'],
      ['g3u4', '이차관계의 그래프', 'Quadratic relations'],
      ['g3u3', '인수분해와 근의 공식', 'Quadratic equations'],
      ['g2u4', '연립일차방정식', 'Linear systems'],
      ['h1u5', '중점·거리, x^2 + y^2 = r^2', 'Midpoint, length, x^2 + y^2 = r^2'],
      ['g2u6', '좌표로 확인하는 도형의 성질', 'Properties checked with coordinates'],
      ['g2u7', '닮은 삼각형', 'Similar triangles'],
      ['g1u7', '합동과 닮음의 비교 (작도 제외)', 'Congruence vs similarity (no constructions)'],
      ['g3u5', '삼각비', 'Primary trig ratios'],
      ['h2u2', '예각삼각형의 사인·코사인법칙', 'Sine and cosine laws, acute triangles']]),
    course(5, 'MCR3U', 'MCR3U 함수', 'MCR3U Functions', [
      ['h1u7', '함수의 뜻, 역함수, 그래프 이동', 'Functions, inverses, transformations'],
      ['h1u2', '이차함수의 영점 개수 (복소수 제외)', 'Zeros of quadratics (no complex numbers)'],
      ['g3u1', '근호가 있는 식의 계산', 'Radical expressions'],
      ['h2u1', '유리수 지수와 지수함수', 'Rational exponents, exponential functions'],
      ['h2u3', '등차·등비수열과 합', 'Arithmetic and geometric sequences'],
      ['h3u1', '파스칼의 삼각형과 이항 전개', "Pascal's triangle, binomial expansion"],
      ['h2u2', '삼각함수(도), 사인·코사인법칙', 'Trig functions in degrees, sine and cosine laws']]),
    course(6, 'MHF4U', 'MHF4U 고급 함수', 'MHF4U Advanced Functions', [
      ['h2u1', '로그와 로그함수', 'Logarithms'],
      ['h2u2', '호도법과 삼각함수', 'Radians and trig functions'],
      ['h1u1', '나머지정리와 인수정리', 'Remainder and factor theorems'],
      ['h1u2', '다항부등식', 'Polynomial inequalities'],
      ['h1u7', '유리함수와 합성함수', 'Rational functions, composition']]),
    course(6, 'MCV4U', 'MCV4U 미적분과 벡터', 'MCV4U Calculus and Vectors', [
      ['h2u4', '변화율과 극한', 'Rates of change and limits'],
      ['h2u5', '다항함수의 미분', 'Derivatives of polynomials'],
      ['h3u5', '연쇄법칙, e^x·sin x의 미분', 'Chain rule; e^x and sin x'],
      ['h3u9', '벡터와 내적', 'Vectors and dot product'],
      ['h3u8', '3차원 좌표, 직선과 평면', '3-D coordinates, lines and planes']]),
    course(6, 'MDM4U', 'MDM4U 데이터 관리', 'MDM4U Data Management', [
      ['h3u2', '확률과 조건부확률', 'Probability, conditional probability'],
      ['h1u3', '순열과 조합', 'Permutations and combinations'],
      ['h3u1', '파스칼의 삼각형과 조합', "Combinations and Pascal's triangle"],
      ['h1u6', '벤 다이어그램으로 세기 (명제 제외)', 'Venn diagrams (no formal logic)'],
      ['h3u3', '이항분포와 정규분포', 'Binomial and normal distributions'],
      ['g3u7', '표준편차와 상관관계', 'Standard deviation, correlation']]),
    course(7, '', '온타리오 정규과정에 없는 단원', 'Not in the Ontario courses', [
      ['g3u6', '원주각·접선의 성질은 거의 안 다뤄요', 'Circle theorems are barely covered'],
      ['h1u4', '행렬', 'Matrices'],
      ['h2u6', '적분은 대학·AP에서 배워요', 'Integration: university or AP'],
      ['h3u4', '수열의 극한과 급수', 'Infinite sequences and series'],
      ['h3u6', '적분은 대학·AP에서 배워요', 'Integration: university or AP'],
      ['h3u7', '타원·쌍곡선 (포물선은 MPM2D)', 'Ellipses, hyperbolas (parabolas in MPM2D)']])
  ];
  /* 단원 카드의 단풍잎 표시: [과목들, 배우는 부분 ko, en] */
  MS.canada = {};
  MS.units.forEach(u => {
    const hit = MS.ontario.filter(c => c.units.some(x => x[0] === u.id)), part = i => hit.map(c => c.units.find(x => x[0] === u.id)[i]).join(' → ');
    if (hit.length) MS.canada[u.id] = [hit.map(c => c.code).join(' → '), part(1), part(2)];
  });
})(typeof window !== 'undefined' ? window : globalThis);
