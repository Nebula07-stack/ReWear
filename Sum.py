def sum_series(a, r, n):
    sum = a*((1 - r**n) / (1 - r))
    return round(sum, 3)

print(sum_series(1, 2/3, 10))