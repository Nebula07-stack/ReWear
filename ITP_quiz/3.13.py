def sum_odd_numbers(ls):
    total = 0
    for i in ls:
        if ( i > 0 and i % 2 != 0):
            total += i
    return total

a = sum_odd_numbers( [1, 2, 3] )
print(a)
b = sum_odd_numbers( [43, 30, 27, -3] )
print(b)