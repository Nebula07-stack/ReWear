def evaluate_polynomial(dd,x):
    all_keys = list(dd.keys())
    sum = 0
    for i in all_keys:
        sum += dd[i]*x**i
    return round(sum, 2)

dd = {3:1, 1:2, 0:1}
x = 0.5
result = evaluate_polynomial(dd,x)
print(result)