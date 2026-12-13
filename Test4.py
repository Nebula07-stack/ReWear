scores = [10, 8, 7, 9, 5, 4, 7, 9, 6, 8]
print(scores)
print(len(scores))
print(scores[4])
print(scores[-1])
scores.append(3)
average = sum(scores) / 11

total = 0
for i in scores:
    total += i

print(total)

print(max(scores))
print(scores.count(7))

total1 = 0

for i in range(len(scores)):
    if (scores[i] > 8):
        total1 += 1

print(total1)

scores.sort()

print(scores)

scores_1 = scores[0:3]

print(scores_1)