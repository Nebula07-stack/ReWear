def is_sum_greater(ls, n):
    sum = 0
    for i in ls:
        sum += i
    if(sum > n):
        return True
    else:
        return False

ls = [10, 20.0, 35 ] 
print( is_sum_greater( ls, 60) )
print( is_sum_greater( ls, 80) )