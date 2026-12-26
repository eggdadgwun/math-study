/* AP·IB 수학 과목표. 온타리오 순서 화면의 AP(g 8), IB(g 9) 탭에서 씁니다.
   AP: College Board 2026-27 과정표 (Calculus AB/BC, Statistics 새 5단원, Precalculus)
   IB: 2019 가이드(첫 시험 2021)의 다섯 주제. 새 과정은 2029년 첫 시험부터입니다.
   주제별로 맞춘 참고용이며 공식 대응표가 아닙니다. miss = 아직 이 앱에 문제가 없는 내용 */
(function (G) {
  const MS = G.MS, course = (g, code, ko, en, units, missKo, missEn) => ({ g, code, name: MS.L(ko, en), units, miss: MS.L(missKo, missEn) });
  const sl = [
    ['h2u3', '등차·등비수열, 시그마', 'Arithmetic and geometric sequences, sigma'],
    ['h3u4', '무한등비급수의 합', 'Sum of an infinite geometric series'],
    ['h2u1', '지수·로그 법칙과 함수', 'Exponent and log laws, functions'],
    ['h3u1', '이항정리', 'Binomial theorem'],
    ['h1u5', '직선의 방정식', 'Equations of lines'],
    ['h1u7', '합성·역함수, 유리함수, 이동', 'Composite, inverse, rational functions; transformations'],
    ['g3u4', '이차함수의 그래프', 'Graphs of quadratics'],
    ['h1u2', '판별식과 이차부등식 (복소수는 HL)', 'Discriminant, quadratic inequalities (complex numbers: HL)'],
    ['g1u9', '입체의 부피와 겉넓이', 'Volume and surface area of solids'],
    ['h2u2', '호도법, 삼각함수, 사인·코사인법칙', 'Radians, trig functions, sine and cosine rules'],
    ['g3u7', '상자그림, 표준편차, 산점도', 'Box plots, standard deviation, scatter plots'],
    ['h3u2', '조건부확률과 독립', 'Conditional probability, independence'],
    ['h3u3', '이항분포와 정규분포', 'Binomial and normal distributions'],
    ['h2u4', '극한의 뜻', 'The idea of a limit'],
    ['h2u5', '도함수, 접선, 극대·극소', 'Derivatives, tangents, maxima and minima'],
    ['h3u5', '곱·몫·연쇄법칙', 'Product, quotient and chain rules'],
    ['h2u6', '정적분과 넓이, 속도와 거리', 'Definite integrals, area, kinematics'],
    ['h3u6', '치환적분 (부분적분은 HL)', 'Substitution (by parts: HL)']];
  const hl = sl.map(x => (x[0] === 'h1u2' ? ['h1u2', '복소수, 근과 계수, 이차부등식', 'Complex numbers, sums and products of roots, inequalities'] : x[0] === 'h3u6' ? ['h3u6', '치환적분과 부분적분', 'Substitution and integration by parts'] : x)).concat([
    ['h1u1', '나머지정리와 인수정리', 'Remainder and factor theorems'],
    ['h1u3', '순열과 조합', 'Permutations and combinations'],
    ['h1u6', '명제와 대우 (증명의 기초)', 'Statements and contrapositive (basis of proof)'],
    ['h3u9', '벡터와 내적', 'Vectors and the scalar product'],
    ['h3u8', '공간좌표와 거리', '3-D coordinates and distance'],
    ['pc3', '역삼각함수, 덧셈정리, 삼각방정식', 'Inverse trig, sum formulas, trig equations'],
    ['ap1', '음함수 미분, 역삼각함수', 'Implicit differentiation, inverse trig'],
    ['ap2', '관련 변화율과 로피탈 정리', 'Related rates, L’Hôpital’s rule'],
    ['ap3', '미분방정식과 오일러 방법', 'Differential equations, Euler’s method'],
    ['ap4', '회전체의 부피', 'Volumes of revolution'],
    ['ap5', '부분분수와 이상적분', 'Partial fractions, improper integrals'],
    ['ap8', '매클로린 급수', 'Maclaurin series']]);
  const ai = [
    ['h2u3', '등차·등비수열', 'Arithmetic and geometric sequences'],
    ['h2u1', '지수·로그와 지수 모형', 'Exponents, logs, exponential models'],
    ['h1u5', '직선의 방정식, 수직이등분선', 'Lines and perpendicular bisectors'],
    ['g3u4', '이차함수 모형', 'Quadratic models'],
    ['g1u8', '부채꼴의 호와 넓이', 'Arcs and sectors'],
    ['g1u9', '입체의 부피와 겉넓이', 'Volume and surface area of solids'],
    ['h2u2', '사인·코사인법칙, 삼각함수 모형', 'Sine and cosine rules, trig models'],
    ['g3u7', '상자그림, 표준편차, 산점도', 'Box plots, standard deviation, scatter plots'],
    ['g2u9', '확률의 기초', 'Basic probability'],
    ['h3u2', '조건부확률과 독립', 'Conditional probability, independence'],
    ['h3u3', '이항분포와 정규분포', 'Binomial and normal distributions'],
    ['h2u5', '다항함수의 미분과 최적화', 'Derivatives of polynomials, optimization'],
    ['h2u6', '다항함수의 적분과 넓이', 'Integrals of polynomials, area']];
  const ab = [
    ['h2u4', '1단원 극한과 연속', 'Unit 1: Limits and continuity'],
    ['h2u5', '2·4·5단원 도함수와 활용', 'Units 2, 4, 5: Derivatives and applications'],
    ['h3u5', '2·3단원 e^x·ln x·삼각함수, 연쇄법칙', 'Units 2, 3: e^x, ln x, trig; chain rule'],
    ['ap1', '3단원 음함수·역함수의 미분', 'Unit 3: Implicit and inverse derivatives'],
    ['ap2', '4단원 관련 변화율, 로피탈 정리', 'Unit 4: Related rates, L’Hospital’s Rule'],
    ['h2u6', '6·8단원 정적분과 넓이', 'Units 6, 8: Definite integrals and area'],
    ['h3u6', '6단원 치환적분 (부분적분은 BC)', 'Unit 6: Substitution (by parts: BC)'],
    ['ap3', '7단원 미분방정식 (로지스틱은 BC)', 'Unit 7: Differential equations (logistic: BC)'],
    ['ap4', '8단원 평균값과 부피', 'Unit 8: Average value and volume']];
  const EXTRA = [
    course(8, 'AP Precalculus', 'AP Precalculus', 'AP Precalculus', [
      ['h1u1', '1단원 다항식의 나눗셈', 'Unit 1: Polynomial division'],
      ['h1u2', '1단원 복소수 근, 부등식', 'Unit 1: Complex zeros, inequalities'],
      ['h3u1', '1단원 이항정리', 'Unit 1: Binomial theorem'],
      ['pc1', '1단원 변화율, 중복도, 구멍과 점근선', 'Unit 1: Rates of change, multiplicity, holes, asymptotes'],
      ['h1u7', '1·2단원 유리함수, 합성·역함수', 'Units 1, 2: Rational, composite, inverse functions'],
      ['h2u3', '2단원 등차·등비수열', 'Unit 2: Arithmetic and geometric sequences'],
      ['h2u1', '2단원 지수·로그함수', 'Unit 2: Exponential and log functions'],
      ['pc2', '1·2단원 함수 모형과 세미로그 그래프', 'Units 1, 2: Function models, semi-log plots'],
      ['h2u2', '3단원 삼각함수', 'Unit 3: Trigonometric functions'],
      ['pc3', '3단원 역삼각함수와 삼각방정식', 'Unit 3: Inverse trig, trig equations'],
      ['pc4', '3단원 극좌표와 극함수', 'Unit 3: Polar coordinates and functions'],
      ['pc5', '4단원 매개변수함수 (AP 시험에 안 나옴)', 'Unit 4: Parametric functions (not on the AP exam)'],
      ['h3u7', '4단원 이차곡선 (AP 시험에 안 나옴)', 'Unit 4: Conics (not on the AP exam)'],
      ['h3u9', '4단원 벡터 (AP 시험에 안 나옴)', 'Unit 4: Vectors (not on the AP exam)'],
      ['h1u4', '4단원 행렬 (AP 시험에 안 나옴)', 'Unit 4: Matrices (not on the AP exam)']],
      '계산기로 하는 회귀, 음함수, 매개변수로 나타낸 이차곡선, 벡터함수, 행렬로 나타낸 변환 (음함수부터는 AP 시험에 안 나옴)', 'regression on a calculator, implicit functions, parametric conics, vector-valued functions, matrices as transformations (all but regression are not on the AP exam)'),
    course(8, 'AP Calculus AB', 'AP Calculus AB', 'AP Calculus AB', ab,
      '평균값 정리, 변곡점과 그래프 분석, 누적함수, 표를 이용한 근사', 'Mean Value Theorem, inflection points and curve analysis, accumulation functions, estimates from tables'),
    course(8, 'AP Calculus BC', 'AP Calculus BC', 'AP Calculus BC', ab.filter(x => x[0] !== 'h3u6').concat([
      ['h3u6', '6단원 치환적분과 부분적분', 'Unit 6: Substitution and integration by parts'],
      ['ap5', '6단원 부분분수와 이상적분', 'Unit 6: Partial fractions, improper integrals'],
      ['ap6', '9단원 매개변수와 극좌표', 'Unit 9: Parametric and polar'],
      ['h3u4', '10단원 수열의 극한과 등비급수', 'Unit 10: Limits of sequences, geometric series'],
      ['ap7', '10단원 수렴 판정법', 'Unit 10: Convergence tests'],
      ['ap8', '10단원 테일러 급수', 'Unit 10: Taylor series']]),
      'AB에서 빠진 내용 전부, 벡터함수, 곡선의 길이(적분으로), 적분 판정법, 라그랑주 오차', 'everything missing in AB, vector-valued functions, arc length by integration, integral test, Lagrange error bound'),
    course(8, 'AP Statistics', 'AP Statistics', 'AP Statistics', [
      ['g1u10', '1단원 대푯값과 도수분포', 'Unit 1: Averages and frequency'],
      ['g3u7', '1·5단원 상자그림, 표준편차, 산점도', 'Units 1, 5: Box plots, standard deviation, scatter plots'],
      ['g2u9', '2단원 확률의 기초', 'Unit 2: Basic probability'],
      ['h3u2', '2단원 조건부확률과 독립', 'Unit 2: Conditional probability, independence'],
      ['h3u3', '2단원 이항분포와 정규분포', 'Unit 2: Binomial and normal distributions']],
      '표본 뽑기와 실험 설계, 비율·평균의 신뢰구간과 가설검정(3·4단원), 카이제곱 검정, 최소제곱 회귀직선(5단원)', 'sampling and experiments, confidence intervals and tests for proportions and means (Units 3, 4), chi-square tests, least-squares regression (Unit 5)'),
    course(9, 'IB AA SL', 'IB AA SL (분석과 접근)', 'IB AA SL (Analysis and Approaches)', sl,
      '삼각함수의 배각 공식, 회귀직선, 간단한 연역 증명', 'double angle identities, regression lines, simple deductive proof'),
    course(9, 'IB AA HL', 'IB AA HL (분석과 접근)', 'IB AA HL (Analysis and Approaches)', hl,
      '귀납법 증명, 드무아브르 정리, 직선과 평면의 방정식, 적분인자, 베이즈 정리, 확률밀도함수', 'proof by induction, De Moivre’s theorem, equations of lines and planes, integrating factors, Bayes’ theorem, probability density functions'),
    course(9, 'IB AI SL', 'IB AI SL (응용과 해석)', 'IB AI SL (Applications and Interpretation)', ai,
      '복리와 연금, 보로노이 다이어그램, 카이제곱·t 검정, 스피어만 순위상관, 회귀, 사다리꼴 공식', 'compound interest and annuities, Voronoi diagrams, chi-square and t-tests, Spearman’s rank correlation, regression, trapezoidal rule'),
    course(9, 'IB AI HL', 'IB AI HL (응용과 해석)', 'IB AI HL (Applications and Interpretation)', ai.concat([
      ['h3u4', '무한등비급수의 합', 'Sum of an infinite geometric series'],
      ['h1u2', '복소수', 'Complex numbers'],
      ['pc2', '함수 모형과 세미로그 그래프', 'Function models, semi-log plots'],
      ['h1u4', '행렬', 'Matrices'],
      ['h1u7', '합성함수와 역함수, 이동', 'Composite and inverse functions, transformations'],
      ['h3u9', '벡터와 내적', 'Vectors and the scalar product'],
      ['h3u5', '곱·몫·연쇄법칙', 'Product, quotient and chain rules'],
      ['h3u6', '치환적분', 'Integration by substitution'],
      ['ap2', '관련 변화율 (로피탈 정리는 제외)', 'Related rates (not L’Hôpital’s rule)'],
      ['ap3', '미분방정식, 기울기장, 오일러 방법', 'Differential equations, slope fields, Euler’s method'],
      ['ap4', '회전체의 부피', 'Volumes of revolution']]),
      'SL에서 빠진 내용 전부, 고윳값, 그래프 이론, 푸아송 분포, 마르코프 연쇄, 로지스틱 모형, 연립 미분방정식', 'everything missing in SL, eigenvalues, graph theory, Poisson distribution, Markov chains, logistic models, systems of differential equations')
  ];
  MS.ontario = MS.ontario.concat(EXTRA); // canada.js 의 단풍잎 표시는 온타리오 과목만으로 이미 만들어짐
})(typeof window !== 'undefined' ? window : globalThis);
