/* 자료실: 돈, 단위, 기호. 형식은 js/ref.js 맨 위에 */
(globalThis.REF = globalThis.REF || []).push(['life', String.raw`
@symbols | 🔣 | 수학 기호 읽는 법 // Mathematical symbols
= g1u2:2 g1u6:1 g2u7:1 g1u7:4 h1u6:1,3 h2u3:5 h2u4:1
| 기호~Symbol | 읽기~Read as | 기호~Symbol | 읽기~Read as
- = | 같다~equals | ≠ | 같지 않다~is not equal to
- ≈ | 거의 같다~is about | ≡ | 합동, 항등~is congruent to, identical to
- ≤ | 작거나 같다~is at most | ≥ | 크거나 같다~is at least
- ± | 플러스마이너스~plus or minus | ∣a∣ | a의 절댓값~absolute value of a
- √(a) | 제곱근 a~square root of a | ⁿ√(a) | n제곱근 a~nth root of a
- ∠ | 각~angle | △ | 삼각형~triangle
- ⊥ | 수직~is perpendicular to | ∥ | 평행~is parallel to
- ∽ | 닮음~is similar to | : | 비~ratio
- ∈ | 원소이다~is an element of | ⊂ | 부분집합이다~is a subset of
- ∪ | 합집합~union | ∩ | 교집합~intersection
- ∅ | 공집합~empty set | → | 이면~implies
- ∑ | 모두 더하기 (시그마)~sum (sigma) | n! | n 계승, n 팩토리얼~n factorial
- ∞ | 무한대~infinity | lim | 극한~limit
- f′(x) | f 프라임 x, 도함수~f prime of x, derivative | ∫ | 적분~integral
- f⁻¹ | f의 역함수~inverse of f | g∘f | f 다음에 g~f, then g
# 선을 나타내는 기호 // Notation for lines
| 이름~Name | 한국~Korea | 캐나다~Canada
- 직선~line | AB 위에 ↔~↔ over AB | AB 위에 ↔~↔ over AB
- 반직선~ray | AB 위에 →~→ over AB | AB 위에 →~→ over AB
- 선분~segment | AB 위에 막대~bar over AB | AB 위에 막대, 길이는 AB~bar over AB, length is AB

@greek | 🏛️ | 그리스 문자 // Greek letters
= h2u2:1 g3u7:1 h3u3:4,6 h2u3:5 st4:3
| 글자~Letter | 이름~Name | 자주 쓰는 곳~Often used for
- α, β, γ | 알파, 베타, 감마~alpha, beta, gamma | 각, 방정식의 근~angles, roots
- Δ, δ | 델타~delta | 변화량~change
- ε | 엡실론~epsilon | 아주 작은 수, 오차~a tiny number, error
- θ | 세타~theta | 각~angles
- λ | 람다~lambda | 고윳값~eigenvalues
- μ | 뮤~mu | 모평균~population mean
- π | 파이~pi | 원주율 3.14159…~3.14159…
- ρ | 로~rho | 상관계수, 밀도~correlation, density
- Σ, σ | 시그마~sigma | 합, 표준편차~sum, standard deviation
- φ | 파이~phi | 각, 황금비~angles, golden ratio
- χ | 카이~chi | 카이제곱 검정~chi-square test
- ω | 오메가~omega | 각속도, 1의 세제곱근~angular speed, cube root of 1

@consts | ♾️ | 유명한 수 // Famous numbers
= g1u8:4 g3u1:4 h3u5:1 h2u3:3
| 수~Number | 값~Value | 어디에 나오나~Where it appears
- π | 3.14159 26535… | 원의 둘레 ÷ 지름~circumference ÷ diameter
- e | 2.71828 18284… | 끝없이 자라는 복리, 자연로그~continuous growth, natural log
- √(2) | 1.41421 35623… | 정사각형의 대각선, A4 용지~diagonal of a square, A4 paper
- √(3) | 1.73205 08075… | 정삼각형의 높이~height of an equilateral triangle
- φ = {1 + √(5)|2} | 1.61803 39887… | 황금비, 정오각형, 피보나치~golden ratio, regular pentagon, Fibonacci
- ln 2 | 0.69314 71805… | 두 배 되는 시간, 반감기~doubling time, half-life
# π의 어림 // Approximations of π
| 분수~Fraction | 값~Value
- {22|7} | 3.142857…
- {355|113} | 3.1415929…
# 피보나치 수열 // Fibonacci sequence
> 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, … 앞의 두 수를 더하면 다음 수예요. // 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, … Each number is the sum of the two before it.

@units | 📏 | 단위 바꾸기 // Unit conversions
= g1u9:4,5 g1u4:5 g2u7:6 h2u2:1 g1u3:2
| 양~Quantity | 바꾸기~Conversion
- 길이~length | 1 km = 1,000 m, 1 m = 100 cm, 1 cm = 10 mm
- 넓이~area | 1 m^2 = 10,000 cm^2, 1 ha = 10,000 m^2, 1 km^2 = 100 ha
- 부피~volume | 1 m^3 = 1,000,000 cm^3 = 1,000 L
- 들이~capacity | 1 L = 1,000 mL = 1,000 cm^3
- 무게~mass | 1 t = 1,000 kg, 1 kg = 1,000 g
- 속력~speed | 1 m/s = 3.6 km/h
- 각~angle | 180° = π 라디안, 1 라디안 ≈ 57.3°~180° = π radians, 1 radian ≈ 57.3°
- 시간~time | 1시간 = 60분 = 3,600초~1 h = 60 min = 3,600 s
# 캐나다에서 함께 쓰는 야드파운드 단위 // Imperial units still used in Canada
| 단위~Unit | 미터법으로~In metric
- 1 인치 (in)~1 inch (in) | 2.54 cm
- 1 피트 (ft) = 12 in~1 foot (ft) = 12 in | 30.48 cm
- 1 야드 (yd) = 3 ft~1 yard (yd) = 3 ft | 0.9144 m
- 1 마일 (mi) = 5,280 ft~1 mile (mi) = 5,280 ft | 1.609 km
- 1 온스 (oz)~1 ounce (oz) | 28.35 g
- 1 파운드 (lb) = 16 oz~1 pound (lb) = 16 oz | 453.6 g
- 1 미국 갤런~1 US gallon | 3.785 L
- 1 영국 갤런~1 imperial gallon | 4.546 L
- 온도~temperature | °F = {9|5}°C + 32
# 큰 수와 작은 수 // Large and small numbers
| 이름~Name | 수~Number | 접두어~Prefix
- 십억~billion | 10^9 | 기가 G~giga G
- 백만~million | 10^6 | 메가 M~mega M
- 천~thousand | 10^3 | 킬로 k~kilo k
- 백분의 일~hundredth | 10^(−2) | 센티 c~centi c
- 천분의 일~thousandth | 10^(−3) | 밀리 m~milli m
- 백만분의 일~millionth | 10^(−6) | 마이크로 μ~micro μ

@finance | 💰 | 이자, 연금, 대출 공식 // Interest, annuities and loans
= ib6:1,2,3,4 h2u3:3,4 h2u1:6 pc2:1
> i는 한 기간의 이자율, n은 기간의 수예요. 연이율 6%를 매달 복리로 계산하면 i = 0.06 ÷ 12 = 0.005 예요. // i is the rate per period and n the number of periods. At 6% a year compounded monthly, i = 0.06 ÷ 12 = 0.005.
| 이름~Name | 식~Formula
- 단리~simple interest | I = Prt, A = P(1 + rt)
- 복리~compound interest | A = P(1 + i)^n
- 지금 필요한 돈~present value | P = A(1 + i)^(−n)
- 끊임없이 붙는 복리~continuous compounding | A = Pe^(rt)
- 연금의 나중 값 (기간 끝에 R씩)~future value of an annuity (R at the end of each period) | FV = R × {(1 + i)^n − 1|i}
- 연금의 지금 값~present value of an annuity | PV = R × {1 − (1 + i)^(−n)|i}
- 대출 상환금~loan payment | R = {PV × i|1 − (1 + i)^(−n)}
- 실효 연이율 (1년에 k번)~effective yearly rate (k times a year) | (1 + {r|k})^k − 1
- 감가상각~depreciation | V = P(1 − r)^n
- 실질 이자율 (어림)~real rate (approximate) | 이자율 − 물가 상승률~interest rate − inflation rate
# 1달러가 n년 뒤에 얼마가 되나 // What $1 becomes after n years
* growth
> 72의 법칙: 72 ÷ (연이율 %) 가 돈이 두 배 되는 햇수와 비슷해요. 6%면 약 12년이에요. // Rule of 72: 72 ÷ (yearly %) is about the years to double. At 6% it takes about 12 years.

@tax | 🧾 | 캐나다의 판매세 // Sales tax in Canada
= g1u3:2 g1u4:5 ib6:1
> 세금을 더한 값 = 물건 값 × (1 + 세율). 온타리오에서 $40 물건은 40 × 1.13 = $45.20 예요. // Price with tax = price × (1 + rate). In Ontario a $40 item costs 40 × 1.13 = $45.20.
| 주, 준주~Province or territory | 세금~Tax | 합계~Total
- 온타리오~Ontario | HST 13% | 13%
- 노바스코샤~Nova Scotia | HST 14% | 14%
- 뉴브런즈윅, 뉴펀들랜드 래브라도, 프린스에드워드아일랜드~New Brunswick, Newfoundland and Labrador, Prince Edward Island | HST 15% | 15%
- 퀘벡~Quebec | GST 5% + QST 9.975% | 14.975%
- 브리티시컬럼비아, 매니토바~British Columbia, Manitoba | GST 5% + PST 7% | 12%
- 서스캐처원~Saskatchewan | GST 5% + PST 6% | 11%
- 앨버타, 유콘, 노스웨스트, 누나부트~Alberta, Yukon, Northwest Territories, Nunavut | GST 5% | 5%
! 2026년의 일반 세율이에요 (캐나다 국세청, TaxTips.ca). 기본 식료품처럼 세금이 없는 물건도 있고, 세율은 바뀔 수 있어요. // General rates for 2026 (Canada Revenue Agency, TaxTips.ca). Some things, such as basic groceries, are not taxed, and rates can change.
`]);
