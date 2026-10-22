def calculate_sum_even(n):
    total = 0
    i = 0
    ### 1. Replace False with a suitable condition involving i and n 
    while (n > i):
        if(i % 2 == 0):
            total += i
        i += 1
        
    return total

print( calculate_sum_even(11) )
print( calculate_sum_even(12) )
print( calculate_sum_even(13) )