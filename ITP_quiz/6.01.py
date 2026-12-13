def get_average_sublist(ls,n): 
    value = 0
    if (n >= len(ls) or n < -len(ls)):
        return None
    else:
        for i in range(len(ls)):
            if(i == n or (-i-1) == n):
                for j in ls[n]:
                    value += j 
    ave_value = value / len(ls[n])
    return round(ave_value, 1)

a = [ [10, 12], [36, 40, 52], [10, 16, 17] ] 
print( get_average_sublist( a, 1) )
print( get_average_sublist( a, 3) )