def harmonic(n):
    total = 0
    n = n + 1
    for i in range(1, n):
        total += 1/i  
    return total

def alternating(n):
    total = 0
    for i in range(1, n+1):
        total += ((-1)**(i+1) / i)
    return total
    
print(harmonic(3))
print(harmonic(5))

print( alternating(2) )
print( alternating(4) )
print( alternating(10) )

