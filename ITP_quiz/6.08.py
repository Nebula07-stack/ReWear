def sum_test_scores(f):
    total = 0
    for line in f:
        total += int(line)
    return total

with open('scores.txt','r') as f:
    total = sum_test_scores(f)
    print(total)
