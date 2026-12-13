def alternating_while(stop):

    total = 0
    n = 2
    term = 1
    
    while(abs(term) > stop):
        total += term
        term = (-1)**(n+1) / n
        n += 1 
    return total

print( alternating_while(0.249) )
print( alternating_while(0.199) )