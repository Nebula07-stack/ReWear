def sum_of_series(n):
    S = 0
    for i in range(1, n+1):
        S += 1/i**2 
    return S

a = sum_of_series(0)
print(a)
a = sum_of_series(1)
print(a)
a = sum_of_series(10)
print(a)

b = []
b.insert()