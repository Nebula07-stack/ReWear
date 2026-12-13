def calculate_sum_odd(n):
    total = 0 
    for i in range(1, n, 2):
        total += i
    return int(total)

print( calculate_sum_odd(10) )
print( calculate_sum_odd(11) )
print( calculate_sum_odd(12) )
        
