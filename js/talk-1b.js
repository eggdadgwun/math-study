/* 중1 핵심 정리 음성 설명 대본 (2) */
(function (G) {
  const W = G.MS.talkText = G.MS.talkText || {};
  W.g1u6 = `
# 직선, 반직선, 선분
: 레이저 포인터의 빛은 한쪽 끝에서 시작해서 끝없이 뻗어 가요. 연필은 양쪽에 끝이 있죠. 곧은 선도 이렇게 끝이 있는지 없는지에 따라 이름이 다릅니다. // A laser beam starts at one end and goes on forever. A pencil has two ends. Straight figures are named by whether they have ends.
$ ↔ AB :: 직선은 양쪽으로 끝없이 뻗어요. 끝이 없으니 길이도 잴 수 없습니다. // A line goes on forever in both directions. With no ends, it has no length to measure.
$ — AB :: 선분은 A에서 B까지, 양쪽에 끝이 있어요. 그래서 길이를 잴 수 있죠. // A segment runs from A to B with two ends, so it has a length.
$ → AB :: 반직선 AB는 A에서 시작해 B 쪽으로 끝없이 뻗어요. 레이저 빛과 같습니다. // Ray A B starts at A and goes through B forever, like the laser.
? 반직선 AB와 반직선 BA는 같을까요? // Are ray A B and ray B A the same?
: 달라요. AB는 A에서 출발하고 BA는 B에서 출발해 반대로 가죠. 직선과 선분은 글자를 바꿔도 같지만, 반직선은 순서가 중요해요. // No. One starts at A, the other starts at B and goes the opposite way. Swapping letters is fine for lines and segments, but not for rays.
: 한 직선 위에 A, B, C, D가 차례로 있다고 해 봐요. 반직선 BC와 반직선 BD는 어떨까요? // Say A, B, C and D lie in order on a line. What about ray B C and ray B D?
$ → BC  =  → BD :: 같아요. 둘 다 B에서 출발해서 같은 방향으로 끝없이 가니까요. 두 번째 글자는 방향만 알려 줍니다. 시작점과 방향이 같으면 같은 반직선이에요. // They are the same. Both start at B and run the same way forever. The second letter only shows the direction.
: 점이 하나면 직선을 수없이 그을 수 있지만, 점이 두 개면 딱 하나로 정해져요. 못 하나에 걸린 막대는 빙글빙글 돌지만, 못 두 개면 고정되는 것과 같습니다. // Through one point you can draw countless lines, but through two points only one. A stick on one nail spins; with two nails it is fixed.
: 직선은 끝이 없고, 반직선은 시작점과 방향, 선분은 양 끝점. // A line has no ends, a ray has a start and a direction, and a segment has two ends.
# 각의 종류
: 가위를 벌려 보세요. 조금 벌리면 작은 각, 활짝 벌리면 큰 각이 되죠. 각은 두 반직선이 얼마나 벌어졌는지를 나타내요. 날의 길이와는 상관이 없습니다. // Open a pair of scissors. A little gives a small angle, wide gives a large one. An angle measures the opening, not the length of the blades.
$ 90° :: 책 모서리처럼 반듯한 각이 직각, 90도예요. 이것을 기준으로 이름을 붙입니다. // The square corner of a book is a right angle, 90 degrees. We name the others by comparing with it.
$ 0° < 예각 < 90° || 0° < acute < 90° :: 90도보다 작으면 예각. 뾰족하다는 뜻이에요. // Smaller than 90 is acute, which means sharp.
$ 90° < 둔각 < 180° || 90° < obtuse < 180° :: 90도보다 크고 180도보다 작으면 둔각. 무디다는 뜻입니다. // Between 90 and 180 is obtuse, which means blunt.
$ 180° :: 완전히 펼치면 직선이 되고, 평각이라고 해요. 90도 자신은 예각도 둔각도 아닙니다. // Opened out flat it forms a line, a straight angle of 180. Ninety itself is neither acute nor obtuse.
: 이 180도가 문제를 푸는 열쇠예요. 직선 위에 각이 몇 개로 나뉘어 있어도 모두 더하면 180도입니다. // That 180 is the key to many problems. However many angles sit along a straight line, they add up to 180.
$ (x + 20) + 2x + (3x − 20) = 180 :: 세 각이 x 더하기 20도, 2x, 3x 빼기 20도라면 모두 더해 180으로 놓아요. // If three angles are x plus 20, two x, and three x minus 20, add them and set the total to 180.
$ 6x = 180   →   x = 30 :: 20과 빼기 20이 사라져서 6x는 180, x는 30이에요. // The twenties cancel, so six x is 180 and x is 30.
? 그럼 가장 큰 각은 몇 도일까요? // So how big is the largest angle?
$ 50°, 60°, 70° :: 각각 넣어 보면 50도, 60도, 70도. 가장 큰 것은 70도예요. x를 구하고 멈추지 말고 각까지 구해야 합니다. // Substitute: 50, 60 and 70. The largest is 70. Do not stop at x; find the angles.
: 예각은 90도보다 작고, 둔각은 크고, 한 직선 위의 각은 모두 더해 180도. // Acute is under 90, obtuse is over 90, and angles along a line total 180.
# 맞꼭지각과 수선
: 젓가락 두 개를 엇갈리게 놓으면 각이 네 개 생겨요. 이 중에서 서로 마주 보는 두 각을 맞꼭지각이라고 합니다. // Cross two chopsticks and you get four angles. Two that face each other are called vertical angles.
$ ∠a + ∠b = 180°,   ∠b + ∠c = 180° :: 마주 보는 a와 c가 왜 같을까요? a와 b를 합치면 직선이니 180도. b와 c를 합쳐도 직선이니 180도예요. // Why are opposite angles a and c equal? A and b together make a straight line, 180. So do b and c.
$ ∠a = 180° − ∠b = ∠c :: 둘 다 180에서 b를 뺀 것이니 같을 수밖에 없죠. 그래서 맞꼭지각은 언제나 같습니다. // Both are 180 minus b, so they must be equal. Vertical angles always match.
$ 2x + 15 = 5x − 30   →   45 = 3x   →   x = 15 :: 맞꼭지각이 이렇게 주어졌다면 서로 같다고 놓아요. x는 15입니다. // If vertical angles are given like this, set them equal. X is 15.
? 그럼 이웃한 각은 몇 도일까요? // Then how big is the neighbouring angle?
$ 2 × 15 + 15 = 45°,   180° − 45° = 135° :: 한 각은 45도. 이웃한 각과는 합이 180도니까 135도예요. 마주 보면 같고, 이웃하면 더해서 180. 이 둘을 섞지 마세요. // One angle is 45. Neighbours add to 180, so it is 135. Opposite means equal; next to each other means a total of 180.
: 두 직선이 만나 이루는 각이 90도면 서로 수직이라고 하고, 한 직선을 다른 직선의 수선이라고 해요. // When two lines meet at 90 degrees they are perpendicular.
: 바닷가에서 바다까지 가장 빨리 가려면 어떻게 가나요? 비스듬히 가지 않고 똑바로 가죠. 점에서 직선까지의 거리도 똑바로 내린 수선의 길이예요. // To reach the sea fastest, you do not walk at a slant; you go straight. The distance from a point to a line is the length of the perpendicular.
$ PH ⊥ l :: 점 P에서 직선 l에 내린 수선의 발을 H라고 하면, PH가 바로 거리입니다. 비스듬한 선분은 언제나 이것보다 길어요. // If the perpendicular from P meets line l at H, then P H is the distance. Any slanted segment is longer.
: 마주 보면 같고, 이웃하면 180도, 거리는 수선의 길이. // Opposite angles are equal, neighbours total 180, and distance is measured along the perpendicular.
# 공간에서의 위치 관계
: 지금 교실 안을 둘러보세요. 앞쪽 천장 모서리와 왼쪽 벽의 바닥 모서리. 이 두 선은 만나지도 않고, 평행하지도 않아요. 평면에서는 볼 수 없는 관계입니다. // Look around the room. Take the ceiling edge at the front and the floor edge along the left wall. They never meet, yet they are not parallel. That cannot happen on a flat page.
: 평면에서는 두 직선이 만나거나, 평행하거나, 겹치거나 셋 중 하나예요. 공간에는 하나가 더 있습니다. 꼬인 위치예요. // On a plane, two lines meet, are parallel, or coincide. In space there is one more possibility: skew.
: 고가도로와 그 밑을 비스듬히 지나가는 도로를 떠올려 보세요. 높이가 달라 만나지 않고, 방향이 다르니 평행도 아니죠. // Think of an overpass crossing above another road. Different heights, so they never meet; different directions, so they are not parallel.
: 꼬인 위치인지 확인하는 방법은 지우기예요. 만나는 것을 지우고, 평행한 것을 지우면, 남은 것이 꼬인 위치입니다. // To find skew edges, use elimination. Cross out those that meet it and those that are parallel. What is left is skew.
? 삼각기둥의 밑면 모서리 AB와 꼬인 위치에 있는 모서리는 몇 개일까요? 모서리는 모두 9개예요. // In a triangular prism, how many edges are skew to the base edge A B? There are nine edges in all.
$ AC, BC, AD, BE :: 먼저 A나 B에서 만나는 것. 밑면의 AC와 BC, 세로 모서리 AD와 BE. 네 개를 지워요. // First, those that meet it at A or B: A C and B C in the base, and the uprights A D and B E. Cross out four.
$ DE :: 다음은 평행한 것. 윗면에서 바로 위에 있는 DE 하나를 지웁니다. // Next, the parallel one: D E, directly above it.
$ CF, DF, EF :: 9개에서 AB 자신, 네 개, 한 개를 빼면 세 개가 남아요. CF, DF, EF가 꼬인 위치입니다. // From nine, remove A B itself, the four and the one. Three remain: C F, D F and E F are skew.
: 주의하세요. 종이에 그린 그림에서는 두 선이 만나는 것처럼 보여도 실제로는 만나지 않을 수 있어요. 어느 면에 있는지를 생각해야 합니다. // Careful: on paper two edges may seem to cross when they really do not. Think about which faces they lie on.
: 만나면 지우고, 평행하면 지우고, 남으면 꼬인 위치. // Cross out the ones that meet, cross out the parallel ones, and the rest are skew.
# 동위각, 엇각과 평행
: 기찻길처럼 나란한 두 직선을 다른 직선 하나가 비스듬히 가로질러 가요. 그러면 각이 여덟 개 생기는데, 사실 크기는 두 종류뿐이에요. // Picture two parallel rails crossed by a slanted line. Eight angles appear, but there are really only two sizes.
: 위쪽 교차점과 아래쪽 교차점을 각각 네 칸짜리 방이라고 생각해 보세요. 같은 자리에 있는 각, 예를 들어 둘 다 오른쪽 위에 있는 각을 동위각이라고 해요. // Think of each crossing as four rooms. Two angles in the same room, say both at the upper right, are corresponding angles.
: 두 직선 사이에서 서로 엇갈려 있는 각은 엇각이에요. 알파벳 Z를 그려 보면 꺾이는 안쪽 두 각이 바로 엇각입니다. // Angles between the two lines on opposite sides are alternate angles. Draw the letter Z, and its two inside corners are alternate.
$ l ∥ m   →   ∠a = ∠e :: 두 직선이 평행하면 동위각이 같아요. 위의 직선을 그대로 미끄러뜨려 아래에 겹칠 수 있으니까요. // If the lines are parallel, corresponding angles are equal. You could slide the top line straight onto the bottom one.
$ ∠a = ∠e,   ∠a = ∠c   →   ∠c = ∠e :: 맞꼭지각도 같으니, 둘을 이으면 엇각도 같다는 것을 알 수 있어요. // Vertical angles are equal too, and putting the two facts together shows that alternate angles are equal.
? 두 직선이 평행하지 않아도 동위각은 같을까요? // Are corresponding angles equal even if the lines are not parallel?
: 아니에요. 자리는 여전히 동위각이라고 부르지만 크기는 달라요. 평행할 때만 같습니다. 거꾸로 크기가 같으면 두 직선이 평행하다는 증거가 돼요. // No. They are still called corresponding, but their sizes differ. Only parallel lines make them equal. And if they are equal, that proves the lines are parallel.
$ 3x − 10 = 2x + 25   →   x = 35,   95° :: 평행한 두 직선의 동위각이 이렇다면 같다고 놓고 풀어요. x는 35, 각은 95도입니다. // If these are corresponding angles of parallel lines, set them equal. X is 35 and the angle is 95.
$ 30° + 45° = 75° :: 평행선 사이에서 꺾인 선이 나오면, 꺾인 점을 지나는 평행선을 하나 더 그으세요. 각이 둘로 나뉘고 각각 엇각이 되어, 위의 30도와 아래의 45도를 더한 75도가 됩니다. // If a bent line lies between the parallels, draw another parallel through the bend. It splits the angle into two alternate angles: 30 from above and 45 from below make 75.
: 평행하면 동위각도 엇각도 같다. 꺾이면 평행선 하나 더. // Parallel means corresponding and alternate angles are equal. If there is a bend, add one more parallel.`;
  W.g1u7 = `
# 작도
: 옛날 그리스 사람들은 눈금도 없는 자와 컴퍼스만으로 정확한 도형을 그렸어요. 숫자를 재지 않고도 정확할 수 있다니, 어떻게 했을까요? // The ancient Greeks drew exact figures with only an unmarked ruler and a compass. How could they be exact without measuring?
: 규칙은 두 가지예요. 자는 선을 긋거나 늘일 때만 쓰고, 컴퍼스는 원을 그리거나 길이를 옮길 때 씁니다. 자로 길이를 재거나 각도기를 쓰면 안 돼요. // There are two rules. The ruler only draws or extends lines. The compass draws circles or carries lengths. No measuring, and no protractor.
: 컴퍼스를 벌린 폭은 변하지 않죠. 그래서 컴퍼스는 길이를 기억하는 도구예요. // A compass keeps its opening, so it remembers a length for you.
: 이제 선분 AB로 정삼각형을 만들어 봐요. 먼저 컴퍼스를 A에 놓고 B까지 벌려 원을 그립니다. // Let's build an equilateral triangle on segment A B. Put the point at A, open to B, and draw a circle.
$ AC = AB :: 이 원 위의 점은 모두 A에서 AB만큼 떨어져 있어요. // Every point on this circle is as far from A as B is.
$ BC = AB :: 다음에는 B에 놓고 A까지 벌려 원을 그려요. 이 원 위의 점은 모두 B에서 AB만큼 떨어져 있죠. // Next, centre it at B, open to A, and draw another. Every point here is that same distance from B.
? 두 원이 만나는 점 C는 어떤 점일까요? // What is special about the point C where the circles meet?
$ AB = BC = CA :: 두 원 위에 모두 있으니 A에서도 B에서도 거리가 AB와 같아요. 그래서 세 변이 모두 같은 정삼각형입니다. 재지 않았는데도 정확하죠. // It is on both circles, so it is that distance from both A and B. All three sides are equal. Exact, and we measured nothing.
: 각을 옮기는 것도 같은 생각이에요. 각을 직접 옮길 수 없으니, 각을 품은 삼각형의 세 변의 길이를 컴퍼스로 옮깁니다. 세 변이 같으면 각도 같으니까요. // Copying an angle uses the same idea. We cannot carry an angle, so we carry the three sides of a triangle that contains it. Equal sides force an equal angle.
: 자는 긋기만, 컴퍼스는 길이 옮기기. 왜 맞는지까지 말할 수 있으면 완벽해요. // The ruler only draws; the compass carries lengths. If you can also say why it works, you have mastered it.
# 삼각형의 변의 조건
: 빨대 세 개로 삼각형을 만들어 보세요. 그런데 어떤 길이로는 아무리 해도 삼각형이 안 돼요. 왜 그럴까요? // Try to make a triangle from three straws. With some lengths, it simply cannot be done. Why?
$ 2,  6,  9 :: 9짜리를 바닥에 놓고, 양 끝에 2와 6을 붙여 세워 봐요. 2와 6을 완전히 눕혀도 8밖에 안 되니 가운데가 만나지 않습니다. // Lay the nine down and attach the two and the six at its ends. Even lying flat they reach only eight, so they never meet.
$ 5 + 5 = 10 :: 5, 5, 10은 어떨까요? 딱 맞닿기는 하지만 납작하게 누워서 직선이 돼요. 삼각형이 아니죠. // What about five, five and ten? They just touch, but lie completely flat. That is a line, not a triangle.
: 그래서 조건은 이거예요. 가장 긴 변이 나머지 두 변의 합보다 짧아야 한다. 같아도 안 됩니다. // So the condition is: the longest side must be shorter than the other two together. Equal is not enough.
$ 8 < 4 + 5  ✓ :: 4, 5, 8은 9가 8보다 크니 삼각형이 됩니다. 가장 긴 변 하나만 확인하면 충분해요. // Four, five and eight work, because nine is more than eight. Checking only the longest side is enough.
? 두 변이 3과 7이면 나머지 한 변은 얼마까지 될 수 있을까요? // If two sides are three and seven, what lengths can the third side have?
$ x < 3 + 7 = 10 :: x가 가장 긴 변이라면 10보다 짧아야 해요. // If x is the longest, it must be shorter than ten.
$ 7 < 3 + x   →   x > 4 :: 하지만 너무 짧아도 안 돼요. 7이 가장 긴 변일 때는 3 더하기 x가 7보다 커야 하니 x는 4보다 큽니다. // But it cannot be too short. If seven is the longest, three plus x must exceed seven, so x is greater than four.
$ 7 − 3 < x < 7 + 3 :: 합치면 4와 10 사이. 두 변의 차보다 크고 합보다 작다고 기억하세요. // Together: between four and ten. More than the difference, less than the sum.
: 두 팔을 벌리고 오므리는 모습을 떠올리면 돼요. 활짝 벌리면 합에 가까워지고, 완전히 접으면 차에 가까워집니다. // Picture two arms opening and closing. Wide open, the gap approaches the sum; folded, it approaches the difference.
# 삼각형이 하나로 정해지는 경우
: 친구에게 전화로 삼각형을 설명한다고 해 봐요. 무엇을 알려 주면 친구가 나와 똑같은 삼각형을 그릴 수 있을까요? // Suppose you describe a triangle to a friend by phone. What must you say so that they draw exactly the same one?
: 세 변의 길이를 모두 알려 주면 됩니다. 빨대 세 개를 이어 붙이면 흔들리지 않고 모양이 딱 정해지거든요. // Give all three side lengths. Join three straws and the shape is rigid; it cannot wobble.
: 두 변과 그 사이의 각을 알려 줘도 돼요. 두 팔의 길이와 벌린 정도가 정해지니 끝을 잇기만 하면 되죠. // Two sides and the angle between them also work. The arms and their opening are fixed, so just join the ends.
: 한 변과 그 양 끝의 각도 좋아요. 바닥을 놓고 양쪽에서 정해진 각도로 선을 올리면 한 점에서 만납니다. // One side and the angles at both ends work as well. Draw the base, raise a line at each end, and they meet at one point.
? 세 각만 알려 주면 어떨까요? // What if you give only the three angles?
: 모양은 같지만 크기를 알 수 없어요. 작은 삼각자와 큰 삼각자처럼 끝없이 많이 그릴 수 있습니다. // The shape is known but not the size. You could draw endlessly many, small and large.
$ AB = 5,  BC = 7,  ∠A = 50° :: 이런 경우도 조심해야 해요. 각 A가 두 변 AB와 BC 사이에 있나요? 두 변 사이의 각은 B죠. 끼인각이 아니에요. // Watch out here too. Is angle A between sides A B and B C? No, that would be angle B. It is not the included angle.
: 이렇게 끼인각이 아니면 삼각형이 두 개가 되거나 하나도 안 될 수 있어서, 정해지는 조건으로 치지 않습니다. // When it is not the included angle, there may be two triangles or none, so it does not count as a condition.
$ ∠B = 40°,  ∠C = 70°,  BC = 6   →   ∠A = 70° :: 이것은 변 BC의 양 끝각이니 좋아요. 게다가 두 각을 알면 나머지 각도 알 수 있으니, 한 변과 아무 두 각을 알아도 결국 정해집니다. // These are the angles at both ends of B C, so it is fine. And two angles always give the third, so one side with any two known angles is enough.
: 문제를 풀 때는 먼저 간단히 그림을 그려서 각이 어디에 끼어 있는지 확인하세요. 세 변, 두 변과 끼인각, 한 변과 양 끝각이에요. // Sketch it first to see where the angle sits. Three sides, two sides with the included angle, or one side with both end angles.
# 합동과 대응
: 같은 틀로 찍어 낸 붕어빵 두 개는 겹치면 꼭 맞죠. 이렇게 모양도 크기도 똑같아서 완전히 포개지는 두 도형을 합동이라고 해요. // Two cookies from the same cutter fit exactly on top of each other. Figures with the same shape and size are congruent.
: 뒤집거나 돌려서 포개져도 합동이에요. 놓인 방향은 상관이 없습니다. // Even if you must flip or turn one, they are still congruent. The way they lie does not matter.
$ △ABC ≡ △DEF :: 합동은 세 줄로 된 기호로 써요. 여기서 가장 중요한 약속은 순서예요. 포개었을 때 만나는 꼭짓점끼리 같은 순서로 씁니다. // We write it with a three-bar sign. The key rule is the order: corners that land on each other are listed in matching positions.
$ A ↔ D,   B ↔ E,   C ↔ F :: 첫 번째끼리 A와 D, 두 번째끼리 B와 E, 세 번째끼리 C와 F가 짝이에요. // First with first, A and D. Second with second, B and E. Third with third, C and F.
? 그림이 없어도 BC와 같은 변을 찾을 수 있을까요? // Without a picture, can you find the side equal to B C?
$ BC = EF,   ∠C = ∠F :: 네. BC는 두 번째와 세 번째 글자니까, 다른 쪽에서도 두 번째와 세 번째인 EF예요. 순서만 보고 알 수 있죠. // Yes. B C uses the second and third letters, so its partner is E F. The order tells you everything.
$ △ABC ≡ △PQR,   AB = 7,  BC = 9,  ∠A = 80°,  ∠Q = 35° :: 문제를 풀어 볼게요. PQ는 첫째와 둘째니까 AB와 짝, 7이에요. QR은 BC와 짝, 9입니다. // Try this. P Q pairs with A B, so it is seven. Q R pairs with B C, so nine.
$ ∠P = 80°,   ∠R = 180° − 80° − 35° = 65° :: 각 P는 각 A와 같으니 80도. 세 각의 합은 180도니까 각 R은 65도예요. // Angle P matches A, 80. The angles total 180, so R is 65.
: 넓이가 같다고 합동은 아니에요. 2 곱하기 6 직사각형과 3 곱하기 4 직사각형은 넓이가 같지만 포개지지 않죠. // Equal area does not mean congruent. A two by six rectangle and a three by four one have equal areas but do not fit.
: 합동 기호의 순서가 짝을 알려 준다. 그래서 쓸 때도 순서를 꼭 맞춰야 해요. // The order in the congruence statement shows the partners, so write it carefully as well.
# 합동 조건
: 두 삼각형이 합동인지 보려고 변 세 개, 각 세 개를 모두 확인하면 여섯 가지예요. 다행히 세 가지만 맞으면 나머지는 저절로 같아집니다. // Checking all three sides and all three angles means six checks. Luckily, the right three are enough, and the rest follow.
$ SSS :: S는 변, 영어로 사이드예요. 세 변이 각각 같으면 합동. 빨대 삼각형은 흔들리지 않으니까요. // S stands for side. If all three sides match, they are congruent, because a triangle of straws is rigid.
$ SAS :: A는 각, 앵글이에요. 두 변이 같고 그 사이의 각이 같으면 합동. A가 두 S 사이에 끼어 있는 것이 보이죠? 각도 정말 두 변 사이에 있어야 해요. // A stands for angle. Two sides and the angle between them. See how the A sits between the two S's? The angle must really be between the sides.
$ ASA :: 한 변이 같고 그 양 끝의 각이 같으면 합동이에요. 이번에는 S가 두 A 사이에 있습니다. // One side and the angles at both of its ends. Now the S sits between the two A's.
? 각 세 개가 모두 같은 AAA는 왜 없을까요? // Why is there no A A A?
: 크기를 정해 주는 변이 하나도 없어서예요. 모양은 같아도 크기가 다를 수 있죠. // Because no side fixes the size. The shapes match, but one may be larger.
: 이제 증명을 하나 해 봐요. 선분 AB와 CD가 점 O에서 만나고, O가 두 선분의 가운데라고 합시다. 삼각형 AOC와 BOD가 합동일까요? // Now a proof. Segments A B and C D cross at O, which is the midpoint of both. Are triangles A O C and B O D congruent?
$ OA = OB,   OC = OD :: 가운데 점이니 변 두 쌍이 같아요. // O is the midpoint, so two pairs of sides are equal.
$ ∠AOC = ∠BOD :: 그리고 두 변 사이의 각은 맞꼭지각이라 같습니다. 문제에 쓰여 있지 않아도 그림에서 찾아야 해요. // The angles between them are vertical angles, so they are equal. The problem does not say so; you must spot it.
$ △AOC ≡ △BOD  (SAS) :: 두 변과 끼인각이 같으니 SAS 합동. 이렇게 같은 것 세 가지를 까닭과 함께 쓰고 조건의 이름을 붙이면 훌륭한 증명이에요. // Two sides and the included angle: S A S. List three equal parts with reasons, name the test, and you have a fine proof.
: 숨은 힌트를 찾으세요. 함께 쓰는 변, 맞꼭지각, 평행선의 엇각은 공짜로 같습니다. // Look for hidden clues: a shared side, vertical angles and alternate angles are equal for free.`;
  W.g1u8 = `
# 대각선의 개수
: 오각형 안에 별을 그려 본 적 있나요? 그 별의 선 다섯 개가 바로 오각형의 대각선이에요. 그럼 십각형은 몇 개일까요? 다 그리지 않고 세어 봅시다. // Have you ever drawn a star inside a pentagon? Its five lines are the diagonals. How many does a ten-sided shape have? Let's count without drawing.
: 대각선은 이웃하지 않은 두 꼭짓점을 이은 선분이에요. 이웃한 점과 이으면 그냥 변이 되니까요. // A diagonal joins two corners that are not neighbours. Joining neighbours just gives a side.
$ n − 3 :: 한 꼭짓점에 서서 생각해 봐요. 나 자신에게는 못 긋고, 양옆의 두 이웃과는 변이니 빼야죠. 그래서 전체 n에서 3을 뺍니다. // Stand at one corner. You cannot draw to yourself, and your two neighbours give sides. So subtract three from n.
$ 10 − 3 = 7 :: 십각형이면 한 꼭짓점에서 일곱 개예요. // In a decagon, seven diagonals leave each corner.
? 그럼 꼭짓점이 열 개니까 전체는 70개일까요? // Ten corners with seven each. Is the total seventy?
: 아니에요. A에서 C로 그은 선과 C에서 A로 그은 선은 같은 선인데 두 번 세었죠. 악수를 세는 것과 똑같아요. // No. The line from A to C and the one from C to A are the same line counted twice, exactly like handshakes.
$ {10 × 7|2} = 35 :: 그래서 2로 나눠 35개입니다. // So divide by two: thirty-five.
$ {n(n − 3)|2} :: 일반적으로는 n 곱하기 n 빼기 3을 2로 나눈 것이에요. 이제 이 공식의 3과 2가 어디서 왔는지 말할 수 있죠? // In general, n times n minus three, over two. Now you can explain where the three and the two come from.
$ {5 × 2|2} = 5 :: 오각형으로 확인하면 5개. 별의 선 다섯 개와 맞습니다. 작은 경우로 확인하는 습관은 아주 좋아요. // Check with a pentagon: five, just like the star. Testing with a small case is a great habit.
: 한 꼭짓점에서는 n 빼기 3개, 전체는 두 번 센 것을 반으로. // From one corner, n minus three. For the total, halve the double count.
# 내각과 외각의 합
: 삼각형 세 각의 합은 180도예요. 이것 하나만 알면 백각형의 각의 합도 구할 수 있습니다. 비결은 삼각형으로 자르기예요. // The angles of a triangle add to 180. With just that fact you can find the total for a hundred-sided shape. The secret is to cut it into triangles.
: 한 꼭짓점에서 대각선을 모두 그어 봐요. 사각형은 삼각형 두 개, 오각형은 세 개, 육각형은 네 개로 나뉩니다. // Draw every diagonal from one corner. A quadrilateral splits into two triangles, a pentagon into three, a hexagon into four.
$ 180° × (n − 2) :: 언제나 변의 수보다 2 작죠. 그래서 내각의 합은 180도 곱하기 n 빼기 2예요. // Always two fewer than the number of sides. So the total is 180 times n minus two.
$ 180° × 5 = 900° :: 칠각형이면 삼각형 다섯 개, 900도입니다. // A seven-sided shape makes five triangles, 900 degrees.
$ 900° − 780° = 120° :: 여섯 각의 합이 780도라면 나머지 한 각은 빼서 120도예요. // If six of the angles total 780, the last one is 120.
: 이제 외각이에요. 다각형 모양의 공원 둘레를 걷는다고 상상해 보세요. 모퉁이마다 몸을 조금씩 돌리죠. 그 돌린 각도가 외각입니다. // Now exterior angles. Imagine walking around a park shaped like a polygon. At each corner you turn a little. That turn is the exterior angle.
? 공원을 한 바퀴 돌아 처음 자리, 처음 방향으로 돌아오면 모두 몇 도를 돌았을까요? // When you return to your starting place and direction, how much have you turned in all?
$ 360° :: 딱 한 바퀴, 360도예요. 삼각형 공원이든 백각형 공원이든 똑같습니다. // Exactly one full turn, 360. It is the same for a triangular park or a hundred-sided one.
: 많은 친구들이 변이 많아지면 외각의 합도 커진다고 생각해요. 하지만 모퉁이가 많아지면 한 번에 도는 각이 작아질 뿐, 합은 그대로입니다. // Many people think more sides means a larger total. But more corners only means smaller turns; the total stays.
: 내각의 합은 삼각형 n 빼기 2개, 외각의 합은 언제나 한 바퀴. // Interior angles: n minus two triangles. Exterior angles: always one full turn.
# 정다각형
: 벌집의 방은 정육각형이에요. 변의 길이가 모두 같고 각의 크기도 모두 같죠. 이 두 가지가 다 맞아야 정다각형입니다. // The cells of a honeycomb are regular hexagons: all sides equal and all angles equal. A regular polygon needs both.
: 변만 같다고 정다각형은 아니에요. 찌그러진 마름모는 네 변이 같지만 각이 다르죠. 각만 같아도 안 돼요. 길쭉한 직사각형이 있으니까요. // Equal sides alone are not enough: a slanted rhombus has unequal angles. Equal angles alone are not enough either: think of a long rectangle.
: 각이 모두 같으니 한 각을 구하려면 합을 n으로 나누면 돼요. 그런데 더 빠른 길은 외각부터 구하는 거예요. // All angles are equal, so divide the total by n. But the quicker way is to begin with the exterior angle.
$ 360° ÷ 9 = 40° :: 정구각형이라면 외각의 합 360도를 9로 나눠서 40도. 암산으로 끝나죠. // For a regular nine-sided shape, share 360 among nine corners: 40 degrees.
$ 180° − 40° = 140° :: 내각과 외각은 나란히 붙어 직선을 이루니 더해서 180도예요. 그래서 내각은 140도입니다. // An interior and exterior angle sit on a straight line, so they make 180. The interior angle is 140.
? 거꾸로, 한 내각이 150도인 정다각형은 몇 각형일까요? // Backwards: which regular polygon has interior angles of 150?
$ 180° − 150° = 30°,   360° ÷ 30° = 12 :: 외각은 30도. 360을 30으로 나누면 12, 정십이각형이에요. 외각을 쓰면 방정식도 필요 없습니다. // The exterior angle is 30, and 360 divided by 30 is twelve. A regular twelve-sided shape, with no equation needed.
$ 120° × 3 = 360° :: 벌집이 빈틈없는 까닭도 알 수 있어요. 정육각형의 한 내각은 120도, 세 개가 모이면 딱 360도가 됩니다. // It also explains honeycombs. Each angle of a regular hexagon is 120, and three of them make exactly 360, leaving no gaps.
: 정다각형 문제는 외각 먼저! 360 나누기 n. // For regular polygons, start with the exterior angle: 360 divided by n.
# 원과 부채꼴
: 피자 한 조각이 바로 부채꼴이에요. 반지름 두 개와 둥근 테두리로 둘러싸여 있죠. 둥근 부분을 호, 가운데의 각을 중심각이라고 합니다. // A slice of pizza is a sector: two radii and a curved crust. The curved part is the arc, and the angle at the middle is the central angle.
: 중심각이 두 배인 조각은 테두리도 두 배, 넓이도 두 배예요. 작은 조각 두 개를 붙인 것과 같으니까요. // A slice with twice the angle has twice the crust and twice the area. It is just two small slices together.
$ {x|360} :: 한 바퀴는 360도. 그러니 중심각이 x도인 부채꼴은 원 전체의 360분의 x예요. 이것이 전부입니다. // A full turn is 360, so a sector of x degrees is x over 360 of the circle. That is the whole idea.
$ l = 2πr × {x|360} :: 호의 길이는 원의 둘레에 이 비율을 곱하면 돼요. // For the arc, take that share of the circumference.
$ S = πr^2 × {x|360} :: 넓이는 원의 넓이에 같은 비율을 곱합니다. 따로 외울 공식이 아니에요. // For the area, take the same share of the circle's area. Nothing new to memorize.
$ {80|360} = {2|9} :: 반지름 9, 중심각 80도로 해 봐요. 먼저 비율을 약분하면 9분의 2. // Take radius nine and angle 80. First reduce the share: two ninths.
$ 18π × {2|9} = 4π,   81π × {2|9} = 18π :: 둘레 18파이의 9분의 2는 4파이, 넓이 81파이의 9분의 2는 18파이예요. // Two ninths of eighteen pi is four pi. Two ninths of eighty-one pi is eighteen pi.
? 중심각이 두 배가 되면 현의 길이도 두 배가 될까요? 현은 호의 양 끝을 곧게 이은 선분이에요. // If the angle doubles, does the chord double? A chord joins the ends of the arc straight across.
: 아니에요. 작은 현 두 개를 꺾어서 이은 길보다 큰 현 하나가 지름길이니 두 배보다 짧습니다. 현만은 정비례하지 않아요. // No. One big chord is a shortcut compared with two small ones joined at a bend, so it is less than double. The chord is not proportional.
: 부채꼴은 원의 360분의 x. 둘레에도 넓이에도 똑같이 곱한다. // A sector is x over 360 of the circle, for both the length and the area.
# 호의 길이로 넓이 구하기
: 부채꼴의 중심각을 모르는데 넓이를 구할 수 있을까요? 반지름과 호의 길이만 알면 됩니다. 삼각형 넓이와 아주 비슷해요. // Can you find the area of a sector without its angle? Yes, from the radius and the arc. It is very much like a triangle.
: 부채꼴을 아주 가는 조각 수백 개로 잘라 보세요. 조각 하나하나는 거의 뾰족한 삼각형이에요. 높이는 반지름이고, 밑변은 호의 작은 토막입니다. // Slice the sector into hundreds of thin pieces. Each is almost a sharp triangle. Its height is the radius and its base is a tiny bit of the arc.
: 삼각형들의 높이가 모두 같으니 밑변을 모두 이으면 호의 길이가 되죠. 그래서 전체는 밑변이 호, 높이가 반지름인 삼각형과 넓이가 같아요. // They all have the same height, and their bases add up to the arc. So the whole equals a triangle with the arc as its base and the radius as its height.
$ S = {1|2} × r × l :: 2분의 1 곱하기 반지름 곱하기 호. 삼각형의 넓이와 똑같은 모양이죠? // One half times the radius times the arc. The same shape as the triangle formula.
$ {1|2} × r × 2πr × {x|360} = πr^2 × {x|360} :: 공식으로도 확인돼요. 호의 길이 자리에 원래의 식을 넣으면 앞에서 배운 부채꼴 넓이가 그대로 나옵니다. // The formulas agree. Put in the expression for the arc and you get the sector area you already know.
$ {1|2} × 8 × 3π = 12π :: 반지름 8, 호의 길이 3파이라면 넓이는 12파이예요. // With radius eight and arc three pi, the area is twelve pi.
? 이 부채꼴의 중심각도 알고 싶다면 어떻게 할까요? // What if we also want the central angle?
$ 3π = 16π × {x|360}   →   x = 67.5° :: 원의 둘레는 16파이. 호가 그중 16분의 3이니 360도의 16분의 3, 67.5도입니다. // The circumference is sixteen pi, and the arc is three sixteenths of it. Three sixteenths of 360 is 67.5 degrees.
: 가장 많이 하는 실수는 2분의 1을 빠뜨리는 것이에요. 삼각형을 떠올리면 잊지 않습니다. // The usual mistake is to forget the one half. Think of the triangle and you never will.
: 부채꼴의 넓이는 2분의 1, 반지름, 호. 중심각이 없으면 이 공식을 꺼내세요. // Half, radius, arc. When there is no angle, reach for this one.`;
  W.g1u9 = `
# 다면체
: 주사위, 상자, 피라미드의 공통점이 뭘까요? 둥근 곳이 없이 평평한 다각형으로만 둘러싸여 있어요. 이런 입체도형이 다면체입니다. // What do dice, boxes and pyramids have in common? No curves: they are enclosed only by flat polygons. Such solids are polyhedra.
: 깡통은 어떨까요? 옆면이 둥글죠. 그래서 다면체가 아니에요. // What about a can? Its side is curved, so it is not one.
: 다면체는 옆면을 보면 이름을 알 수 있어요. 각기둥은 옆면이 직사각형, 각뿔은 삼각형입니다. // The side faces reveal the type. A prism has rectangles; a pyramid has triangles.
: 각뿔의 뾰족한 윗부분을 밑면과 평행하게 잘라 내면 각뿔대가 남아요. 종이컵을 뒤집은 모양 같은데 각이 져 있죠. 옆면은 사다리꼴이에요. // Slice the top off a pyramid parallel to its base and a frustum remains. Its side faces are trapezoids.
: 육각뿔로 개수를 세어 볼까요? 밑면이 육각형이고 꼭대기에 점이 하나 있습니다. // Let's count for a hexagonal pyramid: a hexagon below and one point on top.
$ 6 + 1 = 7 :: 꼭짓점은 밑면에 6개, 꼭대기에 1개, 모두 7개. // Vertices: six in the base and one on top, seven.
$ 6 + 6 = 12 :: 모서리는 밑면 둘레에 6개, 꼭대기로 올라가는 것 6개, 모두 12개예요. // Edges: six around the base and six going up, twelve.
$ 1 + 6 = 7 :: 면은 밑면 하나와 옆면 6개로 7개입니다. 그러니 칠면체예요. 육각뿔이라고 육면체가 아니에요. // Faces: one base and six sides, seven. So it has seven faces, not six.
? 꼭짓점의 수에서 모서리의 수를 빼고 면의 수를 더하면 얼마일까요? // Vertices minus edges plus faces: what do you get?
$ 7 − 12 + 7 = 2 :: 2가 나와요. 그런데 상자로 해도 8 빼기 12 더하기 6, 역시 2. 구멍 없는 다면체는 언제나 2입니다. 오일러가 발견한 놀라운 사실이에요. // Two. Try a box: eight minus twelve plus six is two again. For polyhedra without holes it is always two, a surprising fact found by Euler.
: 그래서 두 가지를 세면 나머지 하나는 계산으로 알 수 있고, 잘 세었는지 확인도 할 수 있어요. // So count two of them and you can work out the third, or check your counting.
# 정다면체
: 정다각형은 끝없이 많아요. 정백각형도 있죠. 그런데 입체인 정다면체는 세상에 딱 다섯 개뿐입니다. 왜 다섯 개일까요? // There are endlessly many regular polygons. But there are exactly five regular solids in the whole world. Why only five?
: 정다면체는 모든 면이 똑같은 정다각형이고, 꼭짓점마다 모인 면의 수도 같아야 해요. // Every face must be the same regular polygon, and the same number of faces must meet at each corner.
: 종이로 뾰족한 모서리를 접으려면 면이 적어도 세 개 모여야 하고, 모인 각의 합이 360도보다 작아야 해요. 딱 360도면 평평한 바닥이 되어 버리니까요. // To fold a pointed corner, at least three faces must meet, and their angles must total less than 360. At exactly 360, the paper lies flat.
$ 60° × 3,  60° × 4,  60° × 5  < 360° :: 정삼각형은 한 각이 60도. 세 개, 네 개, 다섯 개까지 됩니다. 여섯 개면 360도라 평평해져요. 그래서 세 가지. // For equilateral triangles at 60 each, three, four or five can meet. Six make 360, which is flat. So three solids.
$ 90° × 3 = 270°,   108° × 3 = 324° :: 정사각형은 세 개만, 정오각형도 세 개만 돼요. 각각 한 가지씩입니다. // Squares allow only three, and so do regular pentagons. One solid each.
? 정육각형은 될까요? // What about regular hexagons?
$ 120° × 3 = 360° :: 세 개만 모여도 360도, 평평해집니다. 그래서 불가능하고 모두 합쳐 다섯 가지예요. // Three already make 360, so they lie flat. Impossible. That makes five in all.
$ 4,  6,  8,  12,  20 :: 정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체입니다. // The tetrahedron, cube, octahedron, dodecahedron and icosahedron.
$ {20 × 3|2} = 30 :: 모서리의 수는 외우지 않아도 돼요. 정이십면체는 삼각형 20개, 변이 60개. 그런데 변 두 개가 붙어 모서리 하나가 되니 30개입니다. // You need not memorize the edges. An icosahedron has twenty triangles with sixty sides. Two sides join to make each edge, so thirty.
$ {60|5} = 12 :: 꼭짓점은 다섯 개의 면이 한 점에 모이니 60을 5로 나누어 12개예요. // Five faces meet at each corner, so sixty divided by five gives twelve corners.
: 다섯 가지 수는 4, 6, 8, 12, 20. 모인 각의 합이 360도보다 작아야 솟아오른다. // Four, six, eight, twelve, twenty: the corner angles must total less than 360 to rise up.
# 회전체
: 나무젓가락에 종이 직사각형을 붙이고 빠르게 돌려 보세요. 눈앞에 원기둥이 나타납니다. 이렇게 평면도형을 한 바퀴 돌려 만든 입체가 회전체예요. // Tape a paper rectangle to a stick and spin it fast. A cylinder seems to appear. A solid made by spinning a flat shape is a solid of revolution.
: 직사각형을 돌리면 원기둥, 직각삼각형을 돌리면 원뿔, 반원을 돌리면 구가 됩니다. 도자기를 만드는 물레도 같은 원리예요. // A rectangle makes a cylinder, a right triangle makes a cone, and a half circle makes a sphere. A potter's wheel uses the same idea.
: 축에서 떨어진 채로 돌리면 가운데가 뚫려요. 도넛이나 반지처럼요. // If the shape is away from the axis, there is a hole in the middle, like a doughnut or a ring.
? 회전체를 축에 수직으로, 그러니까 당근을 썰듯이 자르면 어떤 모양이 나올까요? // Slice one straight across the axis, like a carrot. What shape do you see?
: 언제나 원이에요. 한 바퀴 돌았으니 축에서 모든 방향으로 거리가 같기 때문입니다. // Always a circle. Everything went all the way around, so it is equally far from the axis in every direction.
: 이번에는 축을 따라 세로로 쪼개 봐요. 그러면 축을 기준으로 왼쪽과 오른쪽이 똑같은 선대칭 도형이 나옵니다. // Now cut it lengthwise, through the axis. The left and right halves are mirror images.
$ 3 × 5   →   6 × 5 = 30 :: 가로 3, 세로 5인 직사각형을 세로 축으로 돌렸다면, 단면은 가로가 3이 아니라 양쪽을 합친 6이에요. 그래서 넓이는 30입니다. // Spin a rectangle three wide and five tall about its height. The section is not three wide but six, both sides together. Its area is thirty.
$ π × 3^2 = 9π :: 축에 수직으로 자르면 반지름이 3인 원, 넓이는 9파이예요. // Cut across the axis, it is a circle of radius three, with area nine pi.
: 가로를 두 배로 하는 것을 잊는 실수가 가장 많아요. 돌리기 전의 도형은 단면의 반쪽이라는 것을 기억하세요. // The usual mistake is to forget to double the width. The shape you spun is only half of the section.
: 축에 수직이면 원, 축을 포함하면 선대칭. // Across the axis, a circle. Through the axis, a mirror-image shape.
# 부피
: 카드 한 벌을 쌓으면 상자 모양이 되죠. 부피는 이렇게 똑같은 밑면을 높이만큼 쌓은 것이라고 생각하면 쉬워요. // Stack a deck of cards and you get a box. Think of volume as identical layers piled up to a height.
$ V = S × h :: 그래서 기둥의 부피는 밑넓이 곱하기 높이. 각기둥도 원기둥도 똑같습니다. // So a prism or cylinder has volume base area times height.
? 밑면과 높이가 같은 원뿔에 물을 담아 원기둥에 부으면 몇 번 만에 가득 찰까요? // Fill a cone and pour it into a cylinder with the same base and height. How many times to fill it?
$ V = {1|3} × S × h :: 정확히 세 번이에요. 그래서 뿔은 기둥의 3분의 1입니다. 2분의 1이라고 착각하기 쉬운데, 위로 갈수록 가로와 세로가 함께 줄어서 더 많이 줄어들어요. // Exactly three. So a pyramid or cone is one third. It is easy to guess one half, but it shrinks in both directions as it rises.
$ {1|3} × 24 × 7 = 56 :: 밑면이 가로 6, 세로 4인 사각뿔의 높이가 7이면, 밑넓이 24 곱하기 7의 3분의 1, 56이에요. // For a six by four base and height seven, take a third of twenty-four times seven: fifty-six.
$ V = {4|3}πr^3 :: 구의 부피는 3분의 4 파이 r의 세제곱입니다. // A sphere has volume four thirds pi r cubed.
$ {2|3}πr^3 : {4|3}πr^3 : 2πr^3 = 1 : 2 : 3 :: 아르키메데스가 가장 자랑스러워한 발견이에요. 원기둥에 구와 원뿔이 꼭 맞게 들어가면 부피의 비가 1 대 2 대 3이 됩니다. // Archimedes was proudest of this one. If a cone and a sphere fit exactly in a cylinder, the volumes are one to two to three.
: 높이를 쓸 때 조심하세요. 뿔에서 높이는 꼭대기에서 밑면까지 똑바로 내린 길이예요. 비스듬한 모선이나 모서리의 길이가 아닙니다. // Be careful with height. In a cone or pyramid it is the straight drop from the top to the base, not the slanted length.
: 기둥은 밑넓이 곱하기 높이, 뿔은 그 3분의 1, 구는 3분의 4 파이 r의 세제곱. // Prisms are base times height, cones and pyramids are a third of that, and a sphere is four thirds pi r cubed.
# 겉넓이
: 선물 상자를 포장하려면 종이가 얼마나 필요할까요? 겉넓이는 입체도형을 펼쳐 놓고 모든 면의 넓이를 더한 거예요. // How much paper do you need to wrap a gift? Surface area means unfolding the solid and adding all its faces.
$ 25 × 2 + (5 × 4) × 8 = 50 + 160 = 210 :: 밑면이 한 변 5인 정사각형이고 높이가 8인 기둥이에요. 밑면은 위아래 두 개라 50. 옆면은 이어서 펼치면 가로가 밑면의 둘레 20, 세로가 8인 직사각형, 160. 합쳐서 210입니다. // A prism with a square base of side five and height eight. Two bases make fifty. The sides unroll into one rectangle, twenty around by eight, 160. The total is 210.
: 옆면을 하나씩 구하지 않고 둘레 곱하기 높이로 한꺼번에 구하는 것이 요령이에요. // The trick is to take all the sides at once: perimeter times height.
? 원기둥의 옆면을 펼치면 어떤 모양일까요? 캔에 붙은 종이를 벗긴다고 생각해 보세요. // What shape is the side of a cylinder when unrolled? Imagine peeling the label off a can.
$ 2πr × h :: 직사각형이에요. 가로는 밑면인 원의 둘레 2파이 r, 세로는 높이입니다. // A rectangle. Its width is the circumference, two pi r, and its height is h.
$ 2πr^2 + 2πrh :: 원 두 개를 더하면 원기둥의 겉넓이가 됩니다. // Add the two circles for the whole surface.
$ {1|2} × l × 2πr = πrl :: 원뿔의 옆면은 부채꼴이에요. 반지름은 모선 l, 호는 밑면의 둘레. 부채꼴 넓이는 2분의 1 곱하기 반지름 곱하기 호니까 파이 r l이 나옵니다. // The side of a cone is a sector. Its radius is the slant length l, and its arc is the circumference of the base. Half radius times arc gives pi r l.
$ πr^2 + πrl :: 밑면을 더해 완성. 원뿔은 밑면이 하나뿐이니 두 번 더하지 마세요. 그리고 겉넓이에는 높이가 아니라 모선을 씁니다. // Add the base. A cone has only one, so do not count it twice. And use the slant length here, not the height.
$ 4πr^2 :: 구의 겉넓이는 4파이 r의 제곱. 같은 반지름인 원 네 개의 넓이와 똑같아요. 귤껍질을 까서 원 네 개에 채울 수 있답니다. // A sphere has four pi r squared, the area of four circles with the same radius. The peel of an orange fills about four such circles.
: 겉넓이는 펼쳐서 밑넓이와 옆넓이를 나누어 더한다. 공식이 기억나지 않으면 전개도를 그리세요. // Unfold it, then add bases and sides. If you forget a formula, draw the net.`;
  W.g1u10 = `
# 대푯값 고르기
: 반 친구들의 용돈을 한 수로 말한다면 어떤 수가 좋을까요? 자료 전체를 대표하는 수를 대푯값이라고 하고, 평균, 중앙값, 최빈값이 있어요. // If you had to describe everyone's allowance with one number, which would you choose? Such a number is an average, and there are three: the mean, median and mode.
$ 12, 7, 15, 9, 7, 10 :: 이 여섯 개의 자료로 하나씩 구해 봅시다. // Let's find each one for these six values.
$ {12 + 7 + 15 + 9 + 7 + 10|6} = {60|6} = 10 :: 평균은 모두 모아서 똑같이 나눈 값이에요. 합이 60, 여섯으로 나누면 10. // The mean pools everything and shares it equally. The total is sixty; divided by six, it is ten.
$ 7, 7, 9, 10, 12, 15   →   {9 + 10|2} = 9.5 :: 중앙값은 작은 것부터 줄을 세웠을 때 한가운데 값이에요. 짝수 개라 가운데가 두 개니 9와 10의 평균, 9.5입니다. 줄 세우기를 잊으면 안 돼요. // The median is the middle value after sorting. With six values there are two in the middle, so take their mean, 9.5. Never forget to sort first.
$ 7 :: 최빈값은 가장 자주 나온 값, 두 번 나온 7이에요. // The mode is the value that appears most often: seven, twice.
: 그럼 언제 무엇을 쓸까요? 다섯 명의 용돈이 1, 1, 2, 2, 94만 원이라고 해 봐요. // So which one should we use? Suppose five people have allowances of 1, 1, 2, 2 and 94.
? 평균은 20이에요. 이 수가 다섯 명을 잘 나타낼까요? // The mean is twenty. Does that describe the five well?
: 아니죠. 20 근처인 사람은 아무도 없어요. 한 명의 아주 큰 값이 평균을 끌어올린 거예요. 이럴 때는 중앙값 2가 훨씬 잘 나타냅니다. // Not at all. Nobody is near twenty. One huge value dragged it up. The median, two, is far better here.
: 티셔츠를 만드는 회사라면 평균 치수보다 가장 많이 팔리는 치수가 궁금하겠죠? 그럴 때는 최빈값이에요. 좋아하는 색처럼 수가 아닌 자료에도 쓸 수 있습니다. // A T-shirt maker cares about the size sold most often, not the mean size. That is the mode. It even works for data that are not numbers, like favourite colours.
: 튀는 값이 있으면 중앙값, 골고루면 평균, 종류면 최빈값. // Extreme values, use the median. Evenly spread, the mean. Categories, the mode.
# 최빈값의 특징
: 최빈값은 가장 많이 나온 값이에요. 간단해 보이지만 함정이 몇 개 숨어 있습니다. // The mode is the value that appears most often. It sounds simple, but there are a few traps.
$ 6, 8, 9, 6, 7, 8, 6, 10 :: 6이 세 번, 8이 두 번 나왔어요. // Six appears three times and eight twice.
? 최빈값은 3일까요, 6일까요? // Is the mode three or six?
: 6이에요. 3은 나온 횟수이고, 최빈값은 값 자체입니다. 학급 투표에서 당선된 사람이 누구냐고 물으면 이름을 말해야지, 표의 수를 말하면 안 되겠죠. // Six. Three is how many times it appeared; the mode is the value itself. Asked who won an election, you give the name, not the number of votes.
$ 6, 6, 6, 7, 8, 8, 9, 10   →   {7 + 8|2} = 7.5 :: 같은 자료의 중앙값은 줄을 세운 뒤 네 번째와 다섯 번째의 평균, 7.5예요. 대푯값끼리 서로 다를 수 있습니다. // For the same data the median is the mean of the fourth and fifth, 7.5. Different averages can disagree.
$ 3, 3, 5, 5, 8   →   3, 5 :: 공동 우승도 있어요. 3과 5가 두 번씩이면 최빈값은 3과 5, 두 개 모두예요. 평균을 내서 4라고 하면 안 됩니다. // There can be a tie. If three and five both appear twice, both are modes. Do not average them to get four.
$ 1, 2, 4, 7, 9   →   ✗ :: 모든 값이 한 번씩만 나오면 특별히 많은 것이 없으니 최빈값은 없다고 해요. 0이라고 쓰면 안 됩니다. 0은 값이니까요. // If every value appears once, there is no mode. Do not write zero, because zero is a value.
: 평균과 중앙값은 언제나 딱 하나지만, 최빈값은 여러 개일 수도, 없을 수도 있어요. 이것이 가장 큰 차이입니다. // The mean and median are always single numbers. The mode may be several values, or none. That is the big difference.
: 자료에 모르는 수 x가 있을 때도 있어요. 최빈값이 8이라고 알려 주면, 8이 가장 많이 나와야 하니 x를 짐작할 수 있죠. // Sometimes the data contain an unknown x. If you are told that the mode is eight, then eight must appear most, which gives you a clue about x.
: 최빈값은 가장 많이 나온 값. 횟수가 아니라 값, 여러 개일 수도 없을 수도 있다. // The mode is the most frequent value: the value, not the count, and there may be several or none.
# 도수분포표와 히스토그램
: 학생 백 명의 등교 시간이 뒤죽박죽 적혀 있으면 아무것도 보이지 않아요. 구간별로 정리하면 이야기가 나타납니다. // A hundred travel times written in a jumble tell you nothing. Sort them into ranges and a story appears.
: 자료를 나눈 구간을 계급, 구간의 너비를 계급의 크기, 구간에 들어간 자료의 수를 도수라고 해요. // Each range is a class, its width is the class size, and the number of values in it is the frequency.
$ 10 ≤ x < 20 :: 10 이상 20 미만은 10을 포함하고 20은 뺀다는 뜻이에요. // Ten or more but less than twenty means ten is included and twenty is not.
? 등교 시간이 딱 20분인 학생은 어느 계급에 들어갈까요? // Where does a student who takes exactly twenty minutes go?
$ 20 ≤ x < 30 :: 20 이상 30 미만이에요. 이렇게 약속해 두면 누구도 두 번 세어지지 않습니다. // In twenty or more but less than thirty. That rule makes sure nobody is counted twice.
: 이 표를 막대로 그리면 히스토그램이에요. 가로는 계급, 세로는 도수. 시간은 끊어지지 않고 이어지니까 막대도 붙여서 그립니다. 보통의 막대그래프와 다른 점이죠. // Draw the table as bars and you have a histogram. Time runs on without gaps, so the bars touch, unlike an ordinary bar chart.
$ {10 + 20|2} = 15 :: 표로 만들면 정확한 값은 사라져요. 그래서 계급을 대표하는 값으로 한가운데 값, 계급값을 씁니다. // Once grouped, the exact values are lost. So we let the midpoint represent the class.
$ {5 × 3 + 15 × 5 + 25 × 2|10} = {140|10} = 14 :: 평균도 계급값으로 어림해요. 계급값 5인 학생이 세 명, 15가 다섯 명, 25가 두 명이면 합이 140, 열 명으로 나눠 14분입니다. // We estimate the mean with midpoints. Three students at five, five at fifteen, and two at twenty-five total 140. Among ten, that is fourteen minutes.
: 많이 하는 실수는 계급값만 더해서 계급의 수로 나누는 거예요. 도수를 꼭 곱하고, 전체 학생 수로 나누세요. // A common mistake is to add the midpoints alone and divide by the number of classes. Multiply by the frequencies and divide by the number of students.
: 이상은 포함, 미만은 빼고, 평균은 계급값으로 어림한다. // Include the lower end, leave out the upper end, and estimate the mean with midpoints.
# 상대도수
: 1반은 20명 중 8명, 2반은 40명 중 12명이 안경을 써요. 어느 반이 안경을 더 많이 쓰는 반일까요? // In one class, 8 of 20 students wear glasses. In another, 12 of 40 do. Which class has more glasses wearers, for its size?
: 12가 8보다 크니까 2반일까요? 그런데 2반은 사람이 두 배나 많죠. 그냥 비교하면 불공평해요. 비율로 비교해야 합니다. // Twelve is more than eight, but that class is twice as big. A direct comparison is unfair, so compare shares.
$ {8|20} = 0.4,   {12|40} = 0.3 :: 1반은 0.4, 2반은 0.3이에요. 비율로 보면 1반이 더 높습니다. // The first is 0.4 and the second is 0.3. So the first class has the higher share.
$ {도수|전체 도수} || {frequency|total frequency} :: 이렇게 도수를 전체로 나눈 것이 상대도수예요. 전체를 1로 보았을 때 차지하는 몫이죠. // The frequency divided by the total is the relative frequency: the share when the whole counts as one.
? 모든 계급의 상대도수를 더하면 얼마일까요? // What do all the relative frequencies add up to?
$ 0.1 + 0.4 + 0.3 + 0.2 = 1 :: 언제나 1이에요. 피자 조각을 모두 모으면 한 판이 되는 것과 같죠. 더해서 1이 아니면 계산이 틀린 거예요. // Always one, just as all the slices make a whole pizza. If not, something is wrong.
$ 14 ÷ 0.28 = 50 :: 거꾸로도 구할 수 있어요. 도수가 14이고 상대도수가 0.28이면, 전체는 14 나누기 0.28, 50명입니다. // It works backwards. If fourteen students are 0.28 of the total, the total is fourteen divided by 0.28, fifty.
$ 50 × 0.36 = 18 :: 상대도수가 0.36인 계급의 도수는 전체에 곱해서 18명이에요. // A class with relative frequency 0.36 has fifty times that, eighteen students.
: 하지만 비율이 크다고 사람 수도 많은 것은 아니에요. 2반은 비율은 낮아도 안경 쓴 학생은 12명으로 더 많았죠. 무엇을 묻는지 잘 보세요. // But a larger share does not mean more people. The second class had a lower share yet more wearers. See what the question asks.
: 도수 나누기 전체, 모두 더하면 1, 크기가 다른 집단을 비교할 때 쓴다. // Frequency over total, adding to one, for comparing groups of different sizes.`;
})(typeof window !== 'undefined' ? window : globalThis);
