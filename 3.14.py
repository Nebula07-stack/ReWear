def hailstone(n):
    ls = [n]
    while (n > 1):
        if(n % 2 == 0):
            n = int(n/2)
            ls.append(n)
        else:
            n = 3*n + 1
            ls.append(n)
    return ls

sequence = hailstone(4)
print(sequence)
sequence = hailstone(5)
print(sequence)